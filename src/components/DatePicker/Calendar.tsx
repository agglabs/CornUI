import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { cn } from "../../lib/cn";
import { Button } from "../Button";
import {
	addDays,
	addMonths,
	format,
	monthGrid,
	startOfMonth,
	today,
	weekOffset,
} from "./dates";

export interface CalendarOptions {
	/** Najwcześniejszy dzień, „RRRR-MM-DD”. */
	min?: string;
	/** Najpóźniejszy dzień, „RRRR-MM-DD”. */
	max?: string;
	/** Wyłącza wybrane dni, np. weekendy. */
	isDateDisabled?: (date: string) => boolean;
	/** Pierwszy dzień tygodnia: 0 to niedziela, 1 to poniedziałek. Domyślnie 1. */
	weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
	/** Język nazw miesięcy i dni, np. „pl”. Domyślnie „en”. */
	locale?: string;
}

function Arrow({ d }: { d: string }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth={2}
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
		>
			<path d={d} />
		</svg>
	);
}

/** Kalendarz jednego miesiąca. Kliknięcie w tytuł pokazuje miesiące, a potem lata. */
export function Calendar({
	start,
	end,
	onSelect,
	selectingEnd = false,
	min,
	max,
	isDateDisabled,
	weekStartsOn = 1,
	locale = "en",
}: CalendarOptions & {
	start?: string;
	/** Koniec zakresu. Przy jednym dniu pusty. */
	end?: string;
	onSelect: (date: string) => void;
	/** Trwa wybór końca zakresu, więc zakres rysuje się do wskazanego dnia. */
	selectingEnd?: boolean;
}) {
	const clamp = (date: string) =>
		min && date < min ? min : max && date > max ? max : date;
	const [focused, setFocused] = useState(() =>
		clamp(end ?? start ?? today()),
	);
	const [hovered, setHovered] = useState<string>();
	const [view, setView] = useState<"days" | "months" | "years">("days");
	const gridRef = useRef<HTMLTableElement>(null);
	const cellsRef = useRef<HTMLDivElement>(null);
	const moveFocus = useRef(true);

	useEffect(() => {
		if (view !== "days" || !moveFocus.current) return;
		moveFocus.current = false;
		gridRef.current
			?.querySelector<HTMLElement>('[tabindex="0"]')
			?.focus({ preventScroll: true });
	}, [focused, view]);

	// Kliknięty przycisk znika przy zmianie widoku, więc fokus idzie na bieżący miesiąc lub rok.
	useEffect(() => {
		if (view === "days") return;
		cellsRef.current
			?.querySelector<HTMLElement>("[aria-current]")
			?.focus({ preventScroll: true });
	}, [view]);

	const year = Number(focused.slice(0, 4));
	const firstYear = year - (year % 12);
	const disabled = (date: string) =>
		Boolean(
			(min && date < min) ||
			(max && date > max) ||
			isDateDisabled?.(date),
		);

	const pageMonths = { days: 1, months: 12, years: 144 }[view];
	const pageStart = {
		days: startOfMonth(focused),
		months: `${focused.slice(0, 4)}-01-01`,
		years: `${String(firstYear).padStart(4, "0")}-01-01`,
	}[view];
	const canPrev = !min || pageStart > min;
	const canNext = !max || addMonths(pageStart, pageMonths) <= max;

	const onKeyDown = (event: KeyboardEvent) => {
		const offset = weekOffset(focused, weekStartsOn);
		const months = event.shiftKey ? 12 : 1;
		const next = {
			ArrowLeft: () => addDays(focused, -1),
			ArrowRight: () => addDays(focused, 1),
			ArrowUp: () => addDays(focused, -7),
			ArrowDown: () => addDays(focused, 7),
			Home: () => addDays(focused, -offset),
			End: () => addDays(focused, 6 - offset),
			PageUp: () => addMonths(focused, -months),
			PageDown: () => addMonths(focused, months),
		}[event.key];
		if (!next) return;
		event.preventDefault();
		moveFocus.current = true;
		setHovered(undefined);
		setFocused(clamp(next()));
	};

	// Podgląd zakresu przed wybraniem końca.
	const preview = selectingEnd ? (hovered ?? focused) : end;
	const [from, to] =
		start && preview
			? start <= preview
				? [start, preview]
				: [preview, start]
			: [undefined, undefined];

	const title = {
		days: format(focused, locale, { month: "long", year: "numeric" }),
		months: String(year),
		years: `${firstYear} – ${firstYear + 11}`,
	}[view];

	const cells =
		view === "months"
			? Array.from({ length: 12 }, (_, i) => {
					const month = `${focused.slice(0, 4)}-${String(i + 1).padStart(2, "0")}-01`;
					return {
						key: month,
						label: format(month, locale, { month: "short" }),
						current: month === startOfMonth(focused),
						off:
							Boolean(max && month > max) ||
							Boolean(min && addMonths(month, 1) <= min),
						go: () => {
							moveFocus.current = true;
							setFocused(
								clamp(
									addMonths(
										focused,
										i + 1 - Number(focused.slice(5, 7)),
									),
								),
							);
							setView("days");
						},
					};
				})
			: Array.from({ length: 12 }, (_, i) => {
					const y = String(firstYear + i).padStart(4, "0");
					return {
						key: y,
						label: y,
						current: firstYear + i === year,
						off:
							Boolean(max && y > max.slice(0, 4)) ||
							Boolean(min && y < min.slice(0, 4)),
						go: () => {
							setFocused(
								clamp(
									addMonths(
										focused,
										(firstYear + i - year) * 12,
									),
								),
							);
							setView("months");
						},
					};
				});

	return (
		<div className="w-63">
			<div className="mb-3 flex items-center justify-between">
				<button
					type="button"
					aria-live="polite"
					disabled={view === "years"}
					onClick={() =>
						setView(view === "days" ? "months" : "years")
					}
					className="h-8 cursor-pointer rounded-control px-3 text-sm font-medium tabular-nums transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-primary disabled:cursor-default disabled:hover:bg-transparent"
				>
					{title}
				</button>
				<div className="flex gap-1">
					{([-1, 1] as const).map((step) => (
						<Button
							key={step}
							variant="ghost"
							size="icon"
							className="size-8"
							aria-label={`${step < 0 ? "Previous" : "Next"} ${{ days: "month", months: "year", years: "years" }[view]}`}
							disabled={step < 0 ? !canPrev : !canNext}
							onClick={() =>
								setFocused(
									clamp(
										addMonths(focused, step * pageMonths),
									),
								)
							}
						>
							<Arrow
								d={
									step < 0
										? "m15 18-6-6 6-6"
										: "m9 18 6-6-6-6"
								}
							/>
						</Button>
					))}
				</div>
			</div>
			<div className="h-61">
				{view === "days" ? (
					<table
						ref={gridRef}
						role="grid"
						aria-label={title}
						onKeyDown={onKeyDown}
						onPointerLeave={() => setHovered(undefined)}
						className="w-full border-collapse text-center text-sm"
					>
						<thead>
							<tr>
								{monthGrid(focused, weekStartsOn)[0].map(
									(date) => (
										<th
											key={date}
											scope="col"
											abbr={format(date, locale, {
												weekday: "long",
											})}
											className="h-7 text-xs font-normal text-muted-foreground"
										>
											{format(date, locale, {
												weekday: "short",
											}).slice(0, 2)}
										</th>
									),
								)}
							</tr>
						</thead>
						<tbody>
							{monthGrid(focused, weekStartsOn).map((week) => (
								<tr key={week[0]}>
									{week.map((date) => {
										const isEdge =
											date === from || date === to;
										const isPicked =
											date === start || isEdge;
										const inRange = Boolean(
											from &&
											to &&
											from !== to &&
											date >= from &&
											date <= to,
										);
										const off = disabled(date);
										return (
											<td
												key={date}
												aria-selected={
													isPicked || inRange
												}
												className={cn(
													"p-0",
													inRange && "bg-accent",
													inRange &&
														date === from &&
														"rounded-l-full",
													inRange &&
														date === to &&
														"rounded-r-full",
												)}
											>
												<button
													type="button"
													tabIndex={
														date === focused
															? 0
															: -1
													}
													aria-label={format(
														date,
														locale,
														{
															dateStyle: "full",
														},
													)}
													aria-current={
														date === today()
															? "date"
															: undefined
													}
													aria-disabled={
														off || undefined
													}
													onPointerEnter={() =>
														setHovered(date)
													}
													onClick={() => {
														if (off) return;
														setFocused(date);
														onSelect(date);
													}}
													className={cn(
														"relative size-9 cursor-pointer rounded-full tabular-nums transition-colors hover:bg-foreground/10 focus-visible:outline-2 focus-visible:outline-primary",
														date.slice(0, 7) !==
															focused.slice(
																0,
																7,
															) &&
															"text-muted-foreground/60",
														date === today() &&
															"after:absolute after:bottom-1 after:left-1/2 after:size-1 after:-translate-x-1/2 after:rounded-full after:bg-current",
														isPicked &&
															"bg-primary font-medium text-primary-foreground hover:bg-primary focus-visible:outline-offset-2",
														off &&
															"cursor-not-allowed text-muted-foreground/40 line-through hover:bg-transparent",
													)}
												>
													{Number(date.slice(8))}
												</button>
											</td>
										);
									})}
								</tr>
							))}
						</tbody>
					</table>
				) : (
					<div
						ref={cellsRef}
						className="grid h-full grid-cols-3 gap-1"
					>
						{cells.map((cell) => (
							<button
								key={cell.key}
								type="button"
								disabled={cell.off}
								aria-current={cell.current || undefined}
								onClick={cell.go}
								className="cursor-pointer rounded-control text-sm tabular-nums transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent aria-[current]:bg-accent aria-[current]:font-medium"
							>
								{cell.label}
							</button>
						))}
					</div>
				)}
			</div>
		</div>
	);
}
