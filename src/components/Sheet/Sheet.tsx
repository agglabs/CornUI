import {
	useCallback,
	useEffect,
	useId,
	useRef,
	useState,
	type HTMLAttributes,
	type PointerEvent as ReactPointerEvent,
	type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { cn } from "../../lib/cn";
import { useModal } from "../../lib/useModal";
import {
	DialogClose,
	DialogContext,
	DialogDescription,
	DialogTitle,
} from "../Dialog/Dialog";

/** Czas wyjazdu w ms. Ten sam co `--animate-sheet-out` w styles.css. */
const EXIT_MS = 220;

/** Od dołu, na całą szerokość. Tak wyglądają też boczne panele na telefonie. */
const fromBottom =
	"inset-x-0 bottom-0 max-h-[88dvh] border-t [--sheet-x:0px] [--sheet-y:100%]";
/** Boczny panel od 640 px: pełna wysokość, równo z krawędzią ekranu. */
const fromSide =
	"sm:inset-y-0 sm:max-h-none sm:w-full sm:border-t-0 sm:[--sheet-y:0px]";

const sheetSides = {
	top: "inset-x-0 top-0 max-h-[88dvh] border-b pt-[env(safe-area-inset-top)] [--sheet-x:0px] [--sheet-y:-100%]",
	bottom: fromBottom,
	right: `${fromBottom} ${fromSide} sm:left-auto sm:border-l sm:[--sheet-x:100%]`,
	left: `${fromBottom} ${fromSide} sm:right-auto sm:border-r sm:[--sheet-x:-100%]`,
} as const;

/** Panel boczny, który także na telefonie wyjeżdża z boku. Zostawia tam pasek strony do zamknięcia. */
const fromSideAlways = {
	right: "inset-y-0 right-0 w-[calc(100%-3.5rem)] border-l sm:w-full [--sheet-x:100%] [--sheet-y:0px]",
	left: "inset-y-0 left-0 w-[calc(100%-3.5rem)] border-r sm:w-full [--sheet-x:-100%] [--sheet-y:0px]",
} as const;

const sheetSizes = {
	sm: "sm:max-w-sm",
	md: "sm:max-w-md",
	lg: "sm:max-w-2xl",
} as const;

export interface SheetProps {
	/** Czy panel jest otwarty. Stan trzyma rodzic. */
	open: boolean;
	/** Wywoływane przy zamknięciu (Escape, tło, przycisk, przeciągnięcie do krawędzi). */
	onOpenChange: (open: boolean) => void;
	/** Krawędź, z której panel wyjeżdża. Na telefonie `left` i `right` domyślnie wyjeżdżają z dołu. */
	side?: "top" | "right" | "bottom" | "left";
	/** Czy `left` i `right` na telefonie wyjeżdżają z dołu. Wyłącz np. dla menu. */
	bottomOnPhone?: boolean;
	/** Szerokość panelu bocznego od 640 px wzwyż. `top` i `bottom` mają zawsze całą. */
	size?: "sm" | "md" | "lg";
	/** Czy kliknięcie w tło zamyka panel. Domyślnie tak. */
	closeOnOverlayClick?: boolean;
	/** Np. własna szerokość panelu. */
	className?: string;
	children: ReactNode;
}

/**
 * Panel wysuwany z krawędzi ekranu i równo do niej przylegający. Panel z góry lub z dołu zamyka
 * też przeciągnięcie za uchwyt albo nagłówek. Fokus i klawiatura działają jak w Dialog.
 */
export function Sheet({
	open,
	onOpenChange,
	side = "right",
	bottomOnPhone = true,
	size = "md",
	closeOnOverlayClick = true,
	className,
	children,
}: SheetProps) {
	const titleId = useId();
	const descriptionId = useId();
	const panelRef = useRef<HTMLDivElement>(null);
	const handleRef = useRef<HTMLDivElement>(null);
	const drag = useRef<{
		y: number;
		lastY: number;
		time: number;
		speed: number;
	}>(undefined);
	// Po zamknięciu panel zostaje w DOM, dopóki nie wyjedzie.
	const [present, setPresent] = useState(open);
	if (open && !present) setPresent(true);

	const vertical = side === "top" || side === "bottom";
	const alwaysSide = !vertical && !bottomOnPhone;
	/** Kierunek zamykania: -1 w górę, 1 w dół. */
	const direction = side === "top" ? -1 : 1;

	const onClose = useCallback(() => onOpenChange(false), [onOpenChange]);
	useModal(open, panelRef, onClose);

	useEffect(() => {
		if (open) {
			panelRef.current?.style.removeProperty("translate");
			return;
		}
		const timer = setTimeout(() => setPresent(false), EXIT_MS);
		return () => clearTimeout(timer);
	}, [open]);

	const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
		const target = event.target as HTMLElement;
		// Bez uchwytu (panel boczny na dużym ekranie) nic się nie przeciąga.
		// Myszą tylko za uchwyt, żeby dało się zaznaczyć tekst nagłówka.
		if (
			event.button !== 0 ||
			!handleRef.current?.offsetHeight ||
			!target.closest("[data-sheet-drag]") ||
			target.closest("button, a, input") ||
			(event.pointerType === "mouse" &&
				!handleRef.current.contains(target))
		)
			return;
		event.currentTarget.setPointerCapture(event.pointerId);
		event.currentTarget.style.transition = "none";
		drag.current = {
			y: event.clientY,
			lastY: event.clientY,
			time: event.timeStamp,
			speed: 0,
		};
	};

	const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
		const state = drag.current;
		if (!state) return;
		const elapsed = event.timeStamp - state.time;
		if (elapsed > 0) state.speed = (event.clientY - state.lastY) / elapsed;
		state.lastY = event.clientY;
		state.time = event.timeStamp;
		const distance = Math.max(0, (event.clientY - state.y) * direction);
		event.currentTarget.style.translate = `0 ${distance * direction}px`;
	};

	const endDrag = (
		event: ReactPointerEvent<HTMLDivElement>,
		canClose: boolean,
	) => {
		const state = drag.current;
		if (!state) return;
		drag.current = undefined;
		const panel = event.currentTarget;
		panel.style.removeProperty("transition");
		const distance = (event.clientY - state.y) * direction;
		// Szybkie machnięcie, ale nie sprzed chwili postoju, albo ponad jedna trzecia wysokości.
		const flick =
			state.speed * direction > 0.5 && event.timeStamp - state.time < 100;
		if (
			canClose &&
			distance > 0 &&
			(flick || distance > panel.offsetHeight / 3)
		) {
			onClose();
			// Rodzic mógł nie zgodzić się na zamknięcie. Wtedy panel wraca na miejsce.
			setTimeout(() => {
				if (panel.dataset.state === "open")
					panel.style.removeProperty("translate");
			}, 50);
		} else panel.style.removeProperty("translate");
	};

	if (!present) return null;

	const handle = (
		<div
			ref={handleRef}
			data-sheet-drag
			aria-hidden="true"
			className={cn(
				"flex h-5 shrink-0 cursor-grab touch-none select-none items-center justify-center active:cursor-grabbing",
				!vertical && "sm:hidden",
			)}
		>
			<span className="h-1 w-10 rounded-full bg-foreground/25" />
		</div>
	);

	return createPortal(
		<DialogContext.Provider value={{ titleId, descriptionId, onClose }}>
			<div
				className={cn(
					"fixed inset-0 z-50 overflow-hidden",
					!open && "pointer-events-none motion-reduce:invisible",
				)}
			>
				<div
					aria-hidden="true"
					className={cn(
						"absolute inset-0 bg-overlay backdrop-blur-sm motion-reduce:animate-none",
						open ? "animate-overlay-in" : "animate-overlay-out",
					)}
					onClick={closeOnOverlayClick ? onClose : undefined}
				/>
				<div
					ref={panelRef}
					role="dialog"
					aria-modal="true"
					aria-labelledby={titleId}
					aria-describedby={descriptionId}
					tabIndex={-1}
					data-state={open ? "open" : "closed"}
					data-side={side}
					onPointerDown={onPointerDown}
					onPointerMove={onPointerMove}
					onPointerUp={(event) => endDrag(event, true)}
					onPointerCancel={(event) => endDrag(event, false)}
					className={cn(
						"group/sheet absolute flex flex-col border-border-control bg-surface text-foreground outline-none",
						"shadow-[inset_0_1px_0_rgb(255_255_255/0.08),0_32px_80px_-16px_var(--color-shadow)]",
						"transition-[translate] duration-300 ease-out motion-reduce:animate-none motion-reduce:transition-none",
						alwaysSide ? fromSideAlways[side] : sheetSides[side],
						!vertical && sheetSizes[size],
						open ? "animate-sheet-in" : "animate-sheet-out",
						className,
					)}
				>
					{side !== "top" && !alwaysSide && handle}
					{children}
					{side === "top" && handle}
				</div>
			</div>
		</DialogContext.Provider>,
		document.body,
	);
}

/** Nagłówek. Zostaje na miejscu przy przewijaniu; palcem można za niego ciągnąć. */
export function SheetHeader({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) {
	return (
		<div
			data-sheet-drag
			className={cn(
				"flex shrink-0 touch-none flex-col gap-2 pb-4 pl-6 pr-16 pt-1 max-sm:select-none sm:pt-6",
				// Pod uchwytem mniejszy odstęp niż przy samej krawędzi.
				"group-data-[side=bottom]/sheet:pt-1 group-data-[side=top]/sheet:pt-6",
				className,
			)}
			{...props}
		/>
	);
}

/** Treść. Przewija się sama, gdy jest za długa. */
export function SheetBody({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) {
	return (
		<div
			className={cn(
				"min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pb-6 pt-2",
				className,
			)}
			{...props}
		/>
	);
}

/** Stopka przyklejona do dołu. Na telefonie przyciski dzielą całą szerokość. */
export function SheetFooter({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) {
	return (
		<div
			className={cn(
				"flex shrink-0 items-center gap-2 border-t border-border px-6 pt-4 *:flex-1 sm:justify-end sm:*:flex-none",
				// Miejsce na pasek systemowy telefonu.
				"pb-[max(1rem,env(safe-area-inset-bottom))]",
				className,
			)}
			{...props}
		/>
	);
}

export const SheetTitle = DialogTitle;
export const SheetDescription = DialogDescription;
/** Przycisk zamknięcia w prawym górnym rogu. */
export const SheetClose = DialogClose;
