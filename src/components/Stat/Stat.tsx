import { type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Hint, type HintText } from "../Hint";
import { Icon } from "../Icon";
import { Skeleton } from "../Skeleton";

export interface StatProps {
	/** Co mierzy liczba, np. „Revenue”. */
	label: string;
	/** Wyjaśnienie liczby. Pokazuje się po najechaniu na pytajnik obok nazwy. */
	hint?: HintText;
	/** Gotowy zapis wartości, np. „$48,250”. */
	value: ReactNode;
	/** Zmiana w procentach. Znak decyduje o strzałce. */
	change?: number;
	/** Z czym porównujemy, np. „vs last month”. */
	changeLabel?: string;
	/** Dla liczb, które mają spadać, np. zwroty. Wtedy czerwony jest wzrost. */
	lowerIsBetter?: boolean;
	icon?: ReactNode;
	/** Ostatnie wartości na małą linię w tle karty. */
	trend?: number[];
	loading?: boolean;
	className?: string;
}

/** Mała linia bez osi: pokazuje sam kierunek. */
function Sparkline({ values }: { values: number[] }) {
	const min = Math.min(...values);
	const range = Math.max(...values) - min || 1;
	const points = values.map(
		(value, index) =>
			`${(index / (values.length - 1)) * 100},${30 - ((value - min) / range) * 28}`,
	);
	return (
		<svg
			viewBox="0 0 100 32"
			preserveAspectRatio="none"
			aria-hidden="true"
			className="h-8 w-full overflow-visible text-chart-1"
		>
			<polygon
				points={`0,32 ${points.join(" ")} 100,32`}
				fill="currentColor"
				opacity={0.08}
			/>
			<polyline
				points={points.join(" ")}
				fill="none"
				stroke="currentColor"
				strokeWidth={1.5}
				strokeLinecap="round"
				strokeLinejoin="round"
				vectorEffect="non-scaling-stroke"
			/>
		</svg>
	);
}

/** Karta z jedną liczbą i jej zmianą. Kilka obok siebie tworzy górę dashboardu. */
export function Stat({
	label,
	hint,
	value,
	change,
	changeLabel,
	lowerIsBetter = false,
	icon,
	trend,
	loading = false,
	className,
}: StatProps) {
	const worse =
		change !== undefined && (lowerIsBetter ? change > 0 : change < 0);
	return (
		<div
			aria-busy={loading || undefined}
			className={cn(
				"flex min-w-0 flex-col rounded-panel border border-border bg-surface p-5 text-foreground",
				className,
			)}
		>
			<div className="flex items-center justify-between gap-3 text-sm text-muted-foreground">
				<span className="flex min-w-0 items-center gap-1.5">
					<span className="truncate">{label}</span>
					{hint && <Hint {...hint} />}
				</span>
				{icon && (
					<span className="flex shrink-0 [&_svg]:size-4">{icon}</span>
				)}
			</div>
			{loading ? (
				<>
					<Skeleton className="mt-3 h-7 w-28" />
					<Skeleton className="mt-2.5 h-3 w-36 max-w-full" />
				</>
			) : (
				<>
					<div className="mt-2 truncate text-2xl font-medium tracking-tight">
						{value}
					</div>
					{(change !== undefined || changeLabel) && (
						<div className="mt-1.5 flex flex-wrap items-center gap-x-1.5 text-xs text-muted-foreground">
							{change !== undefined && (
								<span
									className={cn(
										"inline-flex items-center gap-1 font-medium tabular-nums",
										worse
											? "text-destructive-text"
											: "text-foreground",
									)}
								>
									{change !== 0 && (
										<Icon
											name="arrow-up-right"
											strokeWidth={2.5}
											className={cn(
												"size-3",
												change < 0 && "rotate-90",
											)}
										/>
									)}
									{change > 0 && "+"}
									{change}%
								</span>
							)}
							{changeLabel}
						</div>
					)}
					{trend && trend.length > 1 && (
						<div className="mt-auto pt-4">
							<Sparkline values={trend} />
						</div>
					)}
				</>
			)}
		</div>
	);
}
