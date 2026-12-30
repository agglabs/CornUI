import { useContext, useEffect, useRef, useState } from "react";
import { cn } from "../../lib/cn";
import { LoadingContext } from "../Loading/context";

export interface AnimatedNumberProps {
	value: number;
	/** Zapis liczby, np. z walutą. Domyślnie `1,204`. */
	format?: (value: number) => string;
	/** Czas liczenia w ms. */
	duration?: number;
	className?: string;
}

const plain = (value: number) => value.toLocaleString("en");

/** Ile miejsc po przecinku ma liczba, żeby po drodze nie było ich więcej. */
const decimalsOf = (value: number) =>
	Math.min(6, String(value).split(".")[1]?.length ?? 0);

/**
 * Liczba, która dolicza się do nowej wartości. Czytnik ekranu dostaje od razu końcową,
 * a przy `prefers-reduced-motion` nic się nie rusza.
 */
export function AnimatedNumber({
	value,
	format = plain,
	duration = 700,
	className,
}: AnimatedNumberProps) {
	const isSkeleton = useContext(LoadingContext);
	const [shown, setShown] = useState(0);
	const current = useRef(0); // co widać w tej chwili

	useEffect(() => {
		if (isSkeleton) return;
		const from = current.current;
		const start = performance.now();
		const decimals = Math.max(decimalsOf(value), decimalsOf(from));
		const isStill = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches;
		let frame = 0;
		const step = (now: number) => {
			const part = isStill
				? 1
				: Math.min(Math.max(now - start, 0) / duration, 1);
			const next = from + (value - from) * (1 - (1 - part) ** 3);
			current.current =
				part === 1 ? value : Number(next.toFixed(decimals));
			setShown(current.current);
			if (part < 1) frame = requestAnimationFrame(step);
		};
		frame = requestAnimationFrame(step);
		return () => cancelAnimationFrame(frame);
	}, [value, duration, isSkeleton]);

	return (
		<span className={cn("tabular-nums", className)}>
			<span aria-hidden="true">{format(isSkeleton ? value : shown)}</span>
			<span className="sr-only">{format(value)}</span>
		</span>
	);
}
