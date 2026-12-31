import {
	useContext,
	useEffect,
	useRef,
	useState,
	type KeyboardEvent,
	type PointerEvent as ReactPointerEvent,
	type ReactNode,
} from "react";
import { cn } from "../../lib/cn";
import { Sketch } from "../Sketch";
import { LoadingContext } from "../Loading/context";
import { ChartSkeleton } from "./ChartSkeleton";

export type ChartRow = Record<string, string | number | null>;

export type ChartType = "line" | "area" | "bar" | "pills";

export interface ChartSeries {
	/** Klucz liczby w wierszu danych. */
	key: string;
	label: string;
}

export interface ChartProps {
	/**
	 * `pills` to rząd pasków jak w `UptimeBar`, bez osi: im pełniejszy, tym większa wartość.
	 * Ma jedną serię i wartości od zera.
	 */
	type?: ChartType;
	/** Wiersze w kolejności na osi poziomej. `null` zostawia przerwę. */
	data: ChartRow[];
	/** Klucz etykiety na osi poziomej, np. `month`. */
	x: string;
	/** Od jednej do trzech serii. Więcej lepiej podzielić na osobne wykresy. */
	series: ChartSeries[];
	/** Nazwa wykresu dla czytnika ekranu. */
	"aria-label": string;
	/** Zapis wartości w podpowiedzi, np. `(v) => `$${v}``. */
	formatValue?: (value: number) => string;
	/** Krótszy zapis na osi, np. „$20K”. Domyślnie `formatValue`. */
	formatAxis?: (value: number) => string;
	/** Wysokość samego wykresu w px. */
	height?: number;
	/** Tekst pod rysunkiem. Własny element, np. EmptyState, zastępuje też rysunek. */
	emptyMessage?: ReactNode;
	/** Szkielet zamiast danych, tej samej wysokości co wykres. */
	loading?: boolean;
	className?: string;
}

/** Klasy, a nie wartości, żeby kolory brały się z tokenów `chart-1..3`. */
const seriesColor = ["text-chart-1", "text-chart-2", "text-chart-3"];
/** Linie różnią się też kreskowaniem, nie samym odcieniem. */
const seriesDash = [undefined, "7 5", "1.5 5"];

const axisHeight = 28;
/** Odstęp między paskami w `pills`. */
const pillGap = 3;
/** Szacunkowa szerokość znaku przy 12 px. */
const charWidth = 7;

/** Okrągłe wartości na osi, zawsze z zerem. */
function getTicks(values: number[]): number[] {
	const max = Math.max(0, ...values);
	const min = Math.min(0, ...values);
	const rough = (max - min || 1) / 4;
	const power = 10 ** Math.floor(Math.log10(rough));
	const step =
		([1, 2, 2.5, 5, 10].find((n) => n * power >= rough) ?? 10) * power;
	const first = Math.floor(min / step);
	const last = Math.max(first + 1, Math.ceil(max / step));
	return Array.from({ length: last - first + 1 }, (_, index) =>
		Number(((first + index) * step).toPrecision(12)),
	);
}

/** Słupek z zaokrąglonym końcem i prostą podstawą. Działa też dla wartości ujemnych. */
function barPath(x: number, width: number, base: number, end: number) {
	const up = end < base;
	const radius = Math.min(4, width / 2, Math.abs(base - end));
	const inner = up ? end + radius : end - radius;
	return `M${x},${base}V${inner}Q${x},${end} ${x + radius},${end}H${x + width - radius}Q${x + width},${end} ${x + width},${inner}V${base}Z`;
}

/** Pasek z okrągłymi końcami. */
function pillPath(x: number, width: number, bottom: number, height: number) {
	const r = Math.min(width, height) / 2;
	return `M${x},${bottom - r}V${bottom - height + r}a${r},${r} 0 0 1 ${r},${-r}h${width - r * 2}a${r},${r} 0 0 1 ${r},${r}V${bottom - r}a${r},${r} 0 0 1 ${-r},${r}h${r * 2 - width}a${r},${r} 0 0 1 ${-r},${-r}Z`;
}

/** Szary pasek z wypełnieniem od dołu. */
function Pill({
	x,
	width,
	height,
	part,
	faded,
}: {
	x: number;
	width: number;
	height: number;
	/** Od 0 do 1. */
	part: number;
	faded: boolean;
}) {
	return (
		<g
			className="transition-opacity duration-150"
			opacity={faded ? 0.4 : 1}
		>
			<path
				d={pillPath(x, width, height, height)}
				className="fill-foreground/10"
			/>
			{part > 0 && (
				<path
					// Najmniejsza wartość to kropka, żeby było ją widać.
					d={pillPath(
						x,
						width,
						height,
						Math.max(width, height * part),
					)}
					fill="currentColor"
				/>
			)}
		</g>
	);
}

/**
 * Wykres liniowy, warstwowy, słupkowy albo rząd pasków. Wskazanie myszą, palcem albo strzałkami pokazuje
 * wartości wszystkich serii. Czytnik ekranu dostaje te same dane jako tabelę.
 */
export function Chart({
	type = "line",
	data: rows,
	x,
	series,
	"aria-label": ariaLabel,
	formatValue = (value) => value.toLocaleString("en"),
	formatAxis = formatValue,
	height = 260,
	emptyMessage = "No data yet",
	loading: isLoading = false,
	className,
}: ChartProps) {
	// W szkielecie całej strony wykres nie ma jeszcze prawdziwych danych.
	const isInside = useContext(LoadingContext);
	const loading = isLoading || isInside;
	const data = loading ? [] : rows;
	if (series.length > seriesColor.length)
		throw new Error(`Chart pokazuje najwyżej ${seriesColor.length} serie.`);

	const plotRef = useRef<HTMLDivElement>(null);
	const [width, setWidth] = useState(0);
	const [activeIndex, setActiveIndex] = useState<number>();

	useEffect(() => {
		const plot = plotRef.current;
		if (!plot) return;
		const observer = new ResizeObserver(([entry]) =>
			setWidth(Math.round(entry.contentRect.width)),
		);
		observer.observe(plot);
		return () => observer.disconnect();
	}, []);

	const valueOf = (row: ChartRow, key: string) => {
		const value = row[key];
		return typeof value === "number" && Number.isFinite(value)
			? value
			: null;
	};
	const ticks = getTicks(
		data.flatMap((row) =>
			series.flatMap(({ key }) => valueOf(row, key) ?? []),
		),
	);
	/** Największa wartość wypełnia w `pills` cały pasek. */
	const most = Math.max(
		0,
		...data.map((row) => valueOf(row, series[0].key) ?? 0),
	);
	const tickLabels = ticks.map(formatAxis);
	const isPills = type === "pills";
	const plotTop = isPills ? 0 : 10;
	const left = isPills
		? 0
		: Math.max(...tickLabels.map((label) => label.length)) * charWidth + 12;
	const plotWidth = Math.max(0, width - left);
	const bottom = height - axisHeight;
	const low = ticks[0];
	const high = ticks[ticks.length - 1];
	const y = (value: number) =>
		bottom - ((value - low) / (high - low)) * (bottom - plotTop);

	const isBar = type === "bar" || isPills;
	const band =
		(plotWidth + (isPills ? pillGap : 0)) / Math.max(1, data.length);
	/** Margines na kropki na skrajach linii. */
	const edge = 6;
	const pointX = (index: number) =>
		isBar || data.length < 2
			? left + band * (index + 0.5) - (isPills ? pillGap / 2 : 0)
			: left +
				edge +
				(index / (data.length - 1)) * (plotWidth - edge * 2);

	const labels = data.map((row) => String(row[x] ?? ""));
	const labelWidth =
		Math.max(0, ...labels.map((label) => label.length)) * charWidth + 14;
	// Etykiety, które by na siebie nachodziły, są pomijane.
	const every = Math.max(
		1,
		Math.ceil((data.length * labelWidth) / Math.max(1, plotWidth)),
	);

	/** Podpisy linii: zawsze pierwszy i ostatni, a między nimi tyle, ile się zmieści. */
	const steps = Math.min(
		data.length - 1,
		Math.max(1, Math.floor(plotWidth / (labelWidth * 1.5))),
	);
	const shownLabels = new Set(
		Array.from({ length: steps + 1 }, (_, step) =>
			Math.round((step / Math.max(1, steps)) * (data.length - 1)),
		),
	);

	const barGap = 2;
	const barWidth = isPills
		? Math.max(1, band - pillGap)
		: Math.max(
				1,
				Math.min(
					24,
					(band * 0.7 - barGap * (series.length - 1)) / series.length,
				),
			);
	const groupWidth = barWidth * series.length + barGap * (series.length - 1);

	const active =
		activeIndex !== undefined && activeIndex < data.length
			? activeIndex
			: undefined;

	const onPointer = (event: ReactPointerEvent<HTMLDivElement>) => {
		const offset =
			event.clientX - event.currentTarget.getBoundingClientRect().left;
		const ratio = isBar
			? Math.floor((offset - left) / band)
			: Math.round(
					((offset - left - edge) / (plotWidth - edge * 2)) *
						(data.length - 1),
				);
		setActiveIndex(Math.min(data.length - 1, Math.max(0, ratio)));
	};

	const onKeyDown = (event: KeyboardEvent) => {
		const last = data.length - 1;
		const current = active ?? last;
		const next = {
			ArrowLeft: Math.max(0, current - 1),
			ArrowRight: Math.min(last, current + 1),
			Home: 0,
			End: last,
		}[event.key];
		if (next !== undefined) {
			event.preventDefault();
			setActiveIndex(next);
		} else if (event.key === "Escape" && active !== undefined) {
			event.preventDefault();
			setActiveIndex(undefined);
		}
	};

	/** Fragmenty linii między brakującymi wartościami. */
	const segments = (key: string) => {
		const result: [number, number][][] = [[]];
		data.forEach((row, index) => {
			const value = valueOf(row, key);
			if (value === null) result.push([]);
			else result[result.length - 1].push([pointX(index), y(value)]);
		});
		return result.filter((segment) => segment.length > 0);
	};
	const toLine = (points: [number, number][]) =>
		`M${points.map((point) => point.join(",")).join("L")}`;

	const text = (row: ChartRow, key: string) => {
		const value = valueOf(row, key);
		return value === null ? "–" : formatValue(value);
	};

	const swatch = (index: number) => (
		<svg
			viewBox="0 0 16 8"
			aria-hidden="true"
			className={cn("h-2 w-4 shrink-0", seriesColor[index])}
		>
			{isBar ? (
				<rect x="4" width="8" height="8" rx="2" fill="currentColor" />
			) : (
				<path
					d="M1 4h14"
					stroke="currentColor"
					strokeWidth={2}
					strokeLinecap="round"
					strokeDasharray={["none", "5 4", "1 4"][index]}
				/>
			)}
		</svg>
	);

	return (
		<div className={cn("w-full min-w-0 text-foreground", className)}>
			{series.length > 1 && (
				<ul className="mb-4 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-muted-foreground">
					{series.map((item, index) => (
						<li key={item.key} className="flex items-center gap-2">
							{swatch(index)}
							{item.label}
						</li>
					))}
				</ul>
			)}
			<div
				ref={plotRef}
				role="group"
				aria-label={ariaLabel}
				aria-busy={loading || undefined}
				tabIndex={data.length > 0 ? 0 : undefined}
				style={{ height }}
				className="relative w-full touch-pan-y select-none rounded-panel focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
				onPointerMove={data.length > 0 ? onPointer : undefined}
				onPointerDown={data.length > 0 ? onPointer : undefined}
				onPointerLeave={(event) => {
					// Po dotknięciu wartości zostają na ekranie, aż dotkniesz gdzie indziej.
					if (event.pointerType !== "touch")
						setActiveIndex(undefined);
				}}
				onFocus={(event) => {
					if (event.currentTarget.matches(":focus-visible"))
						setActiveIndex(data.length - 1);
				}}
				onBlur={() => setActiveIndex(undefined)}
				onKeyDown={onKeyDown}
			>
				{loading ? (
					<ChartSkeleton type={type} />
				) : data.length === 0 ? (
					<div className="flex h-full items-center justify-center text-center text-sm text-muted-foreground">
						{typeof emptyMessage === "string" ? (
							<div className="px-4">
								{/* W niskim wykresie zostaje sam tekst. */}
								{height >= 160 && (
									<Sketch
										name="chart"
										className="mx-auto mb-4 h-24"
									/>
								)}
								{emptyMessage}
							</div>
						) : (
							emptyMessage
						)}
					</div>
				) : (
					width > 0 && (
						<svg
							width={width}
							height={height}
							aria-hidden="true"
							className="absolute inset-0 overflow-visible"
						>
							{!isPills &&
								ticks.map((tick, index) => (
									<g key={tick}>
										<line
											x1={left}
											x2={width}
											y1={y(tick)}
											y2={y(tick)}
											className={
												tick === 0
													? "stroke-border-control"
													: "stroke-border"
											}
										/>
										<text
											x={left - 12}
											y={y(tick)}
											dy="0.32em"
											textAnchor="end"
											className="fill-muted-foreground text-xs tabular-nums"
										>
											{tickLabels[index]}
										</text>
									</g>
								))}
							{labels.map(
								(label, index) =>
									(isPills
										? index === 0 ||
											index === data.length - 1
										: isBar
											? index % every === 0
											: shownLabels.has(index)) && (
										<text
											key={index}
											x={
												isPills
													? index && width
													: pointX(index)
											}
											y={height - 6}
											textAnchor={
												(isBar && !isPills) ||
												data.length < 2
													? "middle"
													: index === 0
														? "start"
														: index ===
															  data.length - 1
															? "end"
															: "middle"
											}
											className={cn(
												"text-xs",
												index === active
													? "fill-foreground"
													: "fill-muted-foreground",
											)}
										>
											{label}
										</text>
									),
							)}
							{!isBar && active !== undefined && (
								<line
									x1={pointX(active)}
									x2={pointX(active)}
									y1={plotTop}
									y2={bottom}
									className="stroke-border-control"
								/>
							)}
							{/* Od ostatniej, żeby najważniejsza seria była na wierzchu. */}
							<g className="animate-draw motion-reduce:animate-none">
								{series
									.map((item, index) => ({ item, index }))
									.reverse()
									.map(({ item, index }) => (
										<g
											key={item.key}
											className={seriesColor[index]}
										>
											{isBar
												? data.map((row, rowIndex) => {
														const value = valueOf(
															row,
															item.key,
														);
														if (isPills)
															return (
																<Pill
																	key={
																		rowIndex
																	}
																	x={
																		pointX(
																			rowIndex,
																		) -
																		barWidth /
																			2
																	}
																	width={
																		barWidth
																	}
																	height={
																		bottom
																	}
																	part={
																		(value ??
																			0) /
																		(most ||
																			1)
																	}
																	faded={
																		active !==
																			undefined &&
																		active !==
																			rowIndex
																	}
																/>
															);
														if (!value) return null;
														return (
															<path
																key={rowIndex}
																d={barPath(
																	pointX(
																		rowIndex,
																	) -
																		groupWidth /
																			2 +
																		index *
																			(barWidth +
																				barGap),
																	barWidth,
																	y(0),
																	y(value),
																)}
																fill="currentColor"
																className="transition-opacity duration-150"
																opacity={
																	active ===
																		undefined ||
																	active ===
																		rowIndex
																		? 1
																		: 0.4
																}
															/>
														);
													})
												: segments(item.key).map(
														(points, part) => (
															<g key={part}>
																{type ===
																	"area" && (
																	<path
																		d={`${toLine(points)}V${y(0)}H${points[0][0]}Z`}
																		fill="currentColor"
																		opacity={
																			0.1
																		}
																	/>
																)}
																<path
																	d={toLine(
																		points,
																	)}
																	fill="none"
																	stroke="currentColor"
																	strokeWidth={
																		2
																	}
																	strokeLinecap="round"
																	strokeLinejoin="round"
																	strokeDasharray={
																		seriesDash[
																			index
																		]
																	}
																/>
																{points.length ===
																	1 && (
																	<circle
																		cx={
																			points[0][0]
																		}
																		cy={
																			points[0][1]
																		}
																		r={3}
																		fill="currentColor"
																	/>
																)}
															</g>
														),
													)}
											{!isBar &&
												active !== undefined &&
												valueOf(
													data[active],
													item.key,
												) !== null && (
													<circle
														cx={pointX(active)}
														cy={y(
															valueOf(
																data[active],
																item.key,
															)!,
														)}
														r={5}
														fill="currentColor"
														strokeWidth={2}
														className="stroke-surface"
													/>
												)}
										</g>
									))}
							</g>
						</svg>
					)
				)}
				{active !== undefined && width > 0 && (
					<div
						aria-hidden="true"
						className={cn(
							"pointer-events-none absolute z-10 w-max max-w-56 rounded-panel border border-border bg-popover px-4 py-3 text-xs shadow-[0_16px_40px_-12px_var(--color-shadow)]",
							isPills ? "bottom-full mb-2" : "top-0",
						)}
						style={
							// Nad paskami dymek równa się z brzegiem swojego dnia.
							pointX(active) < left + plotWidth / 2
								? {
										left:
											pointX(active) +
											(isPills ? -barWidth / 2 : 14),
									}
								: {
										right:
											width -
											pointX(active) +
											(isPills ? -barWidth / 2 : 14),
									}
						}
					>
						<div className="mb-1.5 text-muted-foreground">
							{labels[active]}
						</div>
						<div className="grid gap-1">
							{series.map((item, index) => (
								<div
									key={item.key}
									className="flex items-center gap-2"
								>
									{swatch(index)}
									<span className="font-medium tabular-nums">
										{text(data[active], item.key)}
									</span>
									<span className="truncate text-muted-foreground">
										{item.label}
									</span>
								</div>
							))}
						</div>
					</div>
				)}
				<span role="status" className="sr-only">
					{loading && "Loading…"}
					{active !== undefined &&
						`${labels[active]}: ${series
							.map(
								(item) =>
									`${item.label} ${text(data[active], item.key)}`,
							)
							.join(", ")}`}
				</span>
			</div>
			<div className="relative">
				<div className="sr-only">
					<table>
						<caption>{ariaLabel}</caption>
						<thead>
							<tr>
								<th scope="col">{x}</th>
								{series.map((item) => (
									<th key={item.key} scope="col">
										{item.label}
									</th>
								))}
							</tr>
						</thead>
						<tbody>
							{data.map((row, index) => (
								<tr key={index}>
									<th scope="row">{labels[index]}</th>
									{series.map((item) => (
										<td key={item.key}>
											{text(row, item.key)}
										</td>
									))}
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</div>
		</div>
	);
}
