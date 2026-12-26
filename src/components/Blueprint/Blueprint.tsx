import { useId } from "react";
import { cn } from "../../lib/cn";

export interface BlueprintProps {
	/** Odstęp między liniami w pikselach. */
	size?: number;
	className?: string;
}

/**
 * Tło jak papier techniczny: przerywane linie i krzyżyki, ten sam styl co Sketch.
 * Wypełnia rodzica z `relative`. Linie są cichsze na środku, pod tekstem, i znikają przy krawędziach.
 */
export function Blueprint({ size = 112, className }: BlueprintProps) {
	const id = useId();
	const half = size / 2;
	return (
		<svg
			aria-hidden="true"
			fill="none"
			stroke="currentColor"
			className={cn(
				"pointer-events-none absolute inset-0 size-full text-foreground",
				"mask-[radial-gradient(ellipse_at_center,rgb(0_0_0/0.12)_25%,#000_60%,transparent_80%)]",
				className,
			)}
		>
			<defs>
				{/* Zaczyna się od środka, więc wzór jest symetryczny w każdej szerokości. */}
				<pattern
					id={id}
					x="50%"
					y="50%"
					width={size}
					height={size}
					patternUnits="userSpaceOnUse"
				>
					<path
						d={`M0 ${half}H${size}M${half} 0V${size}`}
						strokeDasharray={`${size / 28} ${size / 28}`}
						className="opacity-20"
					/>
					<path
						d={`M${half - 5} ${half}h10M${half} ${half - 5}v10`}
						className="opacity-60"
					/>
				</pattern>
			</defs>
			<rect
				width="100%"
				height="100%"
				stroke="none"
				fill={`url(#${id})`}
			/>
		</svg>
	);
}
