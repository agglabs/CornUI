import { type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { withLoading } from "../Loading";

export interface NumberItem {
	/** Gotowy zapis, np. „24 h” albo „99.9%”. */
	value: ReactNode;
	/** Co mierzy liczba. */
	label: string;
	description?: ReactNode;
}

export interface NumberRowProps {
	/** Najlepiej trzy albo cztery. */
	items: NumberItem[];
	className?: string;
}

function NumberRowView({ items, className }: NumberRowProps) {
	return (
		<div className={cn("@container w-full text-foreground", className)}>
			<dl
				className={cn(
					"grid gap-px overflow-hidden border-y border-border bg-border @xl:grid-cols-2",
					items.length === 3
						? "@xl:grid-cols-3"
						: items.length > 3 && "@4xl:grid-cols-4",
				)}
			>
				{items.map(({ value, label, description }) => (
					// Tło z tokenu, a odstęp 1 px robi linie między liczbami.
					<div
						key={label}
						className={cn(
							"flex flex-col bg-background py-8 @xl:px-6 @xl:first:pl-0",
							// W dwóch kolumnach także trzecia liczba stoi przy krawędzi.
							items.length !== 3 &&
								"@xl:odd:pl-0 @4xl:not-first:pl-6",
						)}
					>
						<dt className="order-2 mt-3 font-medium">{label}</dt>
						<dd className="order-1 text-5xl font-medium tracking-tighter tabular-nums @4xl:text-6xl">
							{value}
						</dd>
						{description && (
							<dd className="order-3 mt-1 text-pretty text-muted-foreground">
								{description}
							</dd>
						)}
					</div>
				))}
			</dl>
		</div>
	);
}

/** Kilka dużych liczb w rzędzie, na stronę internetową. W panelu lepszy jest Stat. */
export const NumberRow = withLoading<NumberRowProps>(
	"NumberRow",
	NumberRowView,
	{
		items: Array.from({ length: 4 }, (_, index) => ({
			value: "1,000",
			label: `Label ${index}`,
			description: "Short description",
		})),
	},
);
