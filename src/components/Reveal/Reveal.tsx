import { type HTMLAttributes } from "react";
import { cn } from "../../lib/cn";

export type RevealProps = HTMLAttributes<HTMLDivElement>;

/** Kontener, którego dzieci wjeżdżają po kolei. Układ, np. siatkę, ustawia `className`. */
export function Reveal({ className, ...props }: RevealProps) {
	return (
		<div
			className={cn(
				"*:animate-rise motion-reduce:*:animate-none",
				"*:nth-2:[animation-delay:70ms] *:nth-3:[animation-delay:140ms] *:nth-[n+4]:[animation-delay:210ms]",
				className,
			)}
			{...props}
		/>
	);
}
