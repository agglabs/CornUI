import {
	useEffect,
	useId,
	useRef,
	useState,
	type CSSProperties,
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

// Zakładki, które się nie mieszczą, przewijają się w bok i zanikają pod strzałką.
const scrollerClass = cn(
	"relative flex min-w-0 flex-1 overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
	"[mask-image:linear-gradient(to_right,transparent_var(--hide-start),#000_var(--show-start),#000_calc(100%_-_var(--show-end)),transparent_calc(100%_-_var(--hide-end)))]",
);

// Miejsce na strzałkę i zanikanie. Wybrana zakładka nie chowa się pod nimi.
const ARROW_SPACE = 56;

const reduceMotion = () =>
	window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Przewija sam pasek, a nie stronę, tak żeby zakładka była w całości widoczna. */
function reveal(list: HTMLElement, tab: HTMLElement, smooth: boolean) {
	const start = tab.offsetLeft - ARROW_SPACE;
	const end = tab.offsetLeft + tab.offsetWidth + ARROW_SPACE;
	const left =
		start < list.scrollLeft
			? start
			: end > list.scrollLeft + list.clientWidth
				? end - list.clientWidth
				: null;
	if (left === null) return;
	list.scrollTo({
		left,
		behavior: smooth && !reduceMotion() ? "smooth" : "instant",
	});
}

function ScrollArrow({
	side,
	visible,
	onClick,
}: {
	side: "start" | "end";
	visible: boolean;
	onClick: () => void;
}) {
	return (
		// Tylko dla myszy i dotyku: z klawiatury po zakładkach chodzi się strzałkami.
		<button
			type="button"
			tabIndex={-1}
			aria-hidden="true"
			onClick={onClick}
			className={cn(
				"absolute top-1/2 z-20 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-control text-muted-foreground transition-[opacity,color,background-color] duration-200 hover:bg-accent hover:text-foreground motion-reduce:transition-none",
				side === "start" ? "left-1" : "right-1",
				!visible && "pointer-events-none opacity-0",
			)}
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
					d={side === "start" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"}
				/>
			</svg>
		</button>
	);
}

export const tabVariants = cva(
	[
		"relative z-10 inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap font-medium text-muted-foreground transition-colors",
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
	const current = value !== undefined ? value : internalValue;

	// Po której stronie są jeszcze zakładki. Zapas 1 px na ułamki przy powiększeniu strony.
	const measureEdges = () => {
		const list = listRef.current;
		if (!list) return;
		const start = list.scrollLeft > 1;
		const end = list.scrollLeft + list.clientWidth < list.scrollWidth - 1;
		setHidden((prev) =>
			prev.start === start && prev.end === end ? prev : { start, end },
		);
	};

	const scrollPage = (direction: 1 | -1) => {
		const list = listRef.current;
		list?.scrollBy({
			left: direction * Math.max(80, list.clientWidth - 2 * ARROW_SPACE),
			behavior: reduceMotion() ? "instant" : "smooth",
		});
	};

	const select = (next: string) => {
		if (next === current) return;
		if (value === undefined) setInternalValue(next);
		onValueChange?.(next);
	};

	// Wskaźnik jedzie do wybranej zakładki. Mierzymy też po zmianie rozmiaru, np. gdy wczyta się font.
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
		if (list && tab) reveal(list, tab, shownOnce.current);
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
					className={cn(
						scrollerClass,
						variant === "pill" && "rounded-control",
					)}
					style={
						{
							"--hide-start": hidden.start ? "32px" : "0px",
							"--show-start": hidden.start ? "56px" : "0px",
							"--hide-end": hidden.end ? "32px" : "0px",
							"--show-end": hidden.end ? "56px" : "0px",
						} as CSSProperties
					}
				>
					{indicator && (
						<span
							aria-hidden="true"
							className={cn(
								"pointer-events-none absolute left-0 transition-[translate,width] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
								variant === "pill"
									? "inset-y-0 rounded-control bg-accent"
									: "bottom-0 h-0.5 bg-primary",
							)}
							style={{
								width: indicator.width,
								translate: `${indicator.left}px 0`,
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
					visible={hidden.start}
					onClick={() => scrollPage(-1)}
				/>
				<ScrollArrow
					side="end"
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
