import { type ReactNode } from "react";
import { cn } from "../../lib/cn";

/**
 * Mała strona w ramce. `transform` sprawia, że elementy `fixed` trzymają się ramki,
 * a nie całego okna, więc przewija się dopiero środek.
 */
export function PreviewFrame({
	label,
	height,
	className,
	children,
}: {
	label: string;
	height: number;
	className?: string;
	children: ReactNode;
}) {
	return (
		<div
			className={cn(
				"transform-gpu overflow-hidden rounded-panel border border-border bg-background",
				className,
			)}
			style={{
				height,
				// Bez dwóch linii ramki.
				["--viewport-height" as string]: `${height - 2}px`,
			}}
		>
			<div
				tabIndex={0}
				role="region"
				aria-label={label}
				className="@container h-full overflow-x-hidden overflow-y-auto focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
			>
				{children}
			</div>
		</div>
	);
}
