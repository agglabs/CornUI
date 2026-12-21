import { useLayoutEffect, type RefObject } from "react";

type Side = "top" | "bottom" | "left" | "right";
type Align = "start" | "center" | "end";

export interface AnchoredPopoverOptions {
	side?: Side;
	align?: Align;
	/** Odstęp od elementu, w px. */
	gap?: number;
	/** Największa wysokość w px. Na niskim ekranie i tak jest mniejsza. */
	maxHeight?: number;
	/** Szerokość co najmniej taka jak element, przy którym się otwiera. */
	matchWidth?: boolean;
}

/** Najmniejszy odstęp od krawędzi okna, w px. */
const EDGE = 8;
/** Poniżej tej wysokości lista byłaby nieczytelna, w px. */
const MIN_HEIGHT = 80;

const opposite: Record<Side, Side> = {
	top: "bottom",
	bottom: "top",
	left: "right",
	right: "left",
};

/**
 * Pokazuje element nad całą stroną (Popover API), więc nie ucina go `overflow` rodzica,
 * np. tabeli. Element zostaje na swoim miejscu w DOM, dzięki czemu działają zdarzenia
 * klawiatury i pętla fokusu w Dialogu. Gdy brakuje miejsca, otwiera się po drugiej stronie.
 *
 * Element musi mieć `popover="manual"` i klasę `fixed`. Pokazuje się w `useLayoutEffect`,
 * więc zwykły `useEffect`, także w dziecku, może już ustawić w nim fokus.
 */
export function useAnchoredPopover(
	open: boolean,
	anchorRef: RefObject<HTMLElement | null>,
	floatingRef: RefObject<HTMLElement | null>,
	{
		side = "bottom",
		align = "start",
		gap = 8,
		maxHeight = Infinity,
		matchWidth = false,
	}: AnchoredPopoverOptions = {},
) {
	useLayoutEffect(() => {
		const anchor = anchorRef.current;
		const floating = floatingRef.current;
		if (!open || !anchor || !floating) return;

		const supported = typeof floating.showPopover === "function";
		if (supported && !floating.matches(":popover-open"))
			floating.showPopover();

		const place = () => {
			const a = anchor.getBoundingClientRect();
			const { clientWidth: vw, clientHeight: vh } =
				document.documentElement;
			const { style, scrollTop } = floating;

			style.inset = "auto";
			style.maxWidth = `${vw - EDGE * 2}px`;
			if (matchWidth) style.minWidth = `${a.width}px`;
			style.maxHeight =
				maxHeight === Infinity ? "none" : `${maxHeight}px`;
			const width = floating.offsetWidth;
			const height = floating.offsetHeight;

			const space: Record<Side, number> = {
				top: a.top - gap - EDGE,
				bottom: vh - a.bottom - gap - EDGE,
				left: a.left - gap - EDGE,
				right: vw - a.right - gap - EDGE,
			};
			const vertical = side === "top" || side === "bottom";
			const flip =
				space[side] < (vertical ? height : width) &&
				space[opposite[side]] > space[side];
			const actual = flip ? opposite[side] : side;

			const along = (start: number, end: number, length: number) =>
				align === "start"
					? start
					: align === "end"
						? end - length
						: (start + end - length) / 2;
			const clamp = (value: number, length: number, limit: number) =>
				Math.max(EDGE, Math.min(value, limit - length - EDGE));

			let top: number;
			let left: number;
			if (vertical) {
				const available = Math.max(MIN_HEIGHT, space[actual]);
				style.maxHeight = `${Math.min(maxHeight, available)}px`;
				top =
					actual === "top"
						? a.top - gap - Math.min(height, available)
						: a.bottom + gap;
				left = clamp(along(a.left, a.right, width), width, vw);
			} else {
				left = clamp(
					actual === "left" ? a.left - gap - width : a.right + gap,
					width,
					vw,
				);
				top = clamp(along(a.top, a.bottom, height), height, vh);
			}
			style.top = `${top}px`;
			style.left = `${left}px`;
			// Zmiana wysokości na czas pomiaru mogła przewinąć listę.
			floating.scrollTop = scrollTop;
		};

		const onScroll = (event: Event) => {
			// Przewijanie samej listy nie zmienia jej miejsca.
			if (!floating.contains(event.target as Node)) place();
		};

		place();
		const observer = new ResizeObserver(place);
		observer.observe(anchor);
		// Lista otwarta do góry musi się przesunąć, gdy zmieni wysokość.
		observer.observe(floating);
		window.addEventListener("resize", place);
		// Rodzic mógł się jeszcze przesuwać, np. otwierający się Dialog.
		document.addEventListener("animationend", place);
		document.addEventListener("transitionend", place);
		document.addEventListener("scroll", onScroll, true);
		return () => {
			observer.disconnect();
			window.removeEventListener("resize", place);
			document.removeEventListener("animationend", place);
			document.removeEventListener("transitionend", place);
			document.removeEventListener("scroll", onScroll, true);
			if (supported && floating.matches(":popover-open"))
				floating.hidePopover();
		};
	}, [open, anchorRef, floatingRef, side, align, gap, maxHeight, matchWidth]);
}
