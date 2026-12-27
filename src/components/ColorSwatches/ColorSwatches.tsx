import { useId, useState, type CSSProperties } from "react";
import { cn } from "../../lib/cn";
import { BLACK, parseHex, readableOn, toHex } from "../../lib/color";
import { ColorPanel } from "../ColorPicker/ColorPanel";
import { fieldMessageId, type FieldOwnProps } from "../Field";
import { Icon } from "../Icon";
import { Popover } from "../Popover";

export interface ColorOption {
	/** Kolor `#rrggbb`. */
	value: string;
	/** Nazwa po najechaniu i dla czytnika ekranu. Bez niej jest sam kod. */
	name?: string;
}

export interface ColorSwatchesProps extends FieldOwnProps {
	colors: (string | ColorOption)[];
	/** Wybrany kolor (tryb kontrolowany). Pusty tekst to brak wyboru. */
	value?: string;
	defaultValue?: string;
	onValueChange?: (value: string) => void;
	/** Kółka obok siebie albo paleta kafelków. */
	variant?: "dots" | "grid";
	/** Ile kafelków w rzędzie palety. */
	columns?: number;
	/** Na końcu kółek dodaje wybór własnego koloru. */
	custom?: boolean;
	size?: "sm" | "md" | "lg";
	disabled?: boolean;
	/** Nazwa pola w formularzu. */
	name?: string;
	"aria-label"?: string;
	className?: string;
}

const dotSizes = {
	sm: "size-6 [&_svg]:size-3.5",
	md: "size-8 [&_svg]:size-4",
	lg: "size-10 [&_svg]:size-5",
};
const cellSizes = {
	sm: "h-7 [&_svg]:size-3.5",
	md: "h-9 [&_svg]:size-4",
	lg: "h-12 [&_svg]:size-5",
};

const normalize = (color: string) => toHex(parseHex(color) ?? BLACK);

/**
 * Wybór jednego z gotowych kolorów. To zwykłe pola radio, więc strzałki zmieniają wybór.
 */
export function ColorSwatches({
	label,
	hint,
	error,
	colors,
	value,
	defaultValue = "",
	onValueChange,
	variant = "dots",
	columns = 10,
	custom = false,
	size = "md",
	disabled = false,
	name,
	"aria-label": ariaLabel,
	className,
}: ColorSwatchesProps) {
	const id = useId();
	const [internal, setInternal] = useState(defaultValue);
	const selected = value ?? internal;
	const current = selected && normalize(selected);
	const options = colors.map((color) => {
		const option = typeof color === "string" ? { value: color } : color;
		const hex = normalize(option.value);
		return { hex, name: option.name ?? hex.toUpperCase() };
	});
	const isCustom =
		Boolean(current) && !options.some(({ hex }) => hex === current);

	const select = (next: string) => {
		if (value === undefined) setInternal(next);
		if (next !== current) onValueChange?.(next);
	};

	const grid = variant === "grid";
	const styleOf = (hex: string) =>
		({ "--swatch": hex, "--ink": readableOn(hex) }) as CSSProperties;
	const dotClass = cn(
		"relative flex cursor-pointer items-center justify-center rounded-full bg-(--swatch) text-(--ink) shadow-[inset_0_0_0_1px_var(--color-border-control)] outline-offset-2 transition-transform hover:scale-110",
		dotSizes[size],
	);

	return (
		<fieldset
			disabled={disabled}
			aria-label={ariaLabel}
			aria-describedby={fieldMessageId(id, { hint, error })}
			className={cn("min-w-0 disabled:opacity-50", className)}
		>
			{label && (
				<legend className="mb-3 text-sm font-medium">{label}</legend>
			)}
			<div
				className={
					grid
						? "grid overflow-hidden rounded-2xl"
						: "flex flex-wrap gap-3"
				}
				style={
					grid
						? {
								gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
							}
						: undefined
				}
			>
				{options.map((option, index) => (
					<label
						// Paleta może mieć ten sam kolor dwa razy.
						key={`${option.hex}-${index}`}
						title={option.name}
						style={styleOf(option.hex)}
						className={cn(
							grid
								? [
										"relative flex cursor-pointer items-center justify-center bg-(--swatch) text-(--ink) -outline-offset-3 hover:z-1 hover:outline-2 hover:outline-(--ink)/50 has-focus-visible:z-1 has-focus-visible:outline-3 has-focus-visible:outline-(--ink)",
										cellSizes[size],
									]
								: [
										dotClass,
										"has-checked:outline-2 has-checked:outline-foreground/60 has-focus-visible:outline-3 has-focus-visible:outline-primary",
									],
							"has-disabled:pointer-events-none",
						)}
					>
						<input
							type="radio"
							name={name ?? id}
							value={option.hex}
							checked={option.hex === current}
							onChange={() => select(option.hex)}
							aria-label={option.name}
							className="absolute inset-0 cursor-pointer appearance-none outline-none"
						/>
						{option.hex === current && (
							<Icon
								name="check"
								strokeWidth={2.5}
								className="pointer-events-none"
							/>
						)}
					</label>
				))}
				{custom && !grid && (
					<Popover
						aria-label="Choose your own color"
						className="w-64"
						trigger={
							<button
								type="button"
								aria-label={
									isCustom
										? `Your own color, ${current}`
										: "Your own color"
								}
								style={isCustom ? styleOf(current) : undefined}
								className={cn(
									dotClass,
									"focus-visible:outline-3 focus-visible:outline-primary",
									isCustom
										? "outline-2 outline-foreground/60"
										: "border border-dashed border-border-control bg-transparent text-muted-foreground shadow-none hover:text-foreground",
								)}
							>
								<Icon
									name={isCustom ? "check" : "plus"}
									strokeWidth={isCustom ? 2.5 : undefined}
								/>
							</button>
						}
					>
						<ColorPanel
							value={current || "#808080"}
							onChange={select}
						/>
					</Popover>
				)}
			</div>
			{/* Własny kolor nie ma swojego pola radio. */}
			{name && isCustom && (
				<input type="hidden" name={name} value={current} />
			)}
			{(error || hint) && (
				<p
					id={fieldMessageId(id, { hint, error })}
					className={cn(
						"mt-3 text-xs",
						error
							? "text-destructive-text"
							: "text-muted-foreground",
					)}
				>
					{error || hint}
				</p>
			)}
		</fieldset>
	);
}
