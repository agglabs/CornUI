import {
	forwardRef,
	type HTMLAttributes,
	type MouseEvent,
	type Ref,
} from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/cn";
import { StatusIcon, type StatusIconName } from "../StatusIcon";

export const badgeVariants = cva(
	[
		"inline-flex items-center gap-1.5 rounded-full whitespace-nowrap font-medium transition-colors",
		"[&_svg]:pointer-events-none [&_svg]:shrink-0",
	],
	{
		variants: {
			variant: {
				primary:
					"border border-transparent bg-primary text-primary-foreground",
				secondary:
					"border border-transparent bg-secondary text-secondary-foreground",
				ghost: "border border-transparent bg-transparent text-foreground",
				destructive:
					"border border-transparent bg-destructive text-destructive-foreground",
			},
			size: {
				sm: "h-7 px-2 text-xs [&_svg]:size-3.5",
				md: "h-8 px-2.5 text-sm [&_svg]:size-3.5",
				lg: "h-9 px-3 text-base [&_svg]:size-4",
			},
		},
		defaultVariants: {
			variant: "primary",
			size: "md",
		},
	},
);

/** Gotowe ikony stanu. Nie przekazujesz własnego SVG, wybierasz nazwę. */
export type BadgeIcon = StatusIconName;

export interface BadgeProps
	extends
		Omit<HTMLAttributes<HTMLElement>, "onClick">,
		VariantProps<typeof badgeVariants> {
	/** Ikona stanu: info, success, warning, error albo loading (spinner). */
	icon?: BadgeIcon;
	/** Po której stronie tekstu jest ikona. Domyślnie left. */
	iconPosition?: "left" | "right";
	/** Ustawienie `href` sprawia, że badge jest linkiem. */
	href?: string;
	/** Ustawienie `onClick` sprawia, że badge jest przyciskiem. */
	onClick?: (event: MouseEvent<HTMLElement>) => void;
}

const interactiveClass =
	"cursor-pointer hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export const Badge = forwardRef<HTMLElement, BadgeProps>(
	(
		{
			variant,
			size,
			icon,
			iconPosition = "left",
			href,
			onClick,
			className,
			children,
			...props
		},
		ref,
	) => {
		const classes = cn(
			badgeVariants({ variant, size }),
			(href || onClick) && interactiveClass,
			className,
		);
		const iconNode = icon ? (
			<StatusIcon
				name={icon}
				tinted={variant === "secondary" || variant === "ghost"}
			/>
		) : null;
		const content = (
			<>
				{iconPosition === "left" && iconNode}
				{children}
				{iconPosition === "right" && iconNode}
			</>
		);

		if (href) {
			return (
				<a
					ref={ref as Ref<HTMLAnchorElement>}
					href={href}
					onClick={onClick}
					className={classes}
					{...props}
				>
					{content}
				</a>
			);
		}
		if (onClick) {
			return (
				<button
					ref={ref as Ref<HTMLButtonElement>}
					type="button"
					onClick={onClick}
					className={classes}
					{...props}
				>
					{content}
				</button>
			);
		}
		return (
			<span
				ref={ref as Ref<HTMLSpanElement>}
				className={classes}
				{...props}
			>
				{content}
			</span>
		);
	},
);

Badge.displayName = "Badge";
