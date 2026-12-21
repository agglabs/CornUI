import { useId, useState, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import {
	Choice,
	choiceBoxClass,
	choiceSizes,
	type ChoiceSize,
} from "../Choice";

export interface RadioOption {
	value: string;
	label: ReactNode;
	/** Dodatkowy opis pod etykietą. */
	description?: ReactNode;
	disabled?: boolean;
}

export interface RadioGroupProps {
	options: RadioOption[];
	/** Pytanie nad opcjami. Bez niego podaj `aria-label`. */
	label?: ReactNode;
	/** Podpowiedź pod opcjami. Gdy jest `error`, pokazuje się błąd. */
	hint?: ReactNode;
	error?: ReactNode;
	/** Wybrana wartość (tryb kontrolowany). */
	value?: string;
	/** Wartość na start (tryb niekontrolowany). */
	defaultValue?: string;
	onValueChange?: (value: string) => void;
	/** Nazwa pola w formularzu. */
	name?: string;
	/** `card`: każda opcja w ramce, dobre przy opisach, np. wybór planu. */
	variant?: "plain" | "card";
	orientation?: "vertical" | "horizontal";
	size?: ChoiceSize;
	disabled?: boolean;
	required?: boolean;
	className?: string;
	"aria-label"?: string;
}

/**
 * Wybór jednej z kilku widocznych opcji. To natywne radio, więc strzałki zmieniają wybór,
 * a Tab wchodzi do grupy raz. Przy długiej liście użyj Selecta.
 */
export function RadioGroup({
	options,
	label,
	hint,
	error,
	value,
	defaultValue,
	onValueChange,
	name,
	variant = "plain",
	orientation = "vertical",
	size = "md",
	disabled,
	required,
	className,
	"aria-label": ariaLabel,
}: RadioGroupProps) {
	const id = useId();
	const [internalValue, setInternalValue] = useState(defaultValue);
	const current = value !== undefined ? value : internalValue;
	const horizontal = orientation === "horizontal";
	const message = error || hint;

	return (
		<fieldset
			role="radiogroup"
			aria-label={ariaLabel}
			aria-describedby={message ? `${id}-message` : undefined}
			aria-invalid={error ? true : undefined}
			aria-required={required || undefined}
			disabled={disabled}
			className={cn("w-full min-w-0", className)}
		>
			{label && (
				<legend className="mb-3 p-0 text-sm font-medium text-foreground">
					{label}
				</legend>
			)}
			<div
				className={cn(
					"grid gap-3",
					horizontal &&
						(variant === "card"
							? "sm:auto-cols-fr sm:grid-flow-col"
							: "flex flex-wrap gap-x-6"),
				)}
			>
				{options.map((option, index) => {
					const optionId = `${id}-${index}`;
					return (
						<Choice
							key={option.value}
							id={optionId}
							size={size}
							label={option.label}
							description={option.description}
							className={cn(
								variant === "card" && [
									"flex w-full rounded-[calc(var(--spacing)*5)] border border-border bg-field p-4 transition-colors",
									"not-has-disabled:hover:border-border-control has-checked:border-foreground/60 has-checked:bg-secondary",
								],
							)}
						>
							<span
								className={cn(
									"relative shrink-0",
									choiceSizes[size],
								)}
							>
								<input
									type="radio"
									id={optionId}
									name={name ?? id}
									value={option.value}
									checked={option.value === current}
									onChange={() => {
										if (value === undefined)
											setInternalValue(option.value);
										onValueChange?.(option.value);
									}}
									disabled={option.disabled}
									required={required}
									aria-labelledby={`${optionId}-label`}
									aria-describedby={
										option.description
											? `${optionId}-description`
											: undefined
									}
									aria-invalid={error ? true : undefined}
									className={cn(
										choiceBoxClass,
										// Radio bez wyboru w grupie też pasuje do :indeterminate.
										"block rounded-full not-checked:indeterminate:border-foreground/40 not-checked:indeterminate:bg-field",
										error &&
											"not-checked:indeterminate:border-destructive-text",
									)}
								/>
								<span
									aria-hidden="true"
									className="pointer-events-none absolute inset-0 m-auto size-2/5 rounded-full bg-primary-foreground opacity-0 peer-checked:opacity-100"
								/>
							</span>
						</Choice>
					);
				})}
			</div>
			{message && (
				<p
					id={`${id}-message`}
					className={cn(
						"mt-3 text-xs",
						error
							? "text-destructive-text"
							: "text-muted-foreground",
					)}
				>
					{message}
				</p>
			)}
		</fieldset>
	);
}
