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
	/** Mała ikona zamiast kropki. */
	icon?: ReactNode;
	/** `primary` wyróżnia wpis, a `destructive` to błąd. Domyślnie `secondary`. */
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
	primary: "text-foreground",
	secondary: "text-muted-foreground",
	destructive: "text-destructive-text",
} as const;

const dotVariants = {
	primary: "bg-primary ring-4 ring-primary/15",
	secondary: "bg-muted-foreground",
	destructive: "bg-destructive ring-4 ring-destructive/20",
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
						className={cn(
							"flex",
							small ? "gap-3 text-sm" : "gap-5",
						)}
					>
						{/* Znak i linia. Znak stoi na wysokości pierwszej linii tytułu. */}
						<div
							aria-hidden="true"
							className="flex w-5 shrink-0 flex-col items-center"
						>
							<span
								className={cn(
									"flex shrink-0 items-center justify-center",
									small
										? "h-5 [&_svg]:size-4"
										: "h-6 [&_svg]:size-5",
									iconVariants[variant],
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
								<span className="my-2 w-px flex-1 rounded-full bg-border-control" />
							)}
						</div>
						<div
							className={cn(
								"min-w-0 flex-1",
								!last && (small ? "pb-6" : "pb-9"),
							)}
						>
							<div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
								<div className="font-medium">{item.title}</div>
								{item.time && (
									<time
										dateTime={item.dateTime}
										className={cn(
											"shrink-0 text-muted-foreground tabular-nums",
											small ? "text-xs" : "text-sm",
										)}
									>
										{item.time}
									</time>
								)}
							</div>
							{item.description && (
								<div
									className={cn(
										"mt-1 leading-relaxed text-pretty text-muted-foreground",
										!small && "text-sm",
									)}
								>
									{item.description}
								</div>
							)}
							{item.content && (
								<div className="mt-4">{item.content}</div>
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
