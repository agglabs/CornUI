import {
	forwardRef,
	useId,
	type InputHTMLAttributes,
	type ReactNode,
} from "react";
import { cn } from "../../lib/cn";
import { Choice, type ChoiceSize } from "../Choice";

const trackSizes: Record<ChoiceSize, string> = {
	sm: "h-5 w-9",
	md: "h-6 w-11",
	lg: "h-7 w-13",
};

const thumbSizes: Record<ChoiceSize, string> = {
	sm: "size-3.5 peer-checked:translate-x-4",
	md: "size-4.5 peer-checked:translate-x-5",
	lg: "size-5.5 peer-checked:translate-x-6",
};

export interface SwitchProps extends Omit<
	InputHTMLAttributes<HTMLInputElement>,
	"size" | "type" | "role"
> {
	/** Tekst obok. Bez niego podaj `aria-label`. */
	label?: ReactNode;
	/** Dodatkowy opis pod etykietą. */
	description?: ReactNode;
	size?: ChoiceSize;
	/** Tekst po lewej, przełącznik przy prawej krawędzi, jak na liście ustawień. */
	reverse?: boolean;
}

/**
 * Przełącznik dla ustawień, które działają od razu. Do zgód w formularzu użyj Checkboxa.
 * Działa tylko kliknięcie w sam przełącznik, żeby nie zmienić ustawienia przypadkiem.
 */
export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
	(
		{
			label,
			description,
			size = "md",
			reverse,
			id,
			className,
			"aria-describedby": describedBy,
			...props
		},
		ref,
	) => {
		const autoId = useId();
		const inputId = id ?? autoId;
		return (
			<Choice
				id={inputId}
				size={size}
				label={label}
				description={description}
				reverse={reverse}
				isTextClickable={false}
				className={cn(!description && "items-center", className)}
			>
				<span className={cn("relative shrink-0", trackSizes[size])}>
					<input
						ref={ref}
						type="checkbox"
						role="switch"
						id={inputId}
						aria-labelledby={label ? `${inputId}-label` : undefined}
						aria-describedby={
							cn(
								describedBy,
								description && `${inputId}-description`,
							) || undefined
						}
						className={cn(
							"peer m-0 block size-full cursor-pointer appearance-none rounded-full border border-foreground/40 bg-field transition-colors",
							"hover:border-foreground/70 checked:border-primary checked:bg-primary disabled:cursor-not-allowed",
							"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
						)}
						{...props}
					/>
					<span
						aria-hidden="true"
						className={cn(
							"pointer-events-none absolute left-[3px] top-[3px] rounded-full bg-muted-foreground transition-[translate,background-color] duration-200 ease-out",
							"peer-checked:bg-primary-foreground motion-reduce:transition-none",
							thumbSizes[size],
						)}
					/>
				</span>
			</Choice>
		);
	},
);

Switch.displayName = "Switch";
