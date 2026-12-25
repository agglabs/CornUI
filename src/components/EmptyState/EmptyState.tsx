import { type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Sketch, type SketchName } from "../Sketch";

export interface EmptyStateProps {
	/** Rysunek nad tytułem, np. `sketch="folder"`. */
	sketch?: SketchName;
	/** Mała ikona w kółku, gdy na rysunek nie ma miejsca. */
	icon?: ReactNode;
	/** Co jest puste, np. „No orders yet”. */
	title: string;
	/** Co zrobić dalej, w jednym zdaniu. */
	description?: ReactNode;
	/** Zwykle jeden główny przycisk. */
	actions?: ReactNode;
	/** `outline` rysuje przerywaną ramkę, `plain` pasuje do wnętrza karty albo tabeli. */
	variant?: "plain" | "outline";
	size?: "sm" | "md" | "lg";
	/** Poziom nagłówka, zależnie od miejsca na stronie. Domyślnie 3. */
	headingLevel?: 2 | 3 | 4 | 5 | 6;
	className?: string;
}

const sizes = {
	sm: {
		root: "px-4 py-8",
		sketch: "mb-4 h-20",
		icon: "size-10 [&_svg]:size-4",
		title: "text-sm",
		text: "text-xs",
	},
	md: {
		root: "px-6 py-12",
		sketch: "mb-6 h-32",
		icon: "size-12 [&_svg]:size-5",
		title: "text-lg",
		text: "text-sm",
	},
	lg: {
		root: "px-6 py-20",
		sketch: "mb-8 h-44",
		icon: "size-16 [&_svg]:size-7",
		title: "text-2xl",
		text: "text-base",
	},
} as const;

/** Widok, gdy nie ma jeszcze danych albo nic nie znaleziono. */
export function EmptyState({
	sketch,
	icon,
	title,
	description,
	actions,
	variant = "plain",
	size = "md",
	headingLevel = 3,
	className,
}: EmptyStateProps) {
	const Heading = `h${headingLevel}` as const;
	return (
		<div
			className={cn(
				"flex w-full flex-col items-center justify-center text-center text-foreground",
				variant === "outline" &&
					"rounded-panel border border-dashed border-border-control",
				sizes[size].root,
				className,
			)}
		>
			{sketch && (
				<Sketch
					name={sketch}
					className={cn("shrink-0", sizes[size].sketch)}
				/>
			)}
			{icon && !sketch && (
				<span
					className={cn(
						"mb-4 flex items-center justify-center rounded-full border border-border bg-secondary text-secondary-foreground",
						sizes[size].icon,
					)}
				>
					{icon}
				</span>
			)}
			<Heading
				className={cn("font-medium tracking-tight", sizes[size].title)}
			>
				{title}
			</Heading>
			{description && (
				<p
					className={cn(
						"mt-1.5 max-w-sm leading-relaxed text-muted-foreground",
						sizes[size].text,
					)}
				>
					{description}
				</p>
			)}
			{actions && (
				<div className="mt-5 flex flex-wrap items-center justify-center gap-2">
					{actions}
				</div>
			)}
		</div>
	);
}
