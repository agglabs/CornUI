import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "../../lib/cn";
import { Sketch, type SketchName } from "../Sketch";

/**
 * Kontener treści z obramowaniem z tokenu `border`. Składa się z opcjonalnych części:
 * CardSketch, CardHeader (CardTitle, CardDescription), CardContent i CardFooter.
 */
export const Card = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
	({ className, ...props }, ref) => (
		<div
			ref={ref}
			className={cn(
				"flex flex-col rounded-panel border border-border bg-surface text-foreground",
				className,
			)}
			{...props}
		/>
	),
);
Card.displayName = "Card";

/** Rysunek na górze karty, np. produktu albo artykułu. */
export function CardSketch({
	name,
	className,
}: {
	name: SketchName;
	className?: string;
}) {
	return (
		<div
			className={cn(
				"flex justify-center overflow-hidden rounded-t-[inherit] border-b border-border bg-background py-6",
				className,
			)}
		>
			<Sketch name={name} className="h-32 max-w-none" />
		</div>
	);
}

export const CardHeader = forwardRef<
	HTMLDivElement,
	HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
	<div
		ref={ref}
		className={cn("flex flex-col gap-1.5 p-6 pb-4", className)}
		{...props}
	/>
));
CardHeader.displayName = "CardHeader";

export const CardTitle = forwardRef<
	HTMLHeadingElement,
	HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
	<h3
		ref={ref}
		className={cn(
			"text-lg font-medium leading-tight tracking-tight",
			className,
		)}
		{...props}
	/>
));
CardTitle.displayName = "CardTitle";

export const CardDescription = forwardRef<
	HTMLParagraphElement,
	HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
	<p
		ref={ref}
		className={cn("text-sm text-muted-foreground", className)}
		{...props}
	/>
));
CardDescription.displayName = "CardDescription";

export const CardContent = forwardRef<
	HTMLDivElement,
	HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
	<div ref={ref} className={cn("p-6 pt-0 text-sm", className)} {...props} />
));
CardContent.displayName = "CardContent";

export const CardFooter = forwardRef<
	HTMLDivElement,
	HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
	<div
		ref={ref}
		className={cn("flex items-center gap-3 p-6 pt-0", className)}
		{...props}
	/>
));
CardFooter.displayName = "CardFooter";
