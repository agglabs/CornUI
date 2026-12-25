export interface MoneyFormat {
	/** Kod waluty, np. „EUR”, „PLN”. */
	currency?: string;
	/** Język zapisu kwoty, np. „en” albo „pl”. */
	locale?: string;
}

/** Kwota z walutą. Pełne kwoty są bez groszy: €49, ale €49.90. */
export function formatPrice(
	amount: number,
	{ currency = "EUR", locale = "en" }: MoneyFormat = {},
): string {
	const value = roundMoney(amount);
	return new Intl.NumberFormat(locale, {
		style: "currency",
		currency,
		...(Number.isInteger(value) && {
			minimumFractionDigits: 0,
			maximumFractionDigits: 0,
		}),
	}).format(value);
}

/** Bez błędów ułamków, np. 0.1 + 0.2. */
export const roundMoney = (amount: number) =>
	Math.round((amount + Number.EPSILON) * 100) / 100;
