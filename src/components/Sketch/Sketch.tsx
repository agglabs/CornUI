import { useId, type SVGProps } from "react";
import { cn } from "../../lib/cn";
import { sketches, type SketchPaths } from "./sketches";

export type SketchName = keyof typeof sketches;

/** Nazwy wszystkich rysunków. */
export const sketchNames = Object.keys(sketches) as SketchName[];

export interface SketchProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
	name: SketchName;
	/** Linie pomocnicze i krzyżyki wokół rysunku. */
	guides?: boolean;
}

/** Miejsce po bokach, w którym znikają linie pomocnicze. */
const SIDE = 60;

/**
 * Rysunek jak szkic techniczny: przerywane linie i kreskowanie. Większy od ikony, na puste
 * miejsca i strony błędów. Wysokość ustawia `className`, a kolor kolor tekstu.
 */
export function Sketch({
	name,
	guides = true,
	className,
	...props
}: SketchProps) {
	const id = useId();
	const {
		shape,
		holes = "",
		lines,
		width = 120,
	}: SketchPaths = sketches[name];
	const full = width + (guides ? SIDE * 2 : 0);
	const x = guides ? SIDE : 0;
	const edges = [x + 16, x + width - 16];
	return (
		<svg
			viewBox={`0 0 ${full} 120`}
			fill="none"
			stroke="currentColor"
			strokeLinejoin="round"
			aria-hidden="true"
			// Kreski mają tę samą grubość w każdym rozmiarze.
			className={cn(
				"h-28 w-auto max-w-full [&_path]:[vector-effect:non-scaling-stroke]",
				className,
			)}
			{...props}
		>
			<defs>
				<pattern
					id={`${id}-hatch`}
					width="6"
					height="6"
					patternUnits="userSpaceOnUse"
					patternTransform="rotate(45)"
				>
					<path d="M3 0V6" strokeWidth={1} className="opacity-35" />
				</pattern>
				<linearGradient id={`${id}-fade`}>
					<stop offset="0" stopColor="#000" />
					<stop offset="0.3" stopColor="#fff" />
					<stop offset="0.7" stopColor="#fff" />
					<stop offset="1" stopColor="#000" />
				</linearGradient>
				<mask id={`${id}-mask`} maskUnits="userSpaceOnUse">
					<rect
						width={full}
						height="120"
						stroke="none"
						fill={`url(#${id}-fade)`}
					/>
				</mask>
			</defs>
			{guides && (
				<g mask={`url(#${id}-mask)`}>
					<path
						d={`M0 16H${full}M0 60H${full}M0 104H${full}${[edges[0], full / 2, edges[1]].map((at) => `M${at} 0V120`).join("")}`}
						strokeDasharray="4 5"
						className="opacity-25"
					/>
					<path
						d={edges
							.flatMap((at) =>
								[16, 104].map(
									(y) => `M${at - 4} ${y}h8M${at} ${y - 4}v8`,
								),
							)
							.join("")}
						className="opacity-70"
					/>
				</g>
			)}
			<g transform={`translate(${x})`}>
				<path
					d={shape + holes}
					stroke="none"
					fill={`url(#${id}-hatch)`}
					fillRule="evenodd"
				/>
				<path d={shape} strokeWidth={1.5} strokeDasharray="6 3.5" />
				<path
					d={holes + (lines ?? "")}
					strokeDasharray="3 2.5"
					className="opacity-80"
				/>
			</g>
		</svg>
	);
}
