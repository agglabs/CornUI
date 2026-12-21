import { forwardRef, type HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/cn";

export const skeletonVariants = cva(
	["animate-pulse bg-secondary motion-reduce:animate-none"],
	{
		variants: {
			shape: {
				text: "h-4 w-full rounded-control",
				circle: "size-10 rounded-full",
				rect: "h-24 w-full rounded-panel",
			},
		},
		defaultVariants: {
			shape: "text",
		},
	},
);

export interface SkeletonProps
	extends
		HTMLAttributes<HTMLDivElement>,
		VariantProps<typeof skeletonVariants> {}

/**
 * Szare miejsce na treść, która się ładuje. Element jest ukryty przed czytnikiem ekranu.
 * Kontener z treścią ładowanej części ustaw jako `aria-busy="true"` i dodaj ukryty tekst
 * “Loading…”, żeby czytnik wiedział, że trwa ładowanie.
 */
export const Skeleton = forwardRef<HTMLDivElement, SkeletonProps>(
	({ shape, className, ...props }, ref) => (
		<div
			ref={ref}
			aria-hidden="true"
			className={cn(skeletonVariants({ shape }), className)}
			{...props}
		/>
	),
);

Skeleton.displayName = "Skeleton";
