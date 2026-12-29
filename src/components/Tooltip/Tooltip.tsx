import {
	cloneElement,
	isValidElement,
	useId,
	useRef,
	useState,
	type ReactElement,
	type ReactNode,
} from "react";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/cn";
import { useAnchoredPopover } from "../../lib/useAnchoredPopover";

export const tooltipVariants = cva([
	"pointer-events-none fixed z-50 w-max whitespace-nowrap",
	"rounded-control bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground",
	"animate-overlay-in motion-reduce:animate-none",
]);

export interface TooltipProps {
	/** Po której stronie się pokazuje. Gdy brakuje miejsca, po przeciwnej. */
	side?: "top" | "bottom" | "left" | "right";
	/** Treść podpowiedzi. */
	content: ReactNode;
	/** Mniejszy podpis pod treścią, np. krótkie wyjaśnienie. */
	description?: ReactNode;
	/** Element wyzwalający: jeden element, który może dostać fokus (przycisk, link, input). */
	children: ReactElement<{ "aria-describedby"?: string }>;
}

/**
 * Podpowiedź pokazywana po najechaniu myszą albo po przejściu fokusem klawiatury.
 * Escape ją zamyka. Wyzwalacz dostaje `aria-describedby`, więc czytnik ekranu odczyta treść.
 */
export function Tooltip({
	content,
	description,
	side = "top",
	children,
}: TooltipProps) {
	const id = useId();
	const [open, setOpen] = useState(false);
	const rootRef = useRef<HTMLSpanElement>(null);
	const tipRef = useRef<HTMLSpanElement>(null);

	useAnchoredPopover(open, rootRef, tipRef, { side, align: "center" });

	const trigger = isValidElement(children)
		? cloneElement(children, { "aria-describedby": id })
		: children;

	return (
		<span
			ref={rootRef}
			className="relative inline-flex"
			onMouseEnter={() => setOpen(true)}
			onMouseLeave={() => setOpen(false)}
			onFocus={() => setOpen(true)}
			onBlur={() => setOpen(false)}
			onKeyDown={(event) => {
				if (event.key === "Escape") setOpen(false);
			}}
		>
			{trigger}
			<span
				ref={tipRef}
				role="tooltip"
				popover="manual"
				id={id}
				className={cn(
					tooltipVariants(),
					// Pełne zaokrąglenie nie pasuje do kilku wierszy.
					Boolean(description) &&
						"whitespace-normal rounded-xl py-2 text-left",
					!open && "hidden",
				)}
			>
				{content}
				{description && (
					<span className="mt-0.5 block max-w-54 text-[0.6875rem] font-normal leading-snug text-primary-foreground/65">
						{description}
					</span>
				)}
			</span>
		</span>
	);
}
