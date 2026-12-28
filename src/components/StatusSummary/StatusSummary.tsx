import { type ReactNode } from "react";
import { cn } from "../../lib/cn";
import {
	isBad,
	serviceStates,
	type ServiceState,
} from "../../lib/serviceStates";
import { withLoading } from "../Loading";

/** Od najlżejszego, bo liczy się najgorszy stan. */
const order: ServiceState[] = [
	"operational",
	"maintenance",
	"degraded",
	"outage",
];

export interface StatusSummaryProps {
	/** Obecne stany wszystkich usług. */
	states: ServiceState[];
	/** Zastępuje tekst. */
	title?: ReactNode;
	/** Np. kiedy ostatnio sprawdzono. */
	description?: ReactNode;
	className?: string;
}

function StatusSummaryView({
	states,
	title,
	description,
	className,
}: StatusSummaryProps) {
	const worst = order[Math.max(0, ...states.map((s) => order.indexOf(s)))];
	return (
		<div
			className={cn(
				"flex items-start gap-3 text-foreground [&>svg]:mt-0.5 [&>svg]:size-6 [&>svg]:shrink-0",
				isBad(worst) && "[&>svg]:text-destructive-text",
				className,
			)}
		>
			{serviceStates[worst].icon}
			<div className="min-w-0">
				<div className="text-xl font-medium tracking-tight">
					{title ?? serviceStates[worst].summary}
				</div>
				{description && (
					<p className="mt-1 text-sm text-muted-foreground">
						{description}
					</p>
				)}
			</div>
		</div>
	);
}

/** Jeden nagłówek dla wszystkich usług. Pokazuje najgorszy z ich stanów. */
export const StatusSummary = withLoading<StatusSummaryProps>(
	"StatusSummary",
	StatusSummaryView,
	{ states: ["operational"] },
);
