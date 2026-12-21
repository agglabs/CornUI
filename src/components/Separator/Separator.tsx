import { forwardRef, type HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/cn";

export const separatorVariants = cva(["shrink-0 bg-border-control"], {
	variants: {
		orientation: {
			horizontal: "h-px w-full",
			vertical: "h-full w-px self-stretch",
		},
	},
	defaultVariants: {
		orientation: "horizontal",
	},
});

export interface SeparatorProps
	extends
		HTMLAttributes<HTMLDivElement>,
		VariantProps<typeof separatorVariants> {
	/**
	 * Czy linia tylko dekoruje podział. Dekoracyjna linia jest ukryta przed czytnikiem ekranu.
	 * Ustaw `false`, gdy separator rozdziela sekcje i czytnik ma go ogłosić jako `separator`.
	 */
	decorative?: boolean;
}

/**
 * Linia oddzielająca treść. Opcjonalnie działa też jako podpis w środku linii,
 * jeśli podasz tekst jako `children` (np. „lub”).
 */
export const Separator = forwardRef<HTMLDivElement, SeparatorProps>(
	(
		{ orientation, decorative = true, className, children, ...props },
		ref,
	) => {
		const dir: "horizontal" | "vertical" = orientation ?? "horizontal";
		const aria = decorative
			? { role: "none" as const }
			: { role: "separator" as const, "aria-orientation": dir };

		if (children && dir === "horizontal") {
			return (
				<div
					ref={ref}
					className={cn("flex w-full items-center gap-3", className)}
					{...aria}
					{...props}
				>
					<div
						className={cn(
							separatorVariants({ orientation: dir }),
							"w-auto flex-1",
						)}
						aria-hidden="true"
					/>
					<span className="shrink-0 text-sm text-muted-foreground">
						{children}
					</span>
					<div
						className={cn(
							separatorVariants({ orientation: dir }),
							"w-auto flex-1",
						)}
						aria-hidden="true"
					/>
				</div>
			);
		}

		return (
			<div
				ref={ref}
				className={cn(
					separatorVariants({ orientation: dir }),
					className,
				)}
				{...aria}
				{...props}
			/>
		);
	},
);

Separator.displayName = "Separator";
