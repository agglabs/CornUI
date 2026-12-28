import { type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { withLoading } from "../Loading";

export interface TimelineItem {
	/** Stałe id wpisu. */
	id: string;
	title: ReactNode;
	/** Kiedy, w formie do czytania, np. „2 hours ago”. */
	time?: string;
	/** Dokładna data dla przeglądarki, np. „2027-01-15T14:30”. */
	dateTime?: string;
	description?: ReactNode;
	/** Ikona w kółku. Bez niej jest mała kropka. */
	icon?: ReactNode;
	/** Te same kolory co Button i Badge. Domyślnie `secondary`. */
	variant?: "primary" | "secondary" | "destructive";
	/** Dodatkowa treść pod opisem, np. cytat albo przyciski. */
	content?: ReactNode;
}

export interface TimelineProps {
	/** Wpisy w kolejności wyświetlania, zwykle od najnowszego. */
	items: TimelineItem[];
	size?: "sm" | "md";
	/** Nazwa listy dla czytnika ekranu. */
	"aria-label"?: string;
	className?: string;
}

const iconVariants = {
	primary: "border-transparent bg-primary text-primary-foreground",
	secondary: "border-border bg-secondary text-secondary-foreground",
	destructive:
		"border-transparent bg-destructive text-destructive-foreground",
} as const;

const dotVariants = {
	primary: "bg-primary",
	secondary: "bg-muted-foreground",
	destructive: "bg-destructive",
} as const;

function TimelineView({
	items,
	size = "md",
	"aria-label": ariaLabel,
	className,
}: TimelineProps) {
	const small = size === "sm";
	return (
		<ol
			aria-label={ariaLabel}
			className={cn("w-full text-foreground", className)}
		>
			{items.map((item, index) => {
				const last = index === items.length - 1;
				const variant = item.variant ?? "secondary";
				return (
					<li
						key={item.id}
						className={cn("flex", small ? "gap-3" : "gap-4")}
					>
						<div
							aria-hidden="true"
							className={cn(
								"flex shrink-0 flex-col items-center",
								small ? "w-7" : "w-9",
							)}
						>
							<span
								className={cn(
									"flex shrink-0 items-center justify-center",
									small ? "size-7" : "size-9",
									item.icon && [
										"rounded-full border",
										small
											? "[&_svg]:size-3.5"
											: "[&_svg]:size-4",
										iconVariants[variant],
									],
								)}
							>
								{item.icon ?? (
									<span
										className={cn(
											"size-2 rounded-full",
											dotVariants[variant],
										)}
									/>
								)}
							</span>
							{!last && (
								<span className="my-1 w-px flex-1 bg-border" />
							)}
						</div>
						<div
							className={cn(
								"min-w-0 flex-1",
								small ? "pt-1 text-xs" : "pt-2 text-sm",
								!last && (small ? "pb-5" : "pb-7"),
							)}
						>
							<div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
								<div className="font-medium">{item.title}</div>
								{item.time && (
									<time
										dateTime={item.dateTime}
										className="shrink-0 text-xs text-muted-foreground"
									>
										{item.time}
									</time>
								)}
							</div>
							{item.description && (
								<div className="mt-1 leading-relaxed text-muted-foreground">
									{item.description}
								</div>
							)}
							{item.content && (
								<div className="mt-3">{item.content}</div>
							)}
						</div>
					</li>
				);
			})}
		</ol>
	);
}

/** Historia zdarzeń, np. zmiany zamówienia albo aktywność użytkownika. */
export const Timeline = withLoading<TimelineProps>("Timeline", TimelineView, {
	items: Array.from({ length: 4 }, (_, index) => ({
		id: `${index}`,
		title: "What happened here",
		time: "2 hours ago",
		description: "One sentence with details.",
	})),
});
