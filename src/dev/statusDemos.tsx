import { StatusLabel } from "../components/StatusLabel";
import { StatusSummary } from "../components/StatusSummary";
import { UptimeBar, type UptimeDay } from "../components/UptimeBar";
import { type ServiceState } from "../lib/serviceStates";
import { Example } from "./Example";

/** 90 dni do dzisiaj. Klucz to liczba dni temu, reszta działała bez przerw. */
function history(problems: Record<number, Omit<UptimeDay, "date">> = {}) {
	return Array.from({ length: 90 }, (_, index): UptimeDay => {
		const ago = 89 - index;
		const date = new Date(Date.now() - ago * 86_400_000)
			.toISOString()
			.slice(0, 10);
		return { date, ...(problems[ago] ?? { state: "operational" }) };
	});
}

const api = history({
	42: {
		state: "outage",
		downtime: 134,
		incidents: ["The main database stopped responding."],
	},
	41: {
		state: "degraded",
		downtime: 12,
		incidents: ["Some requests were slow after the restart."],
	},
	17: {
		state: "maintenance",
		incidents: ["Planned update of the servers."],
	},
});

const states: ServiceState[] = [
	"operational",
	"maintenance",
	"degraded",
	"outage",
];

export function UptimeBarDemo() {
	return (
		<div className="space-y-14">
			<Example title="With problems">
				<UptimeBar aria-label="API" days={api} />
			</Example>
			<Example title="No problems">
				<UptimeBar aria-label="Website" days={history()} />
			</Example>
			<Example title="Small, without a caption">
				<UptimeBar
					aria-label="API"
					days={api}
					size="sm"
					caption={false}
				/>
			</Example>
		</div>
	);
}

export function StatusLabelDemo() {
	return (
		<div className="space-y-14">
			<Example title="States">
				<div className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
					{states.map((state) => (
						<StatusLabel key={state} state={state} />
					))}
				</div>
			</Example>
			<Example title="Your own text">
				<div className="text-sm">
					<StatusLabel state="operational">
						All systems operational
					</StatusLabel>
				</div>
			</Example>
		</div>
	);
}

export function StatusSummaryDemo() {
	return (
		<div className="space-y-10">
			{states.map((state) => (
				<StatusSummary
					key={state}
					states={["operational", state]}
					description="Checked a minute ago"
				/>
			))}
		</div>
	);
}
