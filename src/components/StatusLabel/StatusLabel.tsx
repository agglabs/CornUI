import { type ReactNode } from "react";
import { cn } from "../../lib/cn";
import {
	isBad,
	serviceStates,
	type ServiceState,
} from "../../lib/serviceStates";

export interface StatusLabelProps {
	state: ServiceState;
	/** Zastępuje nazwę stanu, np. „All systems operational” w stopce. */
	children?: ReactNode;
	className?: string;
}

/** Stan jednej usługi: ikona i nazwa. Bierze rozmiar tekstu z otoczenia. */
export function StatusLabel({ state, children, className }: StatusLabelProps) {
	return (
		<span
			className={cn(
				"inline-flex items-center gap-1.5 [&_svg]:size-4 [&_svg]:shrink-0",
				isBad(state) && "text-destructive-text",
				className,
			)}
		>
			{serviceStates[state].icon}
			{children ?? serviceStates[state].label}
		</span>
	);
}
