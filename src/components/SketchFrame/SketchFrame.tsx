import { type HTMLAttributes } from "react";
import { cn } from "../../lib/cn";

export type SketchFrameProps = HTMLAttributes<HTMLDivElement>;

const DASH = "var(--color-foreground) 0 4px, transparent 4px 9px";
const across = {
	backgroundImage: `repeating-linear-gradient(to right, ${DASH})`,
};
const down = {
	backgroundImage: `repeating-linear-gradient(to bottom, ${DASH})`,
};
const hatch = {
	backgroundImage:
		"repeating-linear-gradient(45deg, var(--color-foreground) 0 1px, transparent 1px 8px)",
};

/** Krzyżyk na przecięciu linii. */
const Cross = ({ className }: { className: string }) => (
	<svg
		viewBox="0 0 9 9"
		stroke="currentColor"
		className={cn("absolute size-[9px] opacity-60", className)}
	>
		<path d="M0 4.5h9M4.5 0v9" />
	</svg>
);

/**
 * Treść na środku, a wokół niej linie jak na rysunku technicznym, aż do krawędzi elementu.
 * Rozmiar całości ustawia `className`.
 */
export function SketchFrame({
	className,
	children,
	...props
}: SketchFrameProps) {
	return (
		<div
			className={cn(
				"relative grid items-center justify-items-center overflow-hidden",
				className,
			)}
			{...props}
		>
			<div className="relative max-w-full">
				<div
					aria-hidden="true"
					className="pointer-events-none absolute -inset-x-6 inset-y-0 animate-overlay-in text-foreground [animation-duration:700ms] motion-reduce:animate-none"
				>
					<span
						style={hatch}
						className="absolute inset-y-0 right-full w-56 opacity-10 mask-l-from-0%"
					/>
					<span
						style={hatch}
						className="absolute inset-y-0 left-full w-56 opacity-10 mask-r-from-0%"
					/>
					{["top-0", "bottom-0"].map((side) => (
						<span
							key={side}
							style={across}
							className={cn(
								"absolute -inset-x-[100vw] h-px opacity-20",
								side,
							)}
						/>
					))}
					{["left-0", "right-0"].map((side) => (
						<span
							key={side}
							style={down}
							className={cn(
								"absolute -inset-y-[100vh] w-px opacity-20",
								side,
							)}
						/>
					))}
					<Cross className="-left-1 -top-1" />
					<Cross className="-right-1 -top-1" />
					<Cross className="-bottom-1 -left-1" />
					<Cross className="-bottom-1 -right-1" />
				</div>
				<div className="relative">{children}</div>
			</div>
		</div>
	);
}
