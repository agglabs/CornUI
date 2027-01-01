import { useId, type SVGProps } from "react";
import { cn } from "../../lib/cn";
import type { IconName } from "../Icon";
import { drawingOf } from "./drawings";

const variants = {
	neutral: "text-foreground",
	success: "text-success-text",
	warning: "text-warning-text",
	error: "text-destructive-text",
};

export interface ResultIconProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
	/** Ta sama nazwa co w `Icon`. */
	name: IconName;
	variant?: "neutral" | "success" | "warning" | "error";
}

/** Tło ikon z samych linii, np. strzałek. */
const DISC = "M3.5 12a8.5 8.5 0 1 0 17 0a8.5 8.5 0 1 0-17 0Z";
/** O ile mniejszy jest znak, który stoi na tym tle. */
const SCALE = 0.52;

const drawn = {
	pathLength: 1,
	className: "animate-stroke motion-reduce:animate-none",
};

/** Każda linia znaku rysuje się osobno, po kształcie. */
const linesOf = (path = "") => path.split(/(?=M)/).filter(Boolean);

/** Duża ikona na koniec, np. płatności: kształt i znak rysują się na oczach. */
export function ResultIcon({
	name,
	variant = "neutral",
	className,
	...props
}: ResultIconProps) {
	const id = useId();
	const { body, outline = body, lines, cut } = drawingOf(name);
	const weight = body ? 1.4 : 1.4 / SCALE;
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth={1}
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
			className={cn("size-20 shrink-0", variants[variant], className)}
			{...props}
		>
			<pattern
				id={id}
				width="1.6"
				height="1.6"
				patternUnits="userSpaceOnUse"
				patternTransform="rotate(45)"
			>
				<path d="M0.8 0V1.6" strokeWidth={0.25} strokeLinecap="butt" />
			</pattern>
			<path
				d={body ?? DISC}
				stroke="none"
				fill={`url(#${id})`}
				className="animate-overlay-in opacity-30 [animation-delay:500ms] [animation-fill-mode:backwards] motion-reduce:animate-none"
			/>
			<path d={outline ?? DISC} {...drawn} />
			{lines && <path d={lines} {...drawn} />}
			<g
				transform={
					body
						? undefined
						: `translate(12 12) scale(${SCALE}) translate(-12 -12)`
				}
			>
				{linesOf(cut).map((line, index) => (
					<path
						key={index}
						d={line}
						strokeWidth={weight}
						{...drawn}
						style={{
							animationDelay: `${450 + index * 150}ms`,
							animationDuration: "350ms",
						}}
					/>
				))}
			</g>
		</svg>
	);
}
