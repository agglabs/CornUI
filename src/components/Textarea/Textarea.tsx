import { forwardRef, useId, type TextareaHTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/cn";
import { Field, fieldMessageId, type FieldOwnProps } from "../Field";

export const textareaVariants = cva(
	[
		// Promień jak połowa wysokości Inputa md, więc rogi pól wyglądają tak samo.
		"block w-full rounded-[calc(var(--spacing)*5)] border bg-field text-foreground outline-none transition-colors",
		"placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
	],
	{
		variants: {
			size: {
				sm: "min-h-20 px-3 py-2 text-sm",
				md: "min-h-28 px-4 py-2.5 text-sm",
				lg: "min-h-36 px-5 py-3 text-base",
			},
			invalid: {
				true: "border-destructive-text focus:ring-3 focus:ring-destructive-text/20",
				false: "border-border hover:border-border-control focus:border-foreground/60 focus:ring-3 focus:ring-foreground/10",
			},
			autoGrow: {
				true: "field-sizing-content resize-none",
				false: "resize-y",
			},
		},
		defaultVariants: { size: "md", invalid: false, autoGrow: false },
	},
);

export interface TextareaProps
	extends
		TextareaHTMLAttributes<HTMLTextAreaElement>,
		FieldOwnProps,
		Pick<VariantProps<typeof textareaVariants>, "size"> {
	/** Pole rośnie razem z tekstem. Gdzie przeglądarka tego nie wspiera, tekst się przewija. */
	autoGrow?: boolean;
}

/** Pole na dłuższy tekst. `className` trafia na cały kontener, jak w Inpucie. */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
	(
		{
			label,
			hint,
			error,
			size,
			autoGrow = false,
			id,
			className,
			"aria-describedby": describedBy,
			...props
		},
		ref,
	) => {
		const autoId = useId();
		const inputId = id ?? autoId;
		return (
			<Field
				id={inputId}
				label={label}
				hint={hint}
				error={error}
				className={className}
			>
				<textarea
					ref={ref}
					id={inputId}
					aria-invalid={error ? true : undefined}
					aria-describedby={
						cn(
							describedBy,
							fieldMessageId(inputId, { hint, error }),
						) || undefined
					}
					className={textareaVariants({
						size,
						autoGrow,
						invalid: Boolean(error),
					})}
					{...props}
				/>
			</Field>
		);
	},
);

Textarea.displayName = "Textarea";
