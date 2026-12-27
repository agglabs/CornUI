import { forwardRef, useId, useState } from "react";
import { cn } from "../../lib/cn";
import { BLACK, parseHex, toHex } from "../../lib/color";
import { Field, fieldMessageId, type FieldOwnProps } from "../Field";
import { inputVariants } from "../Input";
import { Popover } from "../Popover";
import { checkerboard, ColorPanel } from "./ColorPanel";

export interface ColorPickerProps extends FieldOwnProps {
	/** Kolor `#rrggbb`, a z `alpha` także `#rrggbbaa` (tryb kontrolowany). */
	value?: string;
	defaultValue?: string;
	onValueChange?: (value: string) => void;
	/** Dodaje pasek przezroczystości. */
	alpha?: boolean;
	/** Gotowe kolory pod paskami, np. z marki. */
	swatches?: string[];
	/** Pokazuje cały wybór od razu na stronie, a nie w okienku. */
	inline?: boolean;
	size?: "sm" | "md" | "lg";
	disabled?: boolean;
	/** Nazwa pola w formularzu. */
	name?: string;
	id?: string;
	"aria-label"?: string;
	className?: string;
}

const chipSizes = { sm: "size-5", md: "size-6", lg: "size-8" };

/**
 * Wybór dowolnego koloru: myszką w okienku, pipetą z ekranu albo wpisanym kodem HEX.
 * Pole przyjmuje też krótki zapis `#fff` i kod bez `#`.
 */
export const ColorPicker = forwardRef<HTMLInputElement, ColorPickerProps>(
	(
		{
			label,
			hint,
			error,
			value,
			defaultValue = "#ffffff",
			onValueChange,
			alpha = false,
			swatches,
			inline = false,
			size = "md",
			disabled = false,
			name,
			id,
			"aria-label": ariaLabel,
			className,
		},
		ref,
	) => {
		const autoId = useId();
		const inputId = id ?? autoId;
		const [internal, setInternal] = useState(defaultValue);
		/** Tekst w trakcie pisania. Poza nim pole pokazuje kolor. */
		const [draft, setDraft] = useState<string | null>(null);

		const normalize = (text: string) => {
			const color = parseHex(text);
			return color && toHex(alpha ? color : { ...color, a: 1 });
		};
		const current = normalize(value ?? internal) ?? toHex(BLACK);

		const commit = (next: string) => {
			if (next === current) return;
			if (value === undefined) setInternal(next);
			onValueChange?.(next);
		};

		const finish = () => {
			// Tekst, który nie jest kolorem, wraca do ostatniego dobrego.
			const color = draft === null ? null : normalize(draft);
			if (color) commit(color);
			setDraft(null);
		};

		const panel = (
			<ColorPanel
				value={current}
				onChange={(next) => {
					setDraft(null);
					commit(next);
				}}
				alpha={alpha}
				swatches={swatches}
			/>
		);

		const chip = (
			<span className={cn("block size-full rounded-full", checkerboard)}>
				<span
					className="block size-full rounded-full shadow-[inset_0_0_0_1px_var(--color-border-control)]"
					style={{ background: current }}
				/>
			</span>
		);

		const field = (
			<div
				className={cn(
					inputVariants({ size, invalid: Boolean(error) }),
					size === "lg" ? "pl-2" : "pl-1.5",
				)}
			>
				{inline ? (
					<span className={cn("shrink-0", chipSizes[size])}>
						{chip}
					</span>
				) : (
					<Popover
						aria-label="Choose a color"
						className="w-64"
						trigger={
							<button
								type="button"
								disabled={disabled}
								aria-label={`Choose a color, now ${current}`}
								className={cn(
									"shrink-0 cursor-pointer rounded-full outline-offset-2 focus-visible:outline-2 focus-visible:outline-primary disabled:cursor-not-allowed",
									chipSizes[size],
								)}
							>
								{chip}
							</button>
						}
					>
						{panel}
					</Popover>
				)}
				<input
					ref={ref}
					id={inputId}
					type="text"
					autoComplete="off"
					autoCapitalize="off"
					spellCheck={false}
					aria-label={ariaLabel}
					aria-invalid={error ? true : undefined}
					aria-describedby={fieldMessageId(inputId, { hint, error })}
					disabled={disabled}
					value={draft ?? current.toUpperCase()}
					onChange={(event) => {
						const text = event.target.value;
						setDraft(text);
						// Krótki zapis czeka na koniec, bo może być początkiem dłuższego.
						if (text.replace(/^\s*#/, "").trim().length >= 6) {
							const color = normalize(text);
							if (color) commit(color);
						}
					}}
					onFocus={(event) => event.target.select()}
					onBlur={finish}
					onKeyDown={(event) => {
						if (event.key === "Enter") finish();
					}}
					className="h-full min-w-0 flex-1 bg-transparent font-mono outline-none disabled:cursor-not-allowed"
				/>
			</div>
		);

		return (
			<Field
				id={inputId}
				label={label}
				hint={hint}
				error={error}
				className={cn(
					inline ? "w-64" : "w-44",
					"max-w-full",
					className,
				)}
			>
				{inline ? (
					<div
						inert={disabled}
						className="grid gap-4 rounded-panel border border-border bg-surface p-4"
					>
						{panel}
						{field}
					</div>
				) : (
					field
				)}
				{name && (
					<input
						type="hidden"
						name={name}
						value={current}
						disabled={disabled}
					/>
				)}
			</Field>
		);
	},
);

ColorPicker.displayName = "ColorPicker";
