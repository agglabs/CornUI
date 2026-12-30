import { type ReactNode } from "react";
import { cn } from "../../lib/cn";

export type StateTone = "success" | "warning" | "error" | "neutral";

export interface StateDotProps {
	tone: StateTone;
	/** Nazwa stanu. Sam kolor nie wystarcza, żeby go odczytać. */
	children: ReactNode;
	/** Pulsuje, gdy coś się dzieje na żywo, np. trwa uruchamianie. */
	live?: boolean;
	className?: string;
}

const dots: Record<StateTone, string> = {
	success: "bg-success-text",
	warning: "bg-warning-text",
	error: "bg-destructive-text",
	neutral: "bg-muted-foreground",
};

/** Kolorowa kropka i nazwa stanu. Bierze rozmiar tekstu z otoczenia. */
export function StateDot({ tone, children, live, className }: StateDotProps) {
	return (
		<span className={cn("inline-flex items-center gap-2", className)}>
			<span
				aria-hidden="true"
				className={cn(
					"size-1.5 shrink-0 rounded-full transition-colors duration-300",
					dots[tone],
					live && "animate-pulse motion-reduce:animate-none",
				)}
			/>
			{children}
		</span>
	);
}
