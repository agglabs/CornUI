import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/cn";
import { StatusIcon, type StatusIconName } from "../StatusIcon";

export const alertVariants = cva(
	[
		"relative flex w-full items-center gap-3 rounded-panel border px-4 py-3 text-sm",
		"[&_svg]:size-4 [&_svg]:shrink-0",
	],
	{
		variants: {
			variant: {
				primary:
					"border-transparent bg-primary text-primary-foreground",
				secondary:
					"border-transparent bg-secondary text-secondary-foreground",
				destructive:
					"border-transparent bg-destructive text-destructive-foreground",
			},
		},
		defaultVariants: {
			variant: "secondary",
		},
	},
);

export interface AlertProps
	extends HTMLAttributes<HTMLDivElement>, VariantProps<typeof alertVariants> {
	/** Ikona stanu: info, success, warning, error. Ignorowana, gdy `loading` jest włączony. */
	icon?: Exclude<StatusIconName, "loading">;
	/** Pokazuje spinner zamiast ikony i ustawia `aria-busy`, jak w Buttonie. */
	loading?: boolean;
	/** Element przy prawej krawędzi, np. przycisk. */
	action?: ReactNode;
}

export const Alert = forwardRef<HTMLDivElement, AlertProps>(
	(
		{
			variant,
			icon,
			loading = false,
			action,
			className,
			children,
			role,
			...props
		},
		ref,
	) => {
		const iconName: StatusIconName | undefined = loading ? "loading" : icon;
		const assertive =
			variant === "destructive" || icon === "error" || icon === "warning";

		return (
			<div
				ref={ref}
				role={role ?? (assertive ? "alert" : "status")}
				aria-busy={loading || undefined}
				className={cn(alertVariants({ variant }), className)}
				{...props}
			>
				{iconName && (
					<StatusIcon
						name={iconName}
						tinted={!variant || variant === "secondary"}
					/>
				)}
				<div className="min-w-0 flex-1">
					{children}
					{loading && <span className="sr-only">Loading…</span>}
				</div>
				{action}
			</div>
		);
	},
);

Alert.displayName = "Alert";
