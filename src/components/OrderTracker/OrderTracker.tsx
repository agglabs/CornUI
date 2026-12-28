import { type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Icon } from "../Icon";
import { Stepper, type StepperStep } from "../Stepper";
import { withLoading } from "../Loading";

export interface OrderTrackerProps {
	/** Numer zamówienia. */
	order: string;
	/** Najważniejsza wiadomość, np. „Arrives Thursday, 14 January”. */
	title: ReactNode;
	/** Opis pod etapem to zwykle data. */
	steps: StepperStep[];
	/** Numer bieżącego etapu od 0. Równy liczbie etapów oznacza, że paczka dotarła. */
	current: number;
	/** Przewoźnik i numer paczki. */
	tracking?: { carrier: string; number: string; href?: string };
	/** Przyciski, np. pomoc albo faktura. */
	actions?: ReactNode;
	/** Poziom nagłówka. */
	headingLevel?: 1 | 2 | 3 | 4;
	className?: string;
}

function OrderTrackerView({
	order,
	title,
	steps,
	current,
	tracking,
	actions,
	headingLevel = 2,
	className,
}: OrderTrackerProps) {
	const Heading = `h${headingLevel}` as const;
	const stepper = { steps, current, "aria-label": `Order ${order}` };
	return (
		<section
			aria-label={`Order ${order}`}
			className={cn(
				"@container w-full rounded-panel border border-border bg-surface text-foreground",
				className,
			)}
		>
			<div className="p-6 @2xl:p-8">
				<div className="flex flex-wrap items-start justify-between gap-4">
					<div>
						<p className="text-sm text-muted-foreground">
							Order {order}
						</p>
						<Heading className="mt-1 text-2xl font-medium tracking-tight text-balance">
							{title}
						</Heading>
					</div>
					{actions && (
						<div className="flex flex-wrap items-center gap-2">
							{actions}
						</div>
					)}
				</div>
				<div className="mt-8">
					<Stepper
						{...stepper}
						size="sm"
						className="hidden @2xl:block"
					/>
					<Stepper
						{...stepper}
						size="sm"
						orientation="vertical"
						className="@2xl:hidden"
					/>
				</div>
			</div>
			{tracking && (
				<div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border px-6 py-4 text-sm @2xl:px-8">
					<Icon
						name="truck"
						className="size-4 shrink-0 text-muted-foreground"
					/>
					<span className="text-muted-foreground">
						{tracking.carrier}
					</span>
					{tracking.href ? (
						<a
							href={tracking.href}
							target="_blank"
							rel="noreferrer"
							className="inline-flex items-center gap-1 rounded-sm font-mono text-[0.8125rem] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
						>
							{tracking.number}
							<Icon name="arrow-up-right" className="size-3.5" />
						</a>
					) : (
						<span className="font-mono text-[0.8125rem]">
							{tracking.number}
						</span>
					)}
				</div>
			)}
		</section>
	);
}

/** Gdzie jest zamówienie: etapy poziomo, a w wąskim miejscu jeden pod drugim. */
export const OrderTracker = withLoading<OrderTrackerProps>(
	"OrderTracker",
	OrderTrackerView,
	{
		order: "A-10000",
		title: "Your order is on its way",
		steps: Array.from({ length: 4 }, (_, index) => ({
			id: `${index}`,
			label: `Step ${index + 1}`,
		})),
	},
);
