import { cn } from "../../lib/cn";
import { Icon } from "../Icon";

export interface TrendProps {
	/** Zmiana w procentach. Znak decyduje o strzałce. */
	value: number;
	/** Dla liczb, które mają spadać, np. wydatki. Wtedy czerwony jest wzrost. */
	lowerIsBetter?: boolean;
	className?: string;
}

/** Zmiana ze strzałką: zielona na lepsze, czerwona na gorsze. */
export function Trend({ value, lowerIsBetter = false, className }: TrendProps) {
	const better = lowerIsBetter ? value < 0 : value > 0;
	return (
		<span
			className={cn(
				"inline-flex items-center gap-1 font-medium tabular-nums",
				value === 0
					? "text-foreground"
					: better
						? "text-success-text"
						: "text-destructive-text",
				className,
			)}
		>
			{value !== 0 && (
				<Icon
					name="arrow-up-right"
					strokeWidth={2.5}
					className={cn("size-3", value < 0 && "rotate-90")}
				/>
			)}
			{value > 0 && "+"}
			{value}%
		</span>
	);
}
