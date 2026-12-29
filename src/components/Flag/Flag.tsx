import { useId } from "react";
import { cn } from "../../lib/cn";
import { flags, type FlagCountry } from "./flags";

export interface FlagProps {
	/** Kod kraju z dwóch liter, np. „de”. */
	country: FlagCountry;
	/** Nazwa dla czytnika ekranu. Bez niej flaga jest tylko ozdobą. */
	label?: string;
	className?: string;
}

/** Okrągła flaga kraju. Rysowana, bo emoji flag nie działają w Windows. */
export function Flag({ country, label, className }: FlagProps) {
	const id = useId();
	return (
		<svg
			viewBox="0 0 24 24"
			role={label ? "img" : undefined}
			aria-label={label}
			aria-hidden={label ? undefined : true}
			className={cn("size-5 shrink-0", className)}
		>
			<clipPath id={id}>
				<circle cx="12" cy="12" r="12" />
			</clipPath>
			<g clipPath={`url(#${id})`}>{flags[country]}</g>
			<circle
				cx="12"
				cy="12"
				r="11.5"
				fill="none"
				stroke="#808080"
				strokeOpacity="0.35"
			/>
		</svg>
	);
}
