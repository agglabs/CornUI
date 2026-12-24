import {
	useEffect,
	useId,
	useRef,
	useState,
	type KeyboardEvent,
	type ReactNode,
} from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/cn";

export const tabsListVariants = cva("relative flex min-w-0 max-w-full", {
	variants: {
		variant: {
			underline: "w-full shadow-[inset_0_-1px_0_var(--color-border)]",
			// Bez `w-fit`: Safari nie zwęża wtedy paska poniżej szerokości wszystkich zakładek.
			pill: "justify-self-start rounded-control border border-border bg-field p-1",
		},
		fullWidth: {
			true: "w-full",
		},
	},
	defaultVariants: { variant: "underline" },
});

// Bez maski: Safari rysuje wtedy tekst przewijanego paska z opóźnieniem.
const scrollerClass =
	"relative flex min-w-0 flex-1 overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden";

// Miejsce na strzałkę i zanikanie. Wybrana zakładka nie chowa się pod nimi.
const ARROW_SPACE = 56;

const reduceMotion = () =>
	window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Szerokość samych zakładek. `scrollWidth` liczy też podświetlenie, które po ubyciu zakładek
 * stoi jeszcze chwilę na starym miejscu.
 */
function tabsWidth(list: HTMLElement) {
	const tabs = list.querySelectorAll<HTMLElement>('[role="tab"]');
	const last = tabs[tabs.length - 1];
	return last ? last.offsetLeft + last.offsetWidth : 0;
}

/**
 * Przewija pasek w tempie podświetlenia. Safari samo skraca krótkie przewijanie do skoku.
 * Zwraca funkcję, która je przerywa.
 */
function glide(list: HTMLElement, to: number) {
	const from = list.scrollLeft;
	const end = Math.max(0, Math.min(to, tabsWidth(list) - list.clientWidth));
	if (reduceMotion()) {
		list.scrollLeft = end;
		return () => {};
	}
	let started: number | undefined;
	const step = (now: number) => {
		started ??= now;
		const part = Math.min(1, (now - started) / 300);
		list.scrollLeft = from + (end - from) * (1 - (1 - part) ** 4);
		if (part < 1) frame = requestAnimationFrame(step);
	};
	let frame = requestAnimationFrame(step);
	return () => cancelAnimationFrame(frame);
}

/** Miejsce paska, w którym cała zakładka jest widoczna, albo null, gdy już jest. */
function placeFor(list: HTMLElement, tab: HTMLElement) {
	const start = tab.offsetLeft - ARROW_SPACE;
	const end = tab.offsetLeft + tab.offsetWidth + ARROW_SPACE;
	if (start < list.scrollLeft) return start;
	return end > list.scrollLeft + list.clientWidth
		? end - list.clientWidth
		: null;
}

/** Strzałka na skraju paska. Pod nią zakładki zanikają w kolorze tła. */
function ScrollArrow({
	side,
	pill,
	visible,
	onClick,
}: {
	side: "start" | "end";
	pill: boolean;
	visible: boolean;
	onClick: () => void;
}) {
	return (
		<div
			// Tylko dla myszy i dotyku: z klawiatury po zakładkach chodzi się strzałkami.
			aria-hidden="true"
			className={cn(
				"pointer-events-none absolute z-10 flex w-16 items-center from-(--tabs-fade) from-55% to-transparent",
				side === "start"
					? "left-0 bg-linear-to-r pl-1"
					: "right-0 justify-end bg-linear-to-l pr-1",
				pill
					? "inset-y-0 [--tabs-fade:color-mix(in_srgb,#fff_4%,var(--color-background))]"
					: "top-0 bottom-0.5 [--tabs-fade:var(--color-background)]",
				pill &&
					(side === "start" ? "rounded-l-full" : "rounded-r-full"),
				!visible && "invisible",
			)}
		>
			<button
				type="button"
				tabIndex={-1}
				onClick={onClick}
				className="pointer-events-auto flex size-8 cursor-pointer items-center justify-center rounded-control text-muted-foreground hover:bg-accent hover:text-foreground"
			>
				<svg
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth={2}
					strokeLinecap="round"
					strokeLinejoin="round"
					className="size-4"
				>
					<path
						d={
							side === "start"
								? "m15 18-6-6 6-6"
								: "m9 18 6-6-6-6"
						}
					/>
				</svg>
			</button>
		</div>
	);
}

export const tabVariants = cva(
	[
		"relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap font-medium text-muted-foreground transition-colors",
		"hover:text-foreground aria-selected:text-foreground disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:text-muted-foreground",
		"focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary",
		"[&_svg]:size-4 [&_svg]:shrink-0",
	],
	{
		variants: {
			variant: {
				underline: "rounded-control",
				pill: "rounded-control",
			},
			size: {
				sm: "h-8 px-3 text-sm",
				md: "h-10 px-4 text-sm",
				lg: "h-12 px-5 text-base",
			},
			fullWidth: {
				true: "flex-1",
			},
		},
		defaultVariants: { variant: "underline", size: "md" },
	},
);

export interface TabItem {
	value: string;
	label: ReactNode;
	/** Ikona przed tekstem. */
	icon?: ReactNode;
	/** Mały licznik za tekstem, np. liczba wiadomości. */
	count?: number;
	/** Treść pod zakładkami. Bez niej Tabs działa jak sam przełącznik. */
	content?: ReactNode;
	disabled?: boolean;
}

export interface TabsProps extends VariantProps<typeof tabVariants> {
	items: TabItem[];
	/** Wybrana zakładka (tryb kontrolowany). */
	value?: string;
	/** Zakładka na start. Domyślnie pierwsza dostępna. */
	defaultValue?: string;
	onValueChange?: (value: string) => void;
	/** Trzyma ukryte treści w DOM, więc np. wpisany tekst nie znika przy zmianie zakładki. */
	keepMounted?: boolean;
	/** Nazwa grupy zakładek dla czytnika ekranu. */
	"aria-label": string;
	className?: string;
}

/**
 * Zakładki. Tab wchodzi na wybraną zakładkę, strzałki w lewo i prawo zmieniają wybór,
 * Home i End idą na skraje. Nieaktywne zakładki są pomijane. Gdy się nie mieszczą, pasek
 * przewija się w bok, a na skraju, za którym coś jest, widać strzałkę.
 */
export function Tabs({
	items,
	value,
	defaultValue,
	onValueChange,
	keepMounted = false,
	variant,
	size,
	fullWidth,
	className,
	"aria-label": ariaLabel,
}: TabsProps) {
	const id = useId();
	const listRef = useRef<HTMLDivElement>(null);
	const [internalValue, setInternalValue] = useState(
		() => defaultValue ?? items.find((item) => !item.disabled)?.value,
	);
	const [indicator, setIndicator] = useState<{
		left: number;
		width: number;
	} | null>(null);
	const [hidden, setHidden] = useState({ start: false, end: false });
	const shownOnce = useRef(false);
	const stopRef = useRef(() => {});
	const current = value !== undefined ? value : internalValue;

	// Po której stronie są jeszcze zakładki. Zapas 1 px na ułamki przy powiększeniu strony.
	const measureEdges = () => {
		const list = listRef.current;
		if (!list) return;
		const start = list.scrollLeft > 1;
		const end = list.scrollLeft + list.clientWidth < tabsWidth(list) - 1;
		setHidden((prev) =>
			prev.start === start && prev.end === end ? prev : { start, end },
		);
	};

	const scrollTo = (left: number) => {
		stopRef.current();
		if (listRef.current) stopRef.current = glide(listRef.current, left);
	};

	const scrollPage = (direction: 1 | -1) => {
		const list = listRef.current;
		if (!list) return;
		const page = Math.max(80, list.clientWidth - 2 * ARROW_SPACE);
		scrollTo(list.scrollLeft + direction * page);
	};

	const select = (next: string) => {
		if (next === current) return;
		if (value === undefined) setInternalValue(next);
		onValueChange?.(next);
	};

	// Wskaźnik jedzie przez `left`, a nie `translate`: Safari dawał wtedy tekstom osobne warstwy. Mierzymy też po zmianie rozmiaru, np. gdy wczyta się font.
	useEffect(() => {
		const list = listRef.current;
		if (!list) return;
		const measure = () => {
			measureEdges();
			const tab = list.querySelector<HTMLElement>(
				'[aria-selected="true"]',
			);
			setIndicator((prev) => {
				if (!tab) return null;
				const next = { left: tab.offsetLeft, width: tab.offsetWidth };
				return prev?.left === next.left && prev.width === next.width
					? prev
					: next;
			});
		};
		measure();
		const observer = new ResizeObserver(measure);
		observer.observe(list);
		for (const tab of list.querySelectorAll('[role="tab"]'))
			observer.observe(tab);
		return () => observer.disconnect();
	}, [current, items]);

	// Wybrana zakładka jest zawsze widoczna, także gdy wybór przyszedł z zewnątrz.
	useEffect(() => {
		const list = listRef.current;
		const tab = list?.querySelector<HTMLElement>('[aria-selected="true"]');
		const left = list && tab ? placeFor(list, tab) : null;
		if (list && left !== null) {
			if (shownOnce.current) scrollTo(left);
			else {
				list.scrollLeft = Math.min(
					left,
					tabsWidth(list) - list.clientWidth,
				);
			}
		}
		shownOnce.current = true;
	}, [current]);

	useEffect(() => () => stopRef.current(), []);

	const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
		const tabs = Array.from(
			listRef.current?.querySelectorAll<HTMLButtonElement>(
				'[role="tab"]:not(:disabled)',
			) ?? [],
		);
		const index = tabs.indexOf(document.activeElement as HTMLButtonElement);
		if (index < 0) return;
		const target = {
			ArrowRight: (index + 1) % tabs.length,
			ArrowLeft: (index - 1 + tabs.length) % tabs.length,
			Home: 0,
			End: tabs.length - 1,
		}[event.key];
		if (target === undefined) return;
		event.preventDefault();
		tabs[target].focus({ preventScroll: true });
		select(tabs[target].dataset.value ?? "");
	};

	const tabId = (index: number) => `${id}-tab-${index}`;
	const panelId = (index: number) => `${id}-panel-${index}`;
	const isRendered = (item: TabItem) =>
		item.content !== undefined && (keepMounted || item.value === current);

	// Gdy wybrana wartość nie pasuje do żadnej zakładki, Tab i tak musi gdzieś wejść.
	const focusableValue =
		items.find((item) => item.value === current && !item.disabled)?.value ??
		items.find((item) => !item.disabled)?.value;

	return (
		<div
			className={cn(
				"grid min-w-0 max-w-full grid-cols-[minmax(0,1fr)] gap-6",
				className,
			)}
		>
			<div className={cn(tabsListVariants({ variant, fullWidth }))}>
				<div
					ref={listRef}
					role="tablist"
					aria-label={ariaLabel}
					onKeyDown={onKeyDown}
					onScroll={measureEdges}
					// Palec albo mysz na pasku ma pierwszeństwo.
					onPointerDown={() => stopRef.current()}
					onWheel={() => stopRef.current()}
					className={cn(
						scrollerClass,
						variant === "pill" && "rounded-control",
					)}
				>
					{indicator && (
						<span
							aria-hidden="true"
							className={cn(
								"pointer-events-none absolute transition-[left,width] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
								variant === "pill"
									? "inset-y-0 rounded-control bg-accent"
									: "bottom-0 h-0.5 bg-primary",
							)}
							style={{
								width: indicator.width,
								left: indicator.left,
							}}
						/>
					)}
					{items.map((item, index) => {
						const isSelected = item.value === current;
						return (
							<button
								key={item.value}
								type="button"
								role="tab"
								id={tabId(index)}
								aria-selected={isSelected}
								aria-controls={
									isRendered(item)
										? panelId(index)
										: undefined
								}
								tabIndex={
									item.value === focusableValue ? 0 : -1
								}
								data-value={item.value}
								disabled={item.disabled}
								onClick={() => select(item.value)}
								className={tabVariants({
									variant,
									size,
									fullWidth,
								})}
							>
								{item.icon}
								{item.label}
								{item.count !== undefined && (
									<span className="rounded-full bg-foreground/10 px-1.5 text-xs leading-5 tabular-nums">
										{item.count}
									</span>
								)}
							</button>
						);
					})}
				</div>
				<ScrollArrow
					side="start"
					pill={variant === "pill"}
					visible={hidden.start}
					onClick={() => scrollPage(-1)}
				/>
				<ScrollArrow
					side="end"
					pill={variant === "pill"}
					visible={hidden.end}
					onClick={() => scrollPage(1)}
				/>
			</div>
			{items.map(
				(item, index) =>
					isRendered(item) && (
						<div
							key={item.value}
							role="tabpanel"
							id={panelId(index)}
							aria-labelledby={tabId(index)}
							tabIndex={0}
							hidden={item.value !== current}
							className="min-w-0 rounded-lg text-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
						>
							{item.content}
						</div>
					),
			)}
		</div>
	);
}
