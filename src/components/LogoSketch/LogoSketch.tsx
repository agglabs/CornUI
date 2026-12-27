import { useId, type SVGProps } from "react";
import { cn } from "../../lib/cn";
import { logos, mark } from "./logos";

export type LogoSketchName = keyof typeof logos;

/** Nazwy wszystkich logotypów. */
export const logoSketchNames = Object.keys(logos) as LogoSketchName[];

export interface LogoSketchProps extends Omit<
	SVGProps<SVGSVGElement>,
	"name"
> {
	name: LogoSketchName;
	/** Kwadrat z tłem, np. do menu. Logo jest pełne, bo małe kreski się zlewają. */
	tile?: boolean;
}

/** Logo produktu AGG Labs jak szkic techniczny. Wielkość ustawia `className`. */
export function LogoSketch({
	name,
	tile = false,
	className,
	...props
}: LogoSketchProps) {
	const hatch = useId();
	const { label, width, letters } = logos[name];
	// Miejsce po bokach na linie pomocnicze.
	const side = tile ? 14 : 60;
	const full = width + side * 2;
	const edges = [side + 16, side + width - 16];
	// W kwadracie logo jest na środku, a linie idą przez całą wysokość.
	const top = tile ? 60 - full / 2 : 0;
	const arm = tile ? 12 : 4;
	const height = tile ? full : 120;
	return (
		<svg
			viewBox={`0 ${top} ${full} ${height}`}
			fill="none"
			stroke="currentColor"
			strokeLinejoin="round"
			role="img"
			aria-label={label}
			// Kreski mają tę samą grubość w każdym rozmiarze.
			className={cn(
				"max-w-full text-foreground [&_path]:[vector-effect:non-scaling-stroke]",
				tile ? "size-32 bg-surface" : "h-28 w-auto",
				className,
			)}
			{...props}
		>
			<pattern
				id={hatch}
				width="6"
				height="6"
				patternUnits="userSpaceOnUse"
				patternTransform="rotate(45)"
			>
				<path d="M3 0V6" strokeWidth={1} className="opacity-35" />
			</pattern>
			<path
				d={`M0 16H${full}M0 60H${full}M0 104H${full}${edges.map((x) => `M${x} ${top}v${height}`).join("")}`}
				strokeDasharray="4 5"
				className="opacity-25"
			/>
			<path
				d={edges
					.flatMap((x) =>
						[16, 104].map(
							(y) =>
								`M${x - arm} ${y}h${arm * 2}M${x} ${y - arm}v${arm * 2}`,
						),
					)
					.join("")}
				className="opacity-70"
			/>
			<path
				d={mark + letters}
				transform={`translate(${side})`}
				fillRule="evenodd"
				{...(tile
					? { fill: "currentColor", stroke: "none" }
					: {
							fill: `url(#${hatch})`,
							strokeWidth: 1.5,
							strokeDasharray: "6 3.5",
						})}
			/>
		</svg>
	);
}
