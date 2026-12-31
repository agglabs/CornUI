import {
	forwardRef,
	useImperativeHandle,
	useRef,
	type ButtonHTMLAttributes,
	type ReactNode,
} from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/cn";
import { ariaKeybind, useElementKeybind, useIsApple } from "../../lib/keybind";
import { Kbd } from "../Kbd";

export const buttonVariants = cva(
	[
		"relative inline-flex items-center justify-center gap-2 rounded-control",
		"font-medium whitespace-nowrap transition-[color,background-color,border-color,scale] duration-150 cursor-pointer",
		"active:not-disabled:scale-[0.97] motion-reduce:active:not-disabled:scale-100",
		"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
		"disabled:cursor-not-allowed disabled:opacity-50 data-[loading]:disabled:cursor-progress",
		"[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
	],
	{
		variants: {
			variant: {
				primary:
					"bg-primary text-primary-foreground hover:bg-primary/90",
				secondary:
					"bg-secondary text-secondary-foreground hover:bg-accent",
				// Pełne tło, żeby nie było przez nie widać linii ani zdjęcia pod spodem.
				// Po najechaniu ma kolor `secondary`, a ramka zostaje taka sama.
				outline:
					"border border-border bg-background hover:bg-secondary hover:text-secondary-foreground focus-visible:border-primary",
				ghost: "bg-transparent hover:bg-accent hover:text-accent-foreground",
				destructive:
					"bg-destructive text-destructive-foreground hover:bg-destructive/90",
			},
			size: {
				sm: "h-8 px-3 text-sm",
				md: "h-10 px-5 text-sm",
				lg: "h-12 px-7 text-base",
				icon: "size-10 px-0",
			},
			fullWidth: {
				true: "w-full",
			},
		},
		defaultVariants: {
			variant: "primary",
			size: "md",
		},
	},
);

export interface ButtonProps
	extends
		ButtonHTMLAttributes<HTMLButtonElement>,
		VariantProps<typeof buttonVariants> {
	/** Ikona przed tekstem. */
	leftIcon?: ReactNode;
	/** Ikona za tekstem. Ukrywana w stanie loading. */
	rightIcon?: ReactNode;
	/** Pokazuje spinner zamiast leftIcon i blokuje przycisk. */
	loading?: boolean;
	/** Skrót, który klika przycisk, np. `mod+s`. Widać go za tekstem, a w przycisku z samą ikoną nie. */
	keybind?: string;
}

function Spinner() {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 24 24"
			fill="none"
			className="animate-spin motion-reduce:animate-none"
		>
			<circle
				cx="12"
				cy="12"
				r="10"
				stroke="currentColor"
				strokeOpacity="0.25"
				strokeWidth="4"
			/>
			<path
				d="M22 12a10 10 0 0 0-10-10"
				stroke="currentColor"
				strokeWidth="4"
				strokeLinecap="round"
			/>
		</svg>
	);
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
	(
		{
			variant,
			size,
			fullWidth,
			className,
			type = "button",
			leftIcon,
			rightIcon,
			loading = false,
			keybind,
			disabled,
			children,
			...props
		},
		ref,
	) => {
		const buttonRef = useRef<HTMLButtonElement>(null);
		useImperativeHandle(ref, () => buttonRef.current!, []);
		useElementKeybind(keybind, buttonRef, (button) => button.click());
		const isApple = useIsApple();
		return (
			<button
				ref={buttonRef}
				aria-keyshortcuts={keybind && ariaKeybind(keybind, isApple)}
				type={type}
				disabled={disabled || loading}
				aria-busy={loading || undefined}
				data-loading={loading || undefined}
				className={cn(
					buttonVariants({ variant, size, fullWidth }),
					className,
				)}
				{...props}
			>
				{loading ? <Spinner /> : leftIcon}
				{children}
				{loading && <span className="sr-only">Loading…</span>}
				{!loading && rightIcon}
				{keybind && size !== "icon" && (
					<Kbd
						keybind={keybind}
						aria-hidden="true"
						className="-mr-1.5 opacity-70 pointer-coarse:hidden"
					/>
				)}
			</button>
		);
	},
);

Button.displayName = "Button";
