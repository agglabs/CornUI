import {
	useEffect,
	useRef,
	useState,
	type CSSProperties,
	type ReactNode,
} from "react";
import { cn } from "../../lib/cn";
import {
	formatColor,
	getContrast,
	readableOn,
	type ColorFormat,
} from "../../lib/color";
import { Icon } from "../Icon";
import { withLoading } from "../Loading";

export interface PaletteColor {
	/** Kolor `#rrggbb`. */
	value: string;
	name: string;
	/** Do czego służy, np. „Backgrounds”. */
	description?: ReactNode;
	/** Jaką część zajmuje w układzie `columns`, np. 6 przy tle i 1 przy akcencie. */
	share?: number;
}

export interface ColorPaletteProps {
	colors: PaletteColor[];
	/**
	 * `cards`: kafelki z kodami. `columns`: wysokie pasy, których szerokość pokazuje proporcje.
	 * `scale`: wąski rząd odcieni, np. z `getShades`.
	 */
	layout?: "cards" | "columns" | "scale";
	/** Kody do skopiowania. `scale` pokazuje tylko pierwszy. */
	formats?: ColorFormat[];
	/** W kafelkach pokazuje, jak czyta się na kolorze biały i czarny tekst. */
	contrast?: boolean;
	className?: string;
}

/** Tekst, który kopiuje się po kliknięciu, i na chwilę potwierdzenie. */
function useCopy() {
	const [state, setState] = useState<{ text: string; ok: boolean }>();
	const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
	useEffect(() => () => clearTimeout(timer.current), []);
	const copy = async (text: string) => {
		let ok = true;
		try {
			// Bez https `navigator.clipboard` nie istnieje i też rzuca błąd.
			await navigator.clipboard.writeText(text);
		} catch {
			ok = false;
		}
		setState({ text, ok });
		clearTimeout(timer.current);
		timer.current = setTimeout(() => setState(undefined), 1600);
	};
	return { state, copy };
}

/** Ocena kontrastu według WCAG. */
const gradeOf = (ratio: number) =>
	ratio >= 7
		? "AAA"
		: ratio >= 4.5
			? "AA"
			: ratio >= 3
				? "AA large"
				: "Too low";

const styleOf = (color: PaletteColor) =>
	({
		"--swatch": color.value,
		"--ink": readableOn(color.value),
	}) as CSSProperties;

const inset = "shadow-[inset_0_0_0_1px_var(--color-border)]";

function ColorPaletteView({
	colors,
	layout = "cards",
	formats = ["hex", "rgb"],
	contrast = false,
	className,
}: ColorPaletteProps) {
	const { state, copy } = useCopy();

	const renderCodes = (color: PaletteColor, buttonClass: string) => (
		<ul>
			{formats.map((format) => {
				const text = formatColor(color.value, format);
				const done = state?.text === text;
				return (
					<li key={format}>
						<button
							type="button"
							aria-label={`Copy ${color.name} ${format.toUpperCase()} ${text}`}
							onClick={() => copy(text)}
							className={cn(
								"group/code -mx-2 flex w-[calc(100%+1rem)] cursor-pointer items-center gap-2 rounded-control px-2 py-1 text-left font-mono text-xs transition-colors",
								buttonClass,
							)}
						>
							{/* Ikona zastępuje nazwę, więc kod mieści się też w wąskim pasie. */}
							<span className="relative w-8 shrink-0">
								<span
									className={cn(
										"uppercase opacity-60",
										done
											? "invisible"
											: "group-hover/code:invisible group-focus-visible/code:invisible",
									)}
								>
									{format}
								</span>
								<Icon
									name={
										done
											? state.ok
												? "check"
												: "x"
											: "copy"
									}
									className={cn(
										"absolute inset-y-0 left-0 my-auto size-3.5",
										!done &&
											"invisible group-hover/code:visible group-focus-visible/code:visible",
									)}
								/>
							</span>
							<span className="min-w-0 flex-1 truncate">
								{text}
							</span>
						</button>
					</li>
				);
			})}
		</ul>
	);

	const renderSample = (color: PaletteColor, ink: string, name: string) => {
		const ratio = getContrast(color.value, ink);
		return (
			<div>
				<div
					aria-hidden="true"
					style={{ color: ink }}
					className="text-2xl font-medium"
				>
					Aa
				</div>
				<div className="mt-1 text-xs tabular-nums">
					<span className="sr-only">{name} text: </span>
					{ratio.toFixed(1)} {gradeOf(ratio)}
				</div>
			</div>
		);
	};

	return (
		<div
			className={cn(
				"@container relative w-full text-foreground",
				className,
			)}
		>
			{layout === "cards" && (
				<ul
					className={cn(
						"grid grid-cols-1 gap-x-4 gap-y-8 @sm:grid-cols-2 @5xl:grid-cols-4",
						// Cztery kolory nie zostawiają jednego samego w rzędzie.
						colors.length === 4
							? "@3xl:grid-cols-4"
							: "@3xl:grid-cols-3",
					)}
				>
					{colors.map((color) => (
						<li key={color.name} className="min-w-0">
							<div
								style={styleOf(color)}
								className={cn(
									"flex h-36 items-end justify-between rounded-panel bg-(--swatch) p-5 text-(--ink)",
									inset,
								)}
							>
								{contrast && (
									<>
										{renderSample(
											color,
											"#ffffff",
											"White",
										)}
										{renderSample(
											color,
											"#000000",
											"Black",
										)}
									</>
								)}
							</div>
							<div className="mt-4 px-1">
								<h3 className="font-medium">{color.name}</h3>
								{color.description && (
									<p className="mt-0.5 text-sm text-muted-foreground">
										{color.description}
									</p>
								)}
								<div className="mt-3">
									{renderCodes(
										color,
										"text-muted-foreground hover:bg-secondary hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary",
									)}
								</div>
							</div>
						</li>
					))}
				</ul>
			)}

			{layout === "columns" && (
				<ul
					className={cn(
						"flex flex-col overflow-hidden rounded-panel border border-border @3xl:h-96 @3xl:flex-row",
					)}
				>
					{colors.map((color) => (
						<li
							key={color.name}
							style={{
								...styleOf(color),
								flexGrow: color.share ?? 1,
							}}
							className="flex min-h-40 min-w-0 flex-col justify-between gap-6 bg-(--swatch) p-5 text-(--ink) @3xl:min-w-40 @3xl:basis-0"
						>
							<div>
								<h3 className="font-medium">{color.name}</h3>
								{color.description && (
									<p className="mt-0.5 text-sm opacity-70">
										{color.description}
									</p>
								)}
							</div>
							{renderCodes(
								color,
								"hover:bg-(--ink)/12 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--ink)",
							)}
						</li>
					))}
				</ul>
			)}

			{layout === "scale" && (
				<ul className="grid grid-cols-4 gap-2 @2xl:auto-cols-fr @2xl:grid-flow-col @2xl:grid-cols-none">
					{colors.map((color) => {
						const text = formatColor(color.value, formats[0]);
						const done = state?.text === text;
						return (
							<li key={color.name} className="min-w-0">
								<button
									type="button"
									aria-label={`Copy ${color.name} ${text}`}
									onClick={() => copy(text)}
									style={styleOf(color)}
									className="group/shade block w-full cursor-pointer rounded-2xl text-left outline-offset-2 focus-visible:outline-2 focus-visible:outline-primary"
								>
									<span
										className={cn(
											"flex h-16 items-center justify-center rounded-2xl bg-(--swatch) text-(--ink)",
											inset,
										)}
									>
										<Icon
											name={
												done
													? state.ok
														? "check"
														: "x"
													: "copy"
											}
											className={cn(
												"size-4",
												!done &&
													"opacity-0 group-hover/shade:opacity-70 group-focus-visible/shade:opacity-70",
											)}
										/>
									</span>
									<span className="mt-2 block truncate px-1 text-xs font-medium">
										{color.name}
									</span>
									<span className="mt-0.5 block truncate px-1 font-mono text-[11px] text-muted-foreground">
										{text}
									</span>
								</button>
							</li>
						);
					})}
				</ul>
			)}
			<span role="status" className="sr-only">
				{state &&
					(state.ok ? `${state.text} copied` : "Could not copy")}
			</span>
		</div>
	);
}

/**
 * Kolory marki do pokazania, np. w brand guidelines. Kliknięcie kopiuje kod koloru.
 */
export const ColorPalette = withLoading<ColorPaletteProps>(
	"ColorPalette",
	ColorPaletteView,
	{
		colors: Array.from({ length: 4 }, (_, index) => ({
			value: "#808080",
			name: `Color ${index}`,
		})),
	},
);
