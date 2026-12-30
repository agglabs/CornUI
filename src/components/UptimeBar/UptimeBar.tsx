import {
	useEffect,
	useRef,
	useState,
	type KeyboardEvent,
	type PointerEvent,
} from "react";
import { cn } from "../../lib/cn";
import { serviceStates, type ServiceState } from "../../lib/serviceStates";
import { useAnchoredPopover } from "../../lib/useAnchoredPopover";
import { StatusLabel } from "../StatusLabel";
import { withLoading } from "../Loading";

export interface UptimeDay {
	/** Dzień jako `YYYY-MM-DD`. */
	date: string;
	/** Bez niego dzień jest szary: brak danych, np. sprzed dodania usługi. */
	state?: ServiceState;
	/** Ile minut usługa nie działała. Z tego liczy się procent dostępności. */
	downtime?: number;
	/** Co się stało, jedno zdanie na zdarzenie. */
	incidents?: string[];
}

export interface UptimeBarProps {
	/** Dni po kolei, od najstarszego. Ostatni to dzisiaj. */
	days: UptimeDay[];
	/** Nazwa usługi dla czytników ekranu. */
	"aria-label": string;
	/** Ile dni pokazać. Na wąskim ekranie jest ich mniej, żeby dało się w nie trafić. */
	limit?: number;
	size?: "sm" | "md";
	/** Podpis pod paskiem: okres i procent dostępności. */
	caption?: boolean;
	className?: string;
}

const formatDate = (date: string) =>
	new Date(`${date}T00:00:00Z`).toLocaleDateString("en", {
		month: "short",
		day: "numeric",
		year: "numeric",
		timeZone: "UTC",
	});

function formatDowntime(minutes: number) {
	const total = Math.round(minutes);
	const hours = Math.floor(total / 60);
	const rest = total % 60;
	return [hours && `${hours} h`, (rest || !hours) && `${rest} min`]
		.filter(Boolean)
		.join(" ");
}

const NO_DATA = "No data";

/** W dół, żeby krótka awaria nie zaokrągliła się do 100%. */
function getUptime(allDays: UptimeDay[]) {
	// Dni bez danych nie mogą podnosić wyniku.
	const days = allDays.filter((day) => day.state);
	if (days.length === 0) return;
	const down = days.reduce((sum, day) => sum + (day.downtime ?? 0), 0);
	const part = 1 - down / (days.length * 24 * 60);
	return `${Math.max(0, Math.floor(part * 10000) / 100)}%`;
}

/** Dymek nad jednym dniem. Nowy `key` na każdy dzień ustawia go od nowa. */
function DayTooltip({ day, anchor }: { day: UptimeDay; anchor: HTMLElement }) {
	const anchorRef = useRef<HTMLElement | null>(anchor);
	const ref = useRef<HTMLDivElement>(null);
	useAnchoredPopover(true, anchorRef, ref, { side: "top", align: "center" });
	return (
		<div
			ref={ref}
			popover="manual"
			aria-hidden="true"
			className="pointer-events-none fixed w-max max-w-64 overflow-hidden rounded-panel border border-border bg-popover px-4 py-3 text-xs text-foreground shadow-[0_16px_40px_-12px_var(--color-shadow)]"
		>
			<div className="text-muted-foreground">{formatDate(day.date)}</div>
			<div className="mt-1.5 font-medium">
				{day.state ? <StatusLabel state={day.state} /> : NO_DATA}
			</div>
			{Boolean(day.downtime) && (
				<div className="mt-1.5 text-muted-foreground">
					Down for {formatDowntime(day.downtime!)}
				</div>
			)}
			{day.incidents?.map((incident) => (
				<p key={incident} className="mt-1.5 leading-relaxed">
					{incident}
				</p>
			))}
		</div>
	);
}

function UptimeBarView({
	days: allDays,
	"aria-label": ariaLabel,
	limit = 90,
	size = "md",
	caption = true,
	className,
}: UptimeBarProps) {
	const rootRef = useRef<HTMLDivElement>(null);
	const barsRef = useRef<HTMLDivElement>(null);
	const [fits, setFits] = useState(limit);
	const [active, setActive] = useState<number>();

	useEffect(() => {
		const root = rootRef.current;
		if (!root) return;
		const observer = new ResizeObserver(([entry]) => {
			const { width } = entry.contentRect;
			setFits(width < 480 ? 30 : width < 640 ? 60 : Infinity);
		});
		observer.observe(root);
		return () => observer.disconnect();
	}, []);

	const days = allDays.slice(-Math.min(limit, fits));
	const last = days.length - 1;
	const uptime = getUptime(days);
	const uptimeText = uptime ? `${uptime} uptime` : "No data yet";
	const day = active === undefined ? undefined : days[active];
	const anchor =
		active === undefined
			? undefined
			: (barsRef.current?.children[active] as HTMLElement | undefined);

	const onPointer = (event: PointerEvent<HTMLDivElement>) => {
		const { left, width } = event.currentTarget.getBoundingClientRect();
		const index = Math.floor(
			((event.clientX - left) / width) * days.length,
		);
		setActive(Math.min(last, Math.max(0, index)));
	};

	const onKeyDown = (event: KeyboardEvent) => {
		const current = active ?? last;
		const next = {
			ArrowLeft: Math.max(0, current - 1),
			ArrowRight: Math.min(last, current + 1),
			Home: 0,
			End: last,
		}[event.key];
		if (next !== undefined) {
			event.preventDefault();
			setActive(next);
		} else if (event.key === "Escape" && active !== undefined) {
			event.preventDefault();
			setActive(undefined);
		}
	};

	return (
		<div
			ref={rootRef}
			className={cn(
				"@container w-full min-w-0 text-foreground",
				className,
			)}
		>
			{days.length === 0 ? (
				<p className="text-xs text-muted-foreground">No data yet</p>
			) : (
				<>
					<div
						role="group"
						aria-label={`${ariaLabel}, last ${days.length} days, ${uptimeText}`}
						tabIndex={0}
						onPointerMove={onPointer}
						onPointerDown={onPointer}
						onPointerLeave={(event) => {
							// Po dotknięciu dymek zostaje, aż dotkniesz gdzie indziej.
							if (event.pointerType !== "touch")
								setActive(undefined);
						}}
						onFocus={(event) => {
							if (event.currentTarget.matches(":focus-visible"))
								setActive(last);
						}}
						onBlur={() => setActive(undefined)}
						onKeyDown={onKeyDown}
						className="relative touch-pan-y select-none rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
					>
						<div
							ref={barsRef}
							aria-hidden="true"
							className={cn(
								"flex gap-0.5 @2xl:gap-[3px]",
								size === "sm" ? "h-6" : "h-9",
							)}
						>
							{days.map(({ date, state }, index) => (
								<span
									key={date}
									className={cn(
										"min-w-0 flex-1 animate-bar-in rounded-full transition-opacity duration-150 motion-reduce:animate-none",
										state
											? serviceStates[state].bar
											: "bg-foreground/10",
										active !== undefined &&
											active !== index &&
											"opacity-40",
									)}
									style={{ animationDelay: `${index * 5}ms` }}
								/>
							))}
						</div>
						<span role="status" className="sr-only">
							{day &&
								[
									formatDate(day.date),
									day.state
										? serviceStates[day.state].label
										: NO_DATA,
									day.downtime &&
										`down for ${formatDowntime(day.downtime)}`,
									...(day.incidents ?? []),
								]
									.filter(Boolean)
									.join(", ")}
						</span>
					</div>
					{caption && (
						<div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
							<span>{days.length} days ago</span>
							<span
								aria-hidden="true"
								className="h-px flex-1 bg-border"
							/>
							<span className="tabular-nums">{uptimeText}</span>
							<span
								aria-hidden="true"
								className="h-px flex-1 bg-border"
							/>
							<span>Today</span>
						</div>
					)}
					{day && anchor && (
						<DayTooltip key={day.date} day={day} anchor={anchor} />
					)}
				</>
			)}
		</div>
	);
}

/**
 * Dostępność usługi z ostatnich 90 dni, jeden słupek na dzień. Wskazanie myszą, palcem albo
 * strzałkami pokazuje dymek z opisem dnia.
 */
export const UptimeBar = withLoading<UptimeBarProps>(
	"UptimeBar",
	UptimeBarView,
	{
		days: Array.from({ length: 90 }, (_, index) => ({
			date: new Date(Date.UTC(2027, 0, index + 1))
				.toISOString()
				.slice(0, 10),
			state: "operational" as const,
		})),
	},
);
