import { useEffect, useRef, useState, type RefObject } from "react";
import { cn } from "../../lib/cn";
import { Icon } from "../Icon";

// Bez maski: Safari rysuje wtedy tekst przewijanego paska z opóźnieniem.
export const scrollerClass =
	"flex min-w-0 flex-1 overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden";

/** Miejsce na strzałkę i zanikanie. Wybrana pozycja nie chowa się pod nimi. */
export const ARROW_SPACE = 56;

const reduceMotion = () =>
	window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Przewija pasek w tempie podświetlenia. Safari samo skraca krótkie przewijanie do skoku.
 * Zwraca funkcję, która je przerywa.
 */
function glide(list: HTMLElement, to: number, width: number) {
	const from = list.scrollLeft;
	const end = Math.max(0, Math.min(to, width - list.clientWidth));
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

const fullWidth = (list: HTMLElement) => list.scrollWidth;

/** Przewijanie paska w bok strzałkami, wspólne dla Tabs i Header. */
export function useScrollArrows(
	listRef: RefObject<HTMLElement | null>,
	/** Szerokość całej treści paska. Musi być stałą funkcją. */
	contentWidth: (list: HTMLElement) => number = fullWidth,
) {
	const [hidden, setHidden] = useState({ start: false, end: false });
	const stopRef = useRef(() => {});

	// Po której stronie jest jeszcze coś do pokazania. Zapas 1 px na ułamki przy powiększeniu strony.
	const measure = () => {
		const list = listRef.current;
		if (!list) return;
		const start = list.scrollLeft > 1;
		const end = list.scrollLeft + list.clientWidth < contentWidth(list) - 1;
		setHidden((prev) =>
			prev.start === start && prev.end === end ? prev : { start, end },
		);
	};

	const stop = () => stopRef.current();

	const scrollTo = (left: number) => {
		stop();
		const list = listRef.current;
		if (list) stopRef.current = glide(list, left, contentWidth(list));
	};

	const scrollPage = (direction: 1 | -1) => {
		const list = listRef.current;
		if (!list) return;
		const page = Math.max(80, list.clientWidth - 2 * ARROW_SPACE);
		scrollTo(list.scrollLeft + direction * page);
	};

	useEffect(() => () => stopRef.current(), []);

	return { hidden, measure, scrollTo, scrollPage, stop };
}

/** Strzałka na skraju paska. Pod nią pozycje zanikają w kolorze tła. */
export function ScrollArrow({
	side,
	visible,
	onClick,
	className,
}: {
	side: "start" | "end";
	visible: boolean;
	onClick: () => void;
	/** Miejsce w pasku i kolor tła w `--scroll-fade`. */
	className?: string;
}) {
	return (
		<div
			// Tylko dla myszy i dotyku: z klawiatury działają Tab i strzałki.
			aria-hidden="true"
			className={cn(
				"pointer-events-none absolute z-10 flex w-16 items-center from-(--scroll-fade) from-55% to-transparent",
				side === "start"
					? "left-0 bg-linear-to-r pl-1"
					: "right-0 justify-end bg-linear-to-l pr-1",
				!visible && "invisible",
				className,
			)}
		>
			<button
				type="button"
				tabIndex={-1}
				onClick={onClick}
				className="pointer-events-auto flex size-8 cursor-pointer items-center justify-center rounded-control text-muted-foreground hover:bg-accent hover:text-foreground"
			>
				<Icon
					strokeWidth={2}
					name={side === "start" ? "chevron-left" : "chevron-right"}
					className="size-4"
				/>
			</button>
		</div>
	);
}
