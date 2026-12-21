import { forwardRef, type HTMLAttributes } from "react";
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
}

/**
 * Pasek postępu z rolą `progressbar`. Podaj `aria-label` albo `aria-labelledby`,
 * żeby czytnik ekranu wiedział, czego dotyczy postęp.
 */
export const Progress = forwardRef<HTMLDivElement, ProgressProps>(
	({ value, max = 100, size, variant, className, ...props }, ref) => {
		const indeterminate = value === undefined;
		const percent = indeterminate
			? 0
			: Math.min(100, Math.max(0, (value / max) * 100));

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
						indeterminate &&
							"w-1/3 animate-pulse motion-reduce:animate-none",
					)}
					style={indeterminate ? undefined : { width: `${percent}%` }}
				/>
			</div>
		);
	},
);

Progress.displayName = "Progress";
