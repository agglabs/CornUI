import { forwardRef } from "react";
import { cn } from "../../lib/cn";
import { Button, type ButtonProps } from "../Button";
import { Icon } from "../Icon";

export interface CartButtonProps extends Omit<
	ButtonProps,
	"children" | "leftIcon" | "rightIcon" | "size" | "keybind"
> {
	/** Liczba sztuk w koszyku. */
	count: number;
	size?: "sm" | "md";
}

/** Ikona koszyka z liczbą produktów, do nagłówka strony. */
export const CartButton = forwardRef<HTMLButtonElement, CartButtonProps>(
	({ count, size = "md", variant = "ghost", className, ...props }, ref) => (
		<Button
			ref={ref}
			variant={variant}
			size="icon"
			aria-label={
				count === 0
					? "Cart, empty"
					: `Cart, ${count} ${count === 1 ? "item" : "items"}`
			}
			aria-haspopup="dialog"
			className={cn(size === "sm" && "size-8", className)}
			{...props}
		>
			<Icon name="cart" />
			{count > 0 && (
				<span
					// Nowa liczba pojawia się z krótką animacją.
					key={count}
					className={cn(
						"absolute flex h-4 min-w-4 animate-dialog-in items-center justify-center rounded-full bg-primary px-1 text-[0.625rem] leading-none font-semibold tabular-nums text-primary-foreground motion-reduce:animate-none",
						size === "sm" ? "-right-0.5 -top-0.5" : "right-0 top-0",
					)}
				>
					{count > 99 ? "99+" : count}
				</span>
			)}
		</Button>
	),
);

CartButton.displayName = "CartButton";
