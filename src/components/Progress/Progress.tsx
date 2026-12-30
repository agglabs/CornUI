import {
	forwardRef,
	useLayoutEffect,
	useRef,
	useState,
	type HTMLAttributes,
} from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/cn";

export const progressTrackVariants = cva(
	[
		"relative w-full overflow-hidden rounded-control border border-border bg-secondary",
	],
	{
		variants: {
			size: {
				sm: "h-1.5",
				md: "h-2.5",
				lg: "h-4",
			},
		},
		defaultVariants: {
			size: "md",
		},
	},
);

export const progressIndicatorVariants = cva(
	["h-full rounded-control transition-[width] duration-300 ease-out"],
	{
		variants: {
			variant: {
				primary: "bg-primary",
			},
		},
		defaultVariants: {
			variant: "primary",
		},
	},
);

export interface ProgressProps
	extends
		HTMLAttributes<HTMLDivElement>,
		VariantProps<typeof progressTrackVariants> {
	/** Wartość od 0 do `max`. Brak wartości = tryb nieokreślony (pulsujący pasek). */
	value?: number;
	/** Wartość maksymalna. Domyślnie 100. */
	max?: number;
	/** Kolor paska. Dostępny jest tylko `primary`. */
	variant?: "primary";
	/** Zamiast paska rząd najwyżej tylu kresek, jak w `UptimeBar`. Potrzebuje `value`. */
	bars?: number;
}

const NARROWEST = 7; // px na kreskę z odstępem

/** Rząd kresek. Na wąskim ekranie jest ich mniej, żeby się nie zlewały. */
function Bars({ count, percent }: { count: number; percent: number }) {
	const ref = useRef<HTMLDivElement>(null);
	const [fits, setFits] = useState(count);

	useLayoutEffect(() => {
		const row = ref.current;
		if (!row) return;
		const measure = () =>
			setFits(Math.max(10, Math.floor(row.clientWidth / NARROWEST)));
		measure();
		const observer = new ResizeObserver(measure);
		observer.observe(row);
		return () => observer.disconnect();
	}, []);

	const bars = Math.min(count, fits);
	// Choć trochę to przynajmniej jedna kreska, a wszystkie dopiero przy 100%.
	const filled =
		percent === 100
			? bars
			: Math.min(bars - 1, Math.ceil((percent / 100) * bars));

	return (
		<div ref={ref} className="flex h-full gap-[3px]">
			{Array.from({ length: bars }, (_, index) => (
				<span
					key={index}
					className={cn(
						"min-w-0 flex-1 animate-bar-in rounded-full transition-colors duration-300 motion-reduce:animate-none",
						index < filled ? "bg-primary" : "bg-foreground/10",
					)}
					style={{ animationDelay: `${index * 5}ms` }}
				/>
			))}
		</div>
	);
}

/**
 * Pasek postępu z rolą `progressbar`. Podaj `aria-label` albo `aria-labelledby`,
 * żeby czytnik ekranu wiedział, czego dotyczy postęp.
 */
export const Progress = forwardRef<HTMLDivElement, ProgressProps>(
	({ value, max = 100, size, variant, bars, className, ...props }, ref) => {
		const indeterminate = value === undefined;
		const percent = indeterminate
			? 0
			: Math.min(100, Math.max(0, (value / max) * 100));

		if (bars) {
			return (
				<div
					ref={ref}
					role="progressbar"
					aria-valuemin={0}
					aria-valuemax={max}
					aria-valuenow={value}
					className={cn(
						"w-full",
						size === "sm" ? "h-6" : size === "lg" ? "h-12" : "h-9",
						className,
					)}
					{...props}
				>
					<Bars count={bars} percent={percent} />
				</div>
			);
		}

		return (
			<div
				ref={ref}
				role="progressbar"
				aria-valuemin={0}
				aria-valuemax={max}
				aria-valuenow={indeterminate ? undefined : value}
				className={cn(progressTrackVariants({ size }), className)}
				{...props}
			>
				<div
					className={cn(
						progressIndicatorVariants({ variant }),
						indeterminate
							? "w-1/3 animate-pulse motion-reduce:animate-none"
							: "animate-grow motion-reduce:animate-none",
					)}
					style={indeterminate ? undefined : { width: `${percent}%` }}
				/>
			</div>
		);
	},
);

Progress.displayName = "Progress";
