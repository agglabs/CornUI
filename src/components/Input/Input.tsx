import {
	forwardRef,
	useId,
	useImperativeHandle,
	useRef,
	type InputHTMLAttributes,
	type ReactNode,
} from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/cn";
import { ariaKeybind, useElementKeybind, useIsApple } from "../../lib/keybind";
import { Field, fieldMessageId, type FieldOwnProps } from "../Field";
import { Kbd } from "../Kbd";

export const inputVariants = cva(
	[
		"group/input flex w-full items-center gap-2.5 rounded-control border bg-field text-foreground transition-colors",
		"has-disabled:cursor-not-allowed has-disabled:opacity-50",
		"[&_svg]:size-4 [&_svg]:shrink-0",
	],
	{
		variants: {
			size: {
				sm: "h-8 px-3 text-sm",
				md: "h-10 px-4 text-sm",
				lg: "h-12 px-5 text-base",
			},
			invalid: {
				true: "border-destructive-text focus-within:ring-3 focus-within:ring-destructive-text/20",
				false: "border-border hover:border-border-control focus-within:border-foreground/60 focus-within:ring-3 focus-within:ring-foreground/10",
			},
		},
		defaultVariants: {
			size: "md",
			invalid: false,
		},
	},
);

export interface InputProps
	extends
		Omit<InputHTMLAttributes<HTMLInputElement>, "size">,
		FieldOwnProps,
		Pick<VariantProps<typeof inputVariants>, "size"> {
	/** Ikona przed tekstem. */
	leftIcon?: ReactNode;
	/** Element za tekstem, np. ikona albo jednostka. */
	rightSlot?: ReactNode;
	/** Skrót, który ustawia kursor w polu, np. `/`. Widać go, gdy w polu nie ma kursora. */
	keybind?: string;
}

/** Pole tekstowe z opcjonalną etykietą, podpowiedzią, błędem i ikoną. `className` trafia na cały kontener. */
export const Input = forwardRef<HTMLInputElement, InputProps>(
	(
		{
			label,
			hint,
			error,
			leftIcon,
			rightSlot,
			keybind,
			size,
			id,
			className,
			"aria-describedby": describedBy,
			...props
		},
		ref,
	) => {
		const autoId = useId();
		const inputId = id ?? autoId;
		const inputRef = useRef<HTMLInputElement>(null);
		useImperativeHandle(ref, () => inputRef.current!, []);
		useElementKeybind(keybind, inputRef, (input) => {
			input.focus();
			input.select();
		});
		const isApple = useIsApple();
		return (
			<Field
				id={inputId}
				label={label}
				hint={hint}
				error={error}
				className={className}
			>
				<div
					className={inputVariants({ size, invalid: Boolean(error) })}
				>
					{leftIcon && (
						<span
							aria-hidden="true"
							className="flex shrink-0 text-muted-foreground"
						>
							{leftIcon}
						</span>
					)}
					<input
						ref={inputRef}
						aria-keyshortcuts={
							keybind && ariaKeybind(keybind, isApple)
						}
						id={inputId}
						aria-invalid={error ? true : undefined}
						aria-describedby={
							cn(
								describedBy,
								fieldMessageId(inputId, { hint, error }),
							) || undefined
						}
						className="h-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed"
						{...props}
					/>
					{keybind && (
						<Kbd
							keybind={keybind}
							aria-hidden="true"
							className="-mr-1 text-muted-foreground group-focus-within/input:invisible pointer-coarse:hidden"
						/>
					)}
					{rightSlot && (
						<span className="flex shrink-0 items-center text-muted-foreground">
							{rightSlot}
						</span>
					)}
				</div>
			</Field>
		);
	},
);

Input.displayName = "Input";
