import { type ReactNode } from "react";
import { Icon } from "../components/Icon";
import { StatusIcon } from "../components/StatusIcon";

export type ServiceState =
	"operational" | "degraded" | "outage" | "maintenance";

/** Wspólne dla UptimeBar, StatusLabel i StatusSummary. */
export const serviceStates: Record<
	ServiceState,
	{ label: string; summary: string; bar: string; icon: ReactNode }
> = {
	operational: {
		label: "Operational",
		summary: "All systems operational",
		bar: "bg-foreground",
		icon: <StatusIcon name="success" tinted />,
	},
	maintenance: {
		label: "Maintenance",
		summary: "Maintenance in progress",
		bar: "bg-chart-3",
		icon: <Icon name="wrench" strokeWidth={2} />,
	},
	// Czerwony tylko dół, więc od awarii różni się kształtem, a nie samym odcieniem.
	degraded: {
		label: "Partial outage",
		summary: "Some systems have problems",
		bar: "bg-linear-to-t from-destructive-text from-45% to-foreground to-45%",
		icon: <StatusIcon name="warning" />,
	},
	outage: {
		label: "Outage",
		summary: "Some systems are down",
		bar: "bg-destructive-text",
		icon: <StatusIcon name="error" />,
	},
};
export const isBad = (state: ServiceState) =>
	state === "degraded" || state === "outage";
