import { cva, type VariantProps } from "class-variance-authority";
import { type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Icon } from "../Icon";
import { Tooltip, type TooltipProps } from "../Tooltip";

export const hintVariants = cva(
	[
		"flex shrink-0 cursor-help rounded-full text-muted-foreground transition-colors hover:text-foreground",
		"focus-visible:outline-2 focus-visible:outline-primary",
	],
	{
		variants: {
			size: {
				sm: "[&_svg]:size-3.5",
				md: "[&_svg]:size-4",
				lg: "[&_svg]:size-5",
			},
		},
		defaultVariants: { size: "md" },
	},
);

/** Treść wyjaśnienia. Tak samo podaje się ją w `Stat` i w kolumnach `Table`. */
export type HintText = Pick<TooltipProps, "content" | "description">;

export interface HintProps extends HintText, VariantProps<typeof hintVariants> {
	/** Tekst, przy którym stoi pytajnik. Bez niego jest sam pytajnik. */
	children?: ReactNode;
	side?: TooltipProps["side"];
	/** Nazwa pytajnika dla czytnika ekranu. */
	"aria-label"?: string;
	className?: string;
}

/** Pytajnik z wyjaśnieniem po najechaniu albo po przejściu fokusem klawiatury. */
export function Hint({
	content,
	description,
	children,
	side,
	size,
	"aria-label": label = "More information",
	className,
}: HintProps) {
	return (
		<span className={cn("inline-flex items-center gap-1.5", className)}>
			{children}
			<Tooltip content={content} description={description} side={side}>
				<button
					type="button"
					aria-label={label}
					className={hintVariants({ size })}
				>
					<Icon name="question" />
				</button>
			</Tooltip>
		</span>
	);
}
