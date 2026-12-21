import { type ReactNode } from "react";
import { cn } from "../../lib/cn";

export type ChoiceSize = "sm" | "md" | "lg";

/** Bok kwadratu (Checkbox) albo koła (Radio). */
export const choiceSizes: Record<ChoiceSize, string> = {
	sm: "size-4",
	md: "size-5",
	lg: "size-6",
};

/** Wspólny wygląd natywnego inputa w Checkboxie i Radio. */
export const choiceBoxClass = [
	"peer m-0 size-full cursor-pointer appearance-none border border-foreground/40 bg-field transition-colors",
	"hover:border-foreground/70 checked:border-primary checked:bg-primary indeterminate:border-primary indeterminate:bg-primary",
	"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
	"aria-invalid:border-destructive-text disabled:cursor-not-allowed",
];

const textSizes: Record<ChoiceSize, string> = {
	sm: "text-sm leading-4",
	md: "text-sm leading-5",
	lg: "text-base leading-6",
};

/**
 * Wewnętrzny układ kontrolki wyboru z tekstem obok (Checkbox, Radio, Switch).
 * Całość jest etykietą, więc kliknięcie w tekst też przełącza.
 */
export function Choice({
	id,
	size,
	label,
	description,
	error,
	className,
	reverse = false,
	children,
}: {
	id: string;
	size: ChoiceSize;
	label?: ReactNode;
	description?: ReactNode;
	error?: ReactNode;
	className?: string;
	/** Tekst po lewej, kontrolka przy prawej krawędzi. */
	reverse?: boolean;
	children: ReactNode;
}) {
	return (
		<label
			className={cn(
				"inline-flex w-fit cursor-pointer items-start gap-3 has-disabled:cursor-not-allowed has-disabled:opacity-50",
				reverse && "flex w-full flex-row-reverse justify-between",
				className,
			)}
		>
			{children}
			{(label || description || error) && (
				<span className="grid min-w-0 gap-1">
					{label && (
						<span
							id={`${id}-label`}
							className={cn(
								"font-medium text-foreground",
								textSizes[size],
							)}
						>
							{label}
						</span>
					)}
					{description && (
						<span
							id={`${id}-description`}
							className="text-sm text-muted-foreground"
						>
							{description}
						</span>
					)}
					{error && (
						<span
							id={`${id}-error`}
							className="text-xs text-destructive-text"
						>
							{error}
						</span>
					)}
				</span>
			)}
		</label>
	);
}
