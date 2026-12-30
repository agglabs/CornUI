import { useId, type SVGProps } from "react";
import { cn } from "../../lib/cn";
import { icons } from "../Icon/icons";

export interface ResultIconProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
	name: "success" | "error";
}

const results = {
	success: { ...icons["check-circle"], color: "text-success-text" },
	error: { ...icons["x-circle"], color: "text-destructive-text" },
};

/** Każda linia znaku rysuje się osobno, po kształcie. */
const linesOf = (path: string) => path.split(/(?=M)/);

/** Duża ikona na koniec, np. płatności: kształt i znak rysują się na oczach. */
export function ResultIcon({ name, className, ...props }: ResultIconProps) {
	const id = useId();
	const { body, cut, color } = results[name];
	const drawn = {
		pathLength: 1,
		className: "animate-stroke motion-reduce:animate-none",
	};
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth={1}
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
			className={cn("size-20 shrink-0", color, className)}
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
				d={body}
				stroke="none"
				fill={`url(#${id})`}
				className="animate-overlay-in opacity-30 [animation-delay:500ms] [animation-fill-mode:backwards] motion-reduce:animate-none"
			/>
			<path d={body} {...drawn} />
			{linesOf(cut).map((line, index) => (
				<path
					key={line}
					d={line}
					strokeWidth={1.4}
					{...drawn}
					style={{
						animationDelay: `${450 + index * 150}ms`,
						animationDuration: "350ms",
					}}
				/>
			))}
		</svg>
	);
}
