import { type ReactNode } from "react";
import { cn } from "../../lib/cn";

export type StockState = "in-stock" | "low" | "preorder" | "sold-out";

export interface StockStatusProps {
	state: StockState;
	/** Ile zostało, przy `low`. */
	count?: number;
	/** Własny tekst, np. „Ships in March”. */
	children?: ReactNode;
	className?: string;
}

const labels: Record<StockState, string> = {
	"in-stock": "In stock",
	low: "Almost gone",
	preorder: "Preorder",
	"sold-out": "Sold out",
};

const tints: Partial<Record<StockState, string>> = {
	"in-stock": "text-success-text",
	low: "text-warning-text",
};

/** Pełna, w połowie pełna, pusta i przekreślona: stan widać też bez koloru. */
const marks: Record<StockState, ReactNode> = {
	"in-stock": <circle cx="6" cy="6" r="5" fill="currentColor" />,
	low: (
		<>
			<circle cx="6" cy="6" r="4.5" stroke="currentColor" />
			<path d="M6 1.5a4.5 4.5 0 0 0 0 9Z" fill="currentColor" />
		</>
	),
	preorder: (
		<circle
			cx="6"
			cy="6"
			r="4.5"
			stroke="currentColor"
			strokeDasharray="2 1.5"
		/>
	),
	"sold-out": (
		<>
			<circle cx="6" cy="6" r="4.5" stroke="currentColor" />
			<path d="M3.2 8.8l5.6-5.6" stroke="currentColor" />
		</>
	),
};

/** Czy produkt jest dostępny. */
export function StockStatus({
	state,
	count,
	children,
	className,
}: StockStatusProps) {
	return (
		<span
			className={cn(
				"inline-flex items-center gap-2 text-sm",
				state === "sold-out"
					? "text-muted-foreground"
					: "text-foreground",
				className,
			)}
		>
			<svg
				viewBox="0 0 12 12"
				fill="none"
				aria-hidden="true"
				className={cn("size-2.5 shrink-0", tints[state])}
			>
				{marks[state]}
			</svg>
			{children ??
				(state === "low" && count !== undefined
					? `Only ${count} left`
					: labels[state])}
		</span>
	);
}
