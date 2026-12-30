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
import {
	ARROW_SPACE,
	ScrollArrow,
	scrollerClass,
	useScrollArrows,
} from "../ScrollArrow";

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

/**
 * Szerokość samych zakładek. `scrollWidth` liczy też podświetlenie, które po ubyciu zakładek
 * stoi jeszcze chwilę na starym miejscu.
 */
function tabsWidth(list: HTMLElement) {
	const tabs = list.querySelectorAll<HTMLElement>('[role="tab"]');
	const last = tabs[tabs.length - 1];
	return last ? last.offsetLeft + last.offsetWidth : 0;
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
	const shownOnce = useRef(false);
	const {
		hidden,
		measure: measureEdges,
		scrollTo,
		scrollPage,
		stop,
	} = useScrollArrows(listRef, tabsWidth);
	const current = value !== undefined ? value : internalValue;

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
	const arrowClass = (side: "start" | "end") =>
		variant === "pill"
			? cn(
					"inset-y-0 [--scroll-fade:color-mix(in_srgb,#fff_4%,var(--color-background))]",
					side === "start" ? "rounded-l-full" : "rounded-r-full",
				)
			: "top-0 bottom-0.5 [--scroll-fade:var(--color-background)]";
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
					onPointerDown={stop}
					onWheel={stop}
					className={cn(
						"relative",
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
					className={arrowClass("start")}
					visible={hidden.start}
					onClick={() => scrollPage(-1)}
				/>
				<ScrollArrow
					side="end"
					className={arrowClass("end")}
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
							className="min-w-0 animate-overlay-in rounded-lg text-sm motion-reduce:animate-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
						>
							{item.content}
						</div>
					),
			)}
		</div>
	);
}
