import { useId, useState, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { withLoading } from "../Loading";
import { Tooltip } from "../Tooltip";

export interface VariantOption {
	value: string;
	label: string;
	/** Kolor `#rrggbb`. Opcja jest wtedy kółkiem z tym kolorem. */
	color?: string;
	/** Przed nazwą, np. flaga. Tylko w `pills`. */
	icon?: ReactNode;
	/** Podpowiedź po najechaniu. Tylko w `pills`. */
	tooltip?: { content: ReactNode; description?: ReactNode };
	/** Opis pod nazwą, tylko w `cards`. */
	description?: ReactNode;
	/** Po prawej, np. cena albo dopłata. Tylko w `cards`. */
	note?: ReactNode;
	/** Wyprzedane: przekreślone i nie do wybrania. */
	soldOut?: boolean;
}

export interface VariantPickerProps {
	/** Co się wybiera, np. „Size”. Obok widać wybraną opcję. */
	label: string;
	options: VariantOption[];
	/** Wybrana opcja (tryb kontrolowany). */
	value?: string;
	defaultValue?: string;
	onValueChange?: (value: string) => void;
	/** `cards` mieści opis i cenę, np. przy wersjach produktu. */
	variant?: "pills" | "cards";
	/** Link obok nazwy, np. do tabeli rozmiarów. */
	action?: ReactNode;
	/** Np. „Choose a size”, gdy ktoś doda do koszyka bez wyboru. */
	error?: ReactNode;
	/** Nazwa pola w formularzu. */
	name?: string;
	className?: string;
}

function VariantPickerView({
	label,
	options,
	value,
	defaultValue,
	onValueChange,
	variant = "pills",
	action,
	error,
	name,
	className,
}: VariantPickerProps) {
	const id = useId();
	const [internal, setInternal] = useState(defaultValue);
	const current = value ?? internal;
	const chosen = options.find((option) => option.value === current);
	const cards = variant === "cards";

	return (
		<fieldset
			role="radiogroup"
			aria-labelledby={`${id}-label`}
			aria-describedby={error ? `${id}-error` : undefined}
			aria-invalid={error ? true : undefined}
			className={cn("w-full min-w-0 text-foreground", className)}
		>
			<div className="mb-3 flex items-center justify-between gap-4 text-sm">
				<span>
					<span id={`${id}-label`} className="font-medium">
						{label}
					</span>
					{chosen && !cards && (
						<span className="ml-2 text-muted-foreground">
							{chosen.label}
						</span>
					)}
				</span>
				{action}
			</div>
			<div className={cards ? "grid gap-3" : "flex flex-wrap gap-2.5"}>
				{options.map((option) => {
					const pill = (
						<label
							key={option.value}
							title={option.color && option.label}
							style={
								option.color
									? { background: option.color }
									: undefined
							}
							className={cn(
								"relative cursor-pointer select-none text-sm font-medium outline-offset-2 transition-colors has-disabled:cursor-not-allowed has-focus-visible:outline-2 has-focus-visible:outline-primary",
								option.color && !cards
									? "size-9 rounded-full shadow-[inset_0_0_0_1px_var(--color-border-control)] has-checked:outline-2 has-checked:outline-foreground/60 has-focus-visible:outline-3"
									: [
											"text-muted-foreground not-has-disabled:not-has-checked:hover:text-foreground has-checked:text-foreground",
											cards
												? "flex items-start justify-between gap-4 rounded-panel bg-field p-4 has-checked:bg-foreground/13 not-has-disabled:not-has-checked:hover:bg-foreground/10"
												: "flex h-10 min-w-12 items-center justify-center gap-2 rounded-control bg-secondary px-4 has-checked:bg-foreground/22 not-has-disabled:not-has-checked:hover:bg-accent",
										],
								error &&
									!option.color &&
									"shadow-[inset_0_0_0_1px_var(--color-destructive-text)]",
								option.soldOut && [
									"overflow-hidden text-muted-foreground",
									option.color && "opacity-40",
								],
							)}
						>
							<input
								type="radio"
								name={name ?? id}
								value={option.value}
								checked={option.value === current}
								disabled={option.soldOut}
								aria-label={
									option.soldOut
										? `${option.label}, sold out`
										: option.label
								}
								onChange={() => {
									if (value === undefined)
										setInternal(option.value);
									onValueChange?.(option.value);
								}}
								className="absolute inset-0 cursor-[inherit] appearance-none outline-none"
							/>
							{cards ? (
								<>
									<span>
										{option.label}
										{option.description && (
											<span className="mt-1 block font-normal text-muted-foreground">
												{option.description}
											</span>
										)}
									</span>
									<span className="shrink-0 tabular-nums">
										{option.soldOut
											? "Sold out"
											: option.note}
									</span>
								</>
							) : (
								!option.color && (
									<>
										{option.icon}
										{option.label}
									</>
								)
							)}
							{option.soldOut && !cards && (
								<svg
									aria-hidden="true"
									preserveAspectRatio="none"
									viewBox="0 0 10 10"
									className="pointer-events-none absolute inset-0 size-full"
								>
									<path
										d="M0 10 10 0"
										stroke="currentColor"
										strokeOpacity="0.5"
										vectorEffect="non-scaling-stroke"
									/>
								</svg>
							)}
						</label>
					);
					return option.tooltip && !cards ? (
						<Tooltip key={option.value} {...option.tooltip}>
							{pill}
						</Tooltip>
					) : (
						pill
					);
				})}
			</div>
			{error && (
				<p
					id={`${id}-error`}
					className="mt-3 text-xs text-destructive-text"
				>
					{error}
				</p>
			)}
		</fieldset>
	);
}

/** Wybór wersji produktu. To zwykłe pola radio, więc strzałki zmieniają wybór. */
export const VariantPicker = withLoading<VariantPickerProps>(
	"VariantPicker",
	VariantPickerView,
	{
		options: Array.from({ length: 3 }, (_, index) => ({
			value: `${index}`,
			label: `Option ${index}`,
		})),
	},
);
