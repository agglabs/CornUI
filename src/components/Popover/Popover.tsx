import {
	cloneElement,
	useEffect,
	useId,
	useRef,
	useState,
	type ReactElement,
	type ReactNode,
} from "react";
import { cn } from "../../lib/cn";
import { useAnchoredPopover } from "../../lib/useAnchoredPopover";

export interface PopoverProps {
	/** Element, który otwiera okienko, np. Button. */
	trigger: ReactElement<Record<string, unknown>>;
	/** Nazwa okienka dla czytnika ekranu. */
	"aria-label": string;
	/** Dowolna treść. Funkcja dostaje `close`, np. do przycisku „Gotowe”. */
	children: ReactNode | ((close: () => void) => ReactNode);
	/** Czy jest otwarte (tryb kontrolowany). */
	open?: boolean;
	onOpenChange?: (open: boolean) => void;
	/** Po której stronie się otwiera. Gdy brakuje miejsca, po przeciwnej. */
	side?: "top" | "bottom" | "left" | "right";
	/** Do której krawędzi przycisku jest wyrównane. */
	align?: "start" | "center" | "end";
	/** Klasy okienka, np. inna szerokość `w-96` albo brak odstępów `p-0`. */
	className?: string;
}

/**
 * Okienko z dowolną treścią przy przycisku. Fokus wchodzi do środka, Escape zamyka i oddaje go
 * przyciskowi. Zamyka je też kliknięcie obok. Do listy poleceń lepszy jest DropdownMenu.
 */
export function Popover({
	trigger,
	"aria-label": ariaLabel,
	children,
	open: openProp,
	onOpenChange,
	side = "bottom",
	align = "start",
	className,
}: PopoverProps) {
	const id = useId();
	const rootRef = useRef<HTMLSpanElement>(null);
	const panelRef = useRef<HTMLDivElement>(null);
	const triggerRef = useRef<HTMLElement | null>(null);
	const [internal, setInternal] = useState(false);
	const open = openProp ?? internal;

	const setOpen = (next: boolean) => {
		if (openProp === undefined) setInternal(next);
		onOpenChange?.(next);
	};
	const setOpenRef = useRef(setOpen);
	useEffect(() => {
		setOpenRef.current = setOpen;
	});

	useAnchoredPopover(open, rootRef, panelRef, { side, align });

	useEffect(() => {
		if (!open) return;
		panelRef.current?.focus({ preventScroll: true });
		const onPointerDown = (event: PointerEvent) => {
			if (!rootRef.current?.contains(event.target as Node))
				setOpenRef.current(false);
		};
		document.addEventListener("pointerdown", onPointerDown);
		return () => document.removeEventListener("pointerdown", onPointerDown);
	}, [open]);

	const close = () => {
		setOpen(false);
		triggerRef.current?.focus();
	};

	return (
		<span
			ref={rootRef}
			className="relative inline-flex"
			onKeyDown={(event) => {
				// Np. otwarty Select w środku sam obsłużył Escape.
				if (event.key !== "Escape" || !open || event.defaultPrevented)
					return;
				event.preventDefault();
				close();
			}}
			onBlur={(event) => {
				const next = event.relatedTarget;
				if (open && next && !rootRef.current?.contains(next))
					setOpen(false);
			}}
		>
			{cloneElement(trigger, {
				ref: triggerRef,
				"aria-haspopup": "dialog",
				"aria-expanded": open,
				"aria-controls": open ? id : undefined,
				onClick: () => (open ? close() : setOpen(true)),
			})}
			{open && (
				<div
					ref={panelRef}
					id={id}
					role="dialog"
					aria-label={ariaLabel}
					tabIndex={-1}
					popover="manual"
					className={cn(
						"fixed z-50 w-80 max-w-[calc(100vw-1rem)] overflow-y-auto rounded-panel border border-border bg-popover p-4 text-left text-sm text-foreground outline-none",
						"animate-overlay-in shadow-[0_24px_60px_-12px_var(--color-shadow)] motion-reduce:animate-none",
						className,
					)}
				>
					{typeof children === "function"
						? children(close)
						: children}
				</div>
			)}
		</span>
	);
}
