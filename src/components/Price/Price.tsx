import { type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { formatPrice, type MoneyFormat } from "../../lib/money";
import { withLoading } from "../Loading";

export interface PriceProps extends MoneyFormat {
	/** Kwota w pełnych jednostkach, np. 49.9. */
	amount: number;
	/** Cena przed obniżką. Niższa albo równa jest pomijana. */
	was?: number;
	/** Najniższa z kilku cen: dopisuje „From”. */
	from?: boolean;
	/** Mały tekst pod ceną, np. „incl. VAT”. */
	note?: ReactNode;
	/** Etykieta z procentem obniżki. */
	discount?: boolean;
	size?: "sm" | "md" | "lg";
	className?: string;
}

const sizes = {
	sm: { amount: "text-sm", was: "text-sm", badge: "text-xs px-1.5" },
	md: { amount: "text-lg", was: "text-sm", badge: "text-xs px-2 py-0.5" },
	lg: { amount: "text-3xl", was: "text-lg", badge: "text-sm px-2.5 py-0.5" },
};

function PriceView({
	amount,
	was,
	from = false,
	note,
	discount = true,
	size = "md",
	currency,
	locale,
	className,
}: PriceProps) {
	const format = { currency, locale };
	const reduced = was !== undefined && was > amount;
	// W dół, żeby nie obiecać większej obniżki, niż jest.
	const percent = reduced ? Math.floor((1 - amount / was) * 100) : 0;
	return (
		<div className={cn("tabular-nums text-foreground", className)}>
			<div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
				<span
					className={cn(
						"font-medium tracking-tight",
						sizes[size].amount,
					)}
				>
					{reduced && <span className="sr-only">Now </span>}
					{from && (
						<span className="font-normal text-muted-foreground">
							From{" "}
						</span>
					)}
					{formatPrice(amount, format)}
				</span>
				{reduced && (
					<span
						className={cn("text-muted-foreground", sizes[size].was)}
					>
						<span className="sr-only">Was </span>
						<s>{formatPrice(was, format)}</s>
					</span>
				)}
				{discount && percent > 0 && (
					<span
						className={cn(
							"rounded-full bg-primary font-medium text-primary-foreground",
							sizes[size].badge,
						)}
					>
						−{percent}%
					</span>
				)}
			</div>
			{note && (
				<div className="mt-1 text-xs text-muted-foreground">{note}</div>
			)}
		</div>
	);
}

/** Cena, a przy obniżce też stara cena i procent. */
export const Price = withLoading<PriceProps>("Price", PriceView, {
	amount: 100,
});
