import {
	forwardRef,
	Fragment,
	useId,
	useState,
	type InputHTMLAttributes,
} from "react";
import { cn } from "../../lib/cn";
import { Field, fieldMessageId, type FieldOwnProps } from "../Field";

export interface CodeInputProps
	extends
		Omit<
			InputHTMLAttributes<HTMLInputElement>,
			"size" | "value" | "defaultValue" | "maxLength" | "type"
		>,
		FieldOwnProps {
	/** Liczba znaków, np. 6 dla kodu z aplikacji albo 8 dla kodu odzyskiwania. */
	length?: number;
	/** `alphanumeric` przyjmuje też litery A–Z i zamienia je na wielkie. */
	characters?: "digits" | "alphanumeric";
	value?: string;
	defaultValue?: string;
	onValueChange?: (code: string) => void;
	/** Wywoływane po wpisaniu ostatniego znaku, np. żeby od razu sprawdzić kod. */
	onComplete?: (code: string) => void;
	size?: "sm" | "md" | "lg";
}

const sizes = {
	sm: "h-10 max-w-9 text-base",
	md: "h-12 max-w-11 text-lg",
	lg: "h-14 max-w-13 text-2xl",
} as const;

/**
 * Pole na kod z cyfr albo cyfr i liter. Okienka są tylko rysunkiem, a pod spodem jest jeden zwykły input,
 * dzięki czemu działa wklejanie i podpowiedź kodu z SMS-a. Dla kodu odzyskiwania
 * ustaw `autoComplete="off"`.
 */
export const CodeInput = forwardRef<HTMLInputElement, CodeInputProps>(
	(
		{
			length = 6,
			characters = "digits",
			value,
			defaultValue = "",
			onValueChange,
			onComplete,
			size = "md",
			label,
			hint,
			error,
			id,
			disabled,
			className,
			onChange,
			onFocus,
			onBlur,
			onSelect,
			"aria-describedby": describedBy,
			...props
		},
		ref,
	) => {
		const autoId = useId();
		const inputId = id ?? autoId;
		const letters = characters === "alphanumeric";
		const clean = (text: string) =>
			(letters
				? text.replace(/[^a-z\d]/gi, "").toUpperCase()
				: text.replace(/\D/g, "")
			).slice(0, length);
		const [internal, setInternal] = useState(() => clean(defaultValue));
		const [focused, setFocused] = useState(false);
		const [allSelected, setAllSelected] = useState(false);
		const code = clean(value ?? internal);
		const activeIndex = Math.min(code.length, length - 1);
		/** Kreska w połowie ułatwia przepisywanie: 3 + 3 albo 4 + 4. */
		const middle = length >= 6 && length % 2 === 0 ? length / 2 : -1;

		return (
			<Field
				id={inputId}
				label={label}
				hint={hint}
				error={error}
				className={className}
			>
				<div
					className={cn(
						"relative flex w-full items-center gap-1.5 text-foreground",
						disabled && "opacity-50",
					)}
				>
					{Array.from({ length }, (_, index) => {
						const active =
							focused && (allSelected || index === activeIndex);
						return (
							<Fragment key={index}>
								{index === middle && (
									<span
										aria-hidden="true"
										className="h-px w-2 shrink-0 bg-border-control"
									/>
								)}
								<span
									aria-hidden="true"
									className={cn(
										"flex min-w-0 flex-1 items-center justify-center rounded-control border bg-field font-medium tabular-nums transition-colors",
										sizes[size],
										error
											? "border-destructive-text"
											: active
												? "border-foreground/60"
												: "border-transparent",
										active &&
											(error
												? "ring-3 ring-destructive-text/20"
												: "ring-3 ring-foreground/10"),
									)}
								>
									{code[index] ??
										(active && (
											<span className="h-[40%] w-px animate-pulse bg-foreground motion-reduce:animate-none" />
										))}
								</span>
							</Fragment>
						);
					})}
					<input
						ref={ref}
						id={inputId}
						type="text"
						inputMode={letters ? "text" : "numeric"}
						autoCapitalize={letters ? "characters" : undefined}
						autoCorrect="off"
						spellCheck={false}
						autoComplete="one-time-code"
						{...props}
						value={code}
						disabled={disabled}
						aria-invalid={error ? true : undefined}
						aria-describedby={
							cn(
								describedBy,
								fieldMessageId(inputId, { hint, error }),
							) || undefined
						}
						onChange={(event) => {
							// Bez maxLength, bo obciąłby wklejone „123 456” przed usunięciem spacji.
							const next = clean(event.target.value);
							onChange?.(event);
							if (value === undefined) setInternal(next);
							if (next === code) return;
							onValueChange?.(next);
							if (next.length === length) onComplete?.(next);
						}}
						onFocus={(event) => {
							setFocused(true);
							onFocus?.(event);
						}}
						onBlur={(event) => {
							setFocused(false);
							setAllSelected(false);
							onBlur?.(event);
						}}
						onSelect={(event) => {
							// Kursor stoi zawsze na końcu, tam gdzie pokazuje go aktywne okienko.
							const input = event.currentTarget;
							const end = input.value.length;
							const all =
								end > 0 &&
								input.selectionStart === 0 &&
								input.selectionEnd === end;
							setAllSelected(all);
							if (!all && input.selectionStart !== end)
								input.setSelectionRange(end, end);
							onSelect?.(event);
						}}
						className="absolute inset-0 size-full cursor-text text-base opacity-0 disabled:cursor-not-allowed"
					/>
				</div>
			</Field>
		);
	},
);

CodeInput.displayName = "CodeInput";
