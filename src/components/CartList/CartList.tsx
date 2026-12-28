import { type ElementType, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { type MoneyFormat } from "../../lib/money";
import { Icon } from "../Icon";
import { NumberInput } from "../NumberInput";
import { Price } from "../Price";
import { withLoading } from "../Loading";

export interface CartItem {
	/** Osobne dla każdej wersji, np. „shirt-black-m”. */
	id: string;
	name: string;
	/** Cena jednej sztuki. */
	price: number;
	/** Cena jednej sztuki przed obniżką. */
	was?: number;
	quantity: number;
	/** Najwięcej, ile można kupić. */
	max?: number;
	/** Adres zdjęcia. */
	image?: string;
	/** Wybrana wersja, np. „Black, M”. */
	variant?: string;
	href?: string;
	/** Uwaga pod nazwą, np. „Ships in March”. */
	note?: string;
}

export interface CartListProps extends MoneyFormat {
	items: CartItem[];
	/** Bez tego ilość jest zwykłym tekstem, np. w podsumowaniu. */
	onQuantityChange?: (id: string, quantity: number) => void;
	onRemove?: (id: string) => void;
	/** Obrazek produktów, które nie mają `image`. */
	fallback?: ReactNode;
	size?: "sm" | "md";
	/** Komponent linku z routera, który przyjmuje `href`, np. `Link` z Next.js. */
	linkComponent?: ElementType;
	className?: string;
}

function CartListView({
	items,
	onQuantityChange,
	onRemove,
	fallback,
	size = "md",
	currency,
	locale,
	linkComponent: Link = "a",
	className,
}: CartListProps) {
	const small = size === "sm";
	return (
		<ul
			className={cn(
				"w-full text-foreground",
				small ? "space-y-4" : "divide-y divide-border",
				className,
			)}
		>
			{items.map((item) => (
				<li
					key={item.id}
					className={cn(
						"flex gap-4",
						!small && "py-6 first:pt-0 last:pb-0",
					)}
				>
					<div
						className={cn(
							"relative flex shrink-0 items-center justify-center overflow-hidden bg-secondary text-muted-foreground [&_svg]:size-1/3",
							small
								? "size-14 rounded-2xl"
								: "size-22 rounded-[calc(var(--spacing)*4.5)]",
						)}
					>
						{item.image ? (
							<img
								src={item.image}
								alt=""
								className="size-full object-cover"
							/>
						) : (
							(fallback ?? <Icon name="cart" />)
						)}
					</div>
					<div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
						<div className="flex items-start justify-between gap-4 text-sm">
							<div className="min-w-0">
								<div className="font-medium">
									{item.href ? (
										<Link
											href={item.href}
											className="rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
										>
											{item.name}
										</Link>
									) : (
										item.name
									)}
								</div>
								{(item.variant || !onQuantityChange) && (
									<div className="mt-0.5 text-muted-foreground">
										{[
											item.variant,
											!onQuantityChange &&
												`Quantity: ${item.quantity}`,
										]
											.filter(Boolean)
											.join(", ")}
									</div>
								)}
								{item.note && (
									<div className="mt-0.5 text-muted-foreground">
										{item.note}
									</div>
								)}
							</div>
							<Price
								amount={item.price * item.quantity}
								was={item.was && item.was * item.quantity}
								discount={false}
								currency={currency}
								locale={locale}
								size="sm"
								className="shrink-0 text-right [&>div]:flex-col [&>div]:items-end"
							/>
						</div>
						{(onQuantityChange || onRemove) && (
							<div className="flex items-center justify-between gap-4">
								{onQuantityChange && (
									<NumberInput
										aria-label={`Quantity: ${item.name}`}
										size="sm"
										min={1}
										max={item.max ?? 99}
										value={item.quantity}
										onValueChange={(quantity) => {
											if (quantity !== null)
												onQuantityChange(
													item.id,
													quantity,
												);
										}}
										className="w-28"
									/>
								)}
								{onRemove && (
									<button
										type="button"
										aria-label={`Remove ${item.name}`}
										onClick={() => onRemove(item.id)}
										className="ml-auto cursor-pointer rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
									>
										Remove
									</button>
								)}
							</div>
						)}
					</div>
				</li>
			))}
		</ul>
	);
}

/** Produkty w koszyku z ilością, ceną i usuwaniem. */
export const CartList = withLoading<CartListProps>("CartList", CartListView, {
	items: Array.from({ length: 2 }, (_, index) => ({
		id: `${index}`,
		name: "Product name",
		variant: "Variant",
		price: 100,
		quantity: 1,
	})),
});
