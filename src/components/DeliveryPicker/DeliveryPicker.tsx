import { useId, useState, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { formatPrice, type MoneyFormat } from "../../lib/money";
import { choiceBoxClass } from "../Choice";
import { withLoading } from "../Loading";

export interface DeliveryOption {
	value: string;
	label: string;
	/** Kiedy dotrze, np. „Tomorrow” albo „12–14 January”. */
	arrives?: ReactNode;
	/** 0 pokazuje „Free”. */
	price: number;
	/** Np. logo przewoźnika. */
	icon?: ReactNode;
	disabled?: boolean;
}

export interface DeliveryPickerProps extends MoneyFormat {
	options: DeliveryOption[];
	label?: string;
	/** Wybrana opcja (tryb kontrolowany). */
	value?: string;
	defaultValue?: string;
	onValueChange?: (value: string) => void;
	/** Nazwa pola w formularzu. */
	name?: string;
	required?: boolean;
	className?: string;
}

function DeliveryPickerView({
	options,
	label = "Delivery",
	value,
	defaultValue,
	onValueChange,
	name,
	required,
	currency,
	locale,
	className,
}: DeliveryPickerProps) {
	const id = useId();
	const [internal, setInternal] = useState(defaultValue);
	const current = value ?? internal;
	return (
		<fieldset
			role="radiogroup"
			aria-required={required || undefined}
			className={cn("w-full min-w-0 text-foreground", className)}
		>
			<legend className="mb-3 text-sm font-medium">{label}</legend>
			<div className="divide-y divide-border overflow-hidden rounded-panel border border-border">
				{options.map((option) => (
					<label
						key={option.value}
						className="flex cursor-pointer items-center gap-4 bg-field p-4 text-sm transition-colors has-checked:bg-secondary has-disabled:cursor-not-allowed has-disabled:opacity-50 not-has-disabled:hover:bg-secondary"
					>
						<span className="relative size-5 shrink-0">
							<input
								type="radio"
								name={name ?? id}
								value={option.value}
								checked={option.value === current}
								disabled={option.disabled}
								required={required}
								onChange={() => {
									if (value === undefined)
										setInternal(option.value);
									onValueChange?.(option.value);
								}}
								className={cn(
									choiceBoxClass,
									"block rounded-full not-checked:indeterminate:border-transparent not-checked:indeterminate:bg-foreground/20",
								)}
							/>
							<span
								aria-hidden="true"
								className="pointer-events-none absolute inset-0 m-auto size-2/5 rounded-full bg-primary-foreground opacity-0 peer-checked:opacity-100"
							/>
						</span>
						{option.icon && (
							<span className="shrink-0 text-muted-foreground [&_svg]:size-5">
								{option.icon}
							</span>
						)}
						<span className="min-w-0 flex-1">
							<span className="block font-medium">
								{option.label}
							</span>
							{option.arrives && (
								<span className="mt-0.5 block text-muted-foreground">
									{option.arrives}
								</span>
							)}
						</span>
						<span className="shrink-0 font-medium tabular-nums">
							{option.price === 0
								? "Free"
								: formatPrice(option.price, {
										currency,
										locale,
									})}
						</span>
					</label>
				))}
			</div>
		</fieldset>
	);
}

/** Wybór dostawy z terminem i ceną. To zwykłe pola radio, więc strzałki zmieniają wybór. */
export const DeliveryPicker = withLoading<DeliveryPickerProps>(
	"DeliveryPicker",
	DeliveryPickerView,
	{
		options: Array.from({ length: 3 }, (_, index) => ({
			value: `${index}`,
			label: "Delivery method",
			arrives: "Arrives in 2 days",
			price: 10,
		})),
	},
);
