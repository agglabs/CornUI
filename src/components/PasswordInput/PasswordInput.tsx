import { forwardRef, useId, useState } from "react";
import { cn } from "../../lib/cn";
import { Input, type InputProps } from "../Input";
import { getPasswordStrength } from "./strength";

export interface PasswordInputLabels {
	show: string;
	hide: string;
	weak: string;
	fair: string;
	strong: string;
}

export interface PasswordInputProps extends Omit<
	InputProps,
	"type" | "rightSlot"
> {
	/** Pokazuje siłę hasła. Włącz przy ustawianiu nowego hasła, nie przy logowaniu. */
	showStrength?: boolean;
	/** Własne teksty, np. po polsku. */
	labels?: Partial<PasswordInputLabels>;
}

const defaultLabels: PasswordInputLabels = {
	show: "Show password",
	hide: "Hide password",
	weak: "Weak password",
	fair: "Fair password",
	strong: "Strong password",
};

/** Pole hasła z przyciskiem oka i opcjonalną oceną siły. */
export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
	(
		{
			showStrength = false,
			labels,
			value,
			defaultValue,
			onChange,
			size,
			disabled,
			className,
			autoComplete = showStrength ? "new-password" : "current-password",
			"aria-describedby": describedBy,
			...props
		},
		ref,
	) => {
		const strengthId = useId();
		const [visible, setVisible] = useState(false);
		const [internal, setInternal] = useState(String(defaultValue ?? ""));
		const text = { ...defaultLabels, ...labels };
		const strength = showStrength
			? getPasswordStrength(String(value ?? internal))
			: 0;

		return (
			<div className={cn("grid w-full grid-cols-1 gap-2", className)}>
				<Input
					ref={ref}
					{...props}
					type={visible ? "text" : "password"}
					size={size}
					disabled={disabled}
					value={value}
					defaultValue={defaultValue}
					autoComplete={autoComplete}
					autoCapitalize="none"
					spellCheck={false}
					aria-describedby={
						cn(describedBy, showStrength && strengthId) || undefined
					}
					onChange={(event) => {
						setInternal(event.target.value);
						onChange?.(event);
					}}
					rightSlot={
						<button
							type="button"
							disabled={disabled}
							aria-label={visible ? text.hide : text.show}
							onClick={() => setVisible(!visible)}
							className={cn(
								"flex cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary disabled:cursor-not-allowed",
								size === "sm"
									? "-mr-1.5 size-6"
									: "-mr-2 size-8",
							)}
						>
							<svg
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth={1.75}
								strokeLinecap="round"
								strokeLinejoin="round"
								aria-hidden="true"
							>
								<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
								<circle cx="12" cy="12" r="3" />
								{visible && <path d="M4 4l16 16" />}
							</svg>
						</button>
					}
				/>
				{showStrength && (
					<div className="flex h-4 items-center gap-3">
						<div aria-hidden="true" className="flex flex-1 gap-1">
							{[1, 2, 3].map((step) => (
								<span
									key={step}
									className={cn(
										"h-1 flex-1 rounded-full transition-colors duration-300",
										step > strength
											? "bg-secondary"
											: strength === 1
												? "bg-destructive"
												: strength === 2
													? "bg-muted-foreground"
													: "bg-primary",
									)}
								/>
							))}
						</div>
						<span
							id={strengthId}
							role="status"
							className={cn(
								"text-xs",
								strength === 1
									? "text-destructive-text"
									: strength === 3
										? "text-foreground"
										: "text-muted-foreground",
							)}
						>
							{["", text.weak, text.fair, text.strong][strength]}
						</span>
					</div>
				)}
			</div>
		);
	},
);

PasswordInput.displayName = "PasswordInput";
