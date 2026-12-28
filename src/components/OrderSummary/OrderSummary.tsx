import { useState, type FormEvent, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { formatPrice, roundMoney, type MoneyFormat } from "../../lib/money";
import { getSubtotal } from "../../lib/useCart";
import { Button } from "../Button";
import { CartList, type CartItem } from "../CartList";
import { Input } from "../Input";
import { withLoading } from "../Loading";

export interface OrderSummaryProps extends MoneyFormat {
	items: CartItem[];
	/** Pokazuje produkty nad sumą. */
	showItems?: boolean;
	/** Koszt dostawy, 0 to „Free”. Bez niego jest „At checkout”. */
	delivery?: number;
	/** Użyty kod i kwota rabatu. */
	discount?: { code: string; amount: number };
	/** VAT zawarty w cenach, np. 0.23. */
	taxRate?: number;
	/** Sprawdza kod. Zwróć tekst błędu, gdy kod nie działa. */
	onApplyCode?: (
		code: string,
	) => string | void | undefined | Promise<string | void | undefined>;
	onRemoveCode?: () => void;
	/** Pod sumą, zwykle przycisk płatności. */
	children?: ReactNode;
	title?: string;
	/** Poziom nagłówka. */
	headingLevel?: 2 | 3 | 4;
	className?: string;
}

function OrderSummaryView({
	items,
	showItems = false,
	delivery,
	discount,
	taxRate,
	onApplyCode,
	onRemoveCode,
	currency,
	locale,
	children,
	title = "Order summary",
	headingLevel = 2,
	className,
}: OrderSummaryProps) {
	const Heading = `h${headingLevel}` as const;
	const [code, setCode] = useState("");
	const [error, setError] = useState<string>();
	const [checking, setChecking] = useState(false);

	const money = (amount: number) => formatPrice(amount, { currency, locale });
	const subtotal = getSubtotal(items);
	// Rabat nie może zejść poniżej zera.
	const off = Math.min(discount?.amount ?? 0, subtotal);
	const total = roundMoney(subtotal - off + (delivery ?? 0));

	const apply = async (event: FormEvent) => {
		event.preventDefault();
		// Pole może stać w większym formularzu zamówienia.
		event.stopPropagation();
		if (!code.trim() || checking) return;
		setChecking(true);
		try {
			const problem = await onApplyCode?.(code.trim());
			setError(problem || undefined);
			if (!problem) setCode("");
		} catch {
			setError("Could not check the code. Try again.");
		} finally {
			setChecking(false);
		}
	};

	const rows: [string, ReactNode][] = [
		["Subtotal", money(subtotal)],
		[
			"Delivery",
			delivery === undefined
				? "At checkout"
				: delivery === 0
					? "Free"
					: money(delivery),
		],
	];

	return (
		<section
			aria-label={title}
			className={cn(
				"w-full rounded-panel border border-border bg-surface p-6 text-foreground",
				className,
			)}
		>
			<Heading className="text-lg font-medium tracking-tight">
				{title}
			</Heading>
			{showItems && (
				<CartList
					items={items}
					size="sm"
					currency={currency}
					locale={locale}
					className="mt-6 border-b border-border pb-6"
				/>
			)}
			{onApplyCode && !discount && (
				<form onSubmit={apply} className="mt-6 flex items-start gap-2">
					<Input
						aria-label="Discount code"
						placeholder="Discount code"
						autoComplete="off"
						autoCapitalize="characters"
						spellCheck={false}
						value={code}
						error={error}
						onChange={(event) => {
							setCode(event.target.value);
							setError(undefined);
						}}
						className="min-w-0 flex-1"
					/>
					<Button
						type="submit"
						variant="outline"
						loading={checking}
						disabled={!code.trim()}
					>
						Apply
					</Button>
				</form>
			)}
			<dl className="mt-6 space-y-3 text-sm tabular-nums">
				{rows.map(([label, value]) => (
					<div key={label} className="flex justify-between gap-4">
						<dt className="text-muted-foreground">{label}</dt>
						<dd>{value}</dd>
					</div>
				))}
				{discount && (
					<div className="flex justify-between gap-4">
						<dt className="min-w-0 text-muted-foreground">
							<span className="wrap-break-word">
								Discount {discount.code}
							</span>
							{onRemoveCode && (
								<button
									type="button"
									aria-label={`Remove code ${discount.code}`}
									onClick={onRemoveCode}
									className="ml-2 cursor-pointer rounded-sm underline underline-offset-2 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
								>
									Remove
								</button>
							)}
						</dt>
						<dd>−{money(off)}</dd>
					</div>
				)}
				<div className="flex items-baseline justify-between gap-4 border-t border-border pt-4 text-base font-medium">
					<dt>Total</dt>
					<dd aria-live="polite">{money(total)}</dd>
				</div>
			</dl>
			{taxRate !== undefined && (
				<p className="mt-1 text-right text-xs tabular-nums text-muted-foreground">
					Includes {money(total - total / (1 + taxRate))} VAT
				</p>
			)}
			{children && <div className="mt-6">{children}</div>}
		</section>
	);
}

/** Podsumowanie zamówienia. Kwoty są do pokazania: do zapłaty liczy je serwer. */
export const OrderSummary = withLoading<OrderSummaryProps>(
	"OrderSummary",
	OrderSummaryView,
	{
		items: Array.from({ length: 2 }, (_, index) => ({
			id: `${index}`,
			name: "Product name",
			price: 100,
			quantity: 1,
		})),
	},
);
