import { type ReactNode } from "react";
import { formatPrice } from "../../lib/money";
import { getSubtotal } from "../../lib/useCart";
import { Button } from "../Button";
import { CartList, type CartListProps } from "../CartList";
import { EmptyState } from "../EmptyState";
import { Progress } from "../Progress";
import {
	Sheet,
	SheetBody,
	SheetClose,
	SheetFooter,
	SheetHeader,
	SheetTitle,
} from "../Sheet";

export interface CartSheetProps extends Omit<
	CartListProps,
	"size" | "className"
> {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	/** Przycisk do zamówienia, zwykle link na całą szerokość. */
	checkout: ReactNode;
	/** Od tej kwoty dostawa jest za darmo. Pasek pokazuje, ile brakuje. */
	freeDeliveryFrom?: number;
	/** Pod sumą, np. „VAT included”. */
	note?: ReactNode;
}

/** Koszyk wysuwany z boku, a na telefonie z dołu. */
export function CartSheet({
	open,
	onOpenChange,
	checkout,
	freeDeliveryFrom,
	note = "Delivery is added at checkout.",
	...list
}: CartSheetProps) {
	const { items, currency, locale } = list;
	const format = { currency, locale };
	const subtotal = getSubtotal(items);
	const missing = freeDeliveryFrom ? freeDeliveryFrom - subtotal : 0;
	const count = items.reduce((sum, item) => sum + item.quantity, 0);

	return (
		<Sheet open={open} onOpenChange={onOpenChange}>
			<SheetHeader>
				<SheetTitle>
					Cart
					{count > 0 && (
						<span className="ml-2 font-normal tabular-nums text-muted-foreground">
							{count}
						</span>
					)}
				</SheetTitle>
			</SheetHeader>
			<SheetClose />
			{items.length === 0 ? (
				<SheetBody className="flex items-center">
					<EmptyState
						sketch="cart"
						title="Your cart is empty"
						description="Products you add will show up here."
						actions={
							<Button
								size="sm"
								onClick={() => onOpenChange(false)}
							>
								Continue shopping
							</Button>
						}
					/>
				</SheetBody>
			) : (
				<>
					<SheetBody>
						{freeDeliveryFrom !== undefined && (
							<div className="mb-8">
								<p role="status" className="mb-3 text-sm">
									{missing > 0
										? `${formatPrice(missing, format)} more for free delivery`
										: "Delivery is free"}
								</p>
								<Progress
									aria-label="Free delivery"
									size="sm"
									value={Math.min(
										100,
										(subtotal / freeDeliveryFrom) * 100,
									)}
								/>
							</div>
						)}
						<CartList {...list} />
					</SheetBody>
					<SheetFooter className="block space-y-4 *:flex-none">
						<div>
							<div className="flex items-center justify-between gap-4 font-medium">
								<span>Subtotal</span>
								<span
									aria-live="polite"
									className="tabular-nums"
								>
									{formatPrice(subtotal, format)}
								</span>
							</div>
							{note && (
								<p className="mt-1 text-xs text-muted-foreground">
									{note}
								</p>
							)}
						</div>
						{checkout}
					</SheetFooter>
				</>
			)}
		</Sheet>
	);
}
