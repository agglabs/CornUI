import {
	createContext,
	useCallback,
	useContext,
	useId,
	useRef,
	type HTMLAttributes,
	type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { cn } from "../../lib/cn";
import { useModal } from "../../lib/useModal";
import { Button } from "../Button";
import { Icon } from "../Icon";
import { Sketch, type SketchName } from "../Sketch";

interface DialogContextValue {
	titleId: string;
	descriptionId: string;
	onClose: () => void;
}

/** Używa go też Sheet, dzięki czemu ma ten sam tytuł, opis i przycisk zamknięcia. */
export const DialogContext = createContext<DialogContextValue | null>(null);

function useDialogContext(component: string): DialogContextValue {
	const ctx = useContext(DialogContext);
	if (!ctx) throw new Error(`${component} musi być wewnątrz <Dialog>.`);
	return ctx;
}

const dialogSizes = {
	sm: "max-w-sm",
	md: "max-w-md",
	lg: "max-w-2xl",
} as const;

export interface DialogProps {
	/** Czy okno jest otwarte. Stan trzyma rodzic. */
	open: boolean;
	/** Wywoływane przy zamknięciu (Escape, kliknięcie w tło, przycisk zamknięcia). */
	onOpenChange: (open: boolean) => void;
	/** Czy kliknięcie w tło zamyka okno. Domyślnie tak. */
	closeOnOverlayClick?: boolean;
	/** Szerokość okna. Domyślnie md. */
	size?: "sm" | "md" | "lg";
	/** `alertdialog` dla pytań, na które trzeba odpowiedzieć. Zwykle przez ConfirmDialog. */
	role?: "dialog" | "alertdialog";
	/** Rysunek na górze. Tekst jest wtedy na środku, a przyciski mają równą szerokość. */
	sketch?: SketchName;
	children: ReactNode;
}

/**
 * Okno modalne. Renderuje się w `document.body`, blokuje przewijanie strony i trzyma fokus
 * wewnątrz okna (Tab zapętla). Escape zamyka, a po zamknięciu fokus wraca do elementu,
 * który okno otworzył.
 *
 * Z `DialogFooter` treść leży na jaśniejszej karcie, a przyciski na ramie pod nią. Długa
 * treść się przewija, a przyciski cały czas widać.
 */
export function Dialog({
	open,
	onOpenChange,
	closeOnOverlayClick = true,
	size = "md",
	role = "dialog",
	sketch,
	children,
}: DialogProps) {
	const titleId = useId();
	const descriptionId = useId();
	const panelRef = useRef<HTMLDivElement>(null);

	const onClose = useCallback(() => onOpenChange(false), [onOpenChange]);

	useModal(open, panelRef, onClose);

	if (!open) return null;

	return createPortal(
		<DialogContext.Provider value={{ titleId, descriptionId, onClose }}>
			<div className="fixed inset-0 z-50 flex items-center justify-center p-4">
				<div
					aria-hidden="true"
					className="absolute inset-0 animate-overlay-in bg-overlay backdrop-blur-sm motion-reduce:animate-none"
					onClick={closeOnOverlayClick ? onClose : undefined}
				/>
				<div
					ref={panelRef}
					role={role}
					aria-modal="true"
					aria-labelledby={titleId}
					aria-describedby={descriptionId}
					tabIndex={-1}
					data-sketch={sketch}
					className={cn(
						"group/dialog relative z-10 flex max-h-full w-full flex-col overflow-hidden rounded-panel border border-border-control bg-surface text-foreground outline-4 outline-foreground/5 has-data-dialog-footer:bg-frame has-data-dialog-footer:p-1.5",
						"animate-dialog-in shadow-[inset_0_1px_0_rgb(255_255_255/0.08),0_32px_80px_-16px_var(--color-shadow)] motion-reduce:animate-none",
						dialogSizes[size],
					)}
				>
					<div className="flex min-h-0 flex-col gap-6 overflow-x-hidden overflow-y-auto p-6 [--color-field:var(--color-raised-field)] [--color-tile:var(--color-raised-tile)] has-data-dialog-footer:rounded-[18px] has-data-dialog-footer:bg-raised has-data-dialog-footer:pb-0">
						{sketch && (
							<Sketch
								name={sketch}
								className="mx-auto h-28 shrink-0 [@media(max-height:480px)]:hidden"
							/>
						)}
						{children}
					</div>
				</div>
			</div>
		</DialogContext.Provider>,
		document.body,
	);
}

export function DialogHeader({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) {
	return (
		<div
			className={cn(
				"flex flex-col gap-2 pr-10 group-data-sketch/dialog:pr-0 group-data-sketch/dialog:text-center",
				className,
			)}
			{...props}
		/>
	);
}

export function DialogTitle({
	className,
	...props
}: HTMLAttributes<HTMLHeadingElement>) {
	const { titleId } = useDialogContext("DialogTitle");
	return (
		<h2
			id={titleId}
			className={cn(
				"text-xl font-medium leading-tight tracking-tight",
				className,
			)}
			{...props}
		/>
	);
}

export function DialogDescription({
	className,
	...props
}: HTMLAttributes<HTMLParagraphElement>) {
	const { descriptionId } = useDialogContext("DialogDescription");
	return (
		<p
			id={descriptionId}
			className={cn(
				"text-sm leading-relaxed text-muted-foreground",
				className,
			)}
			{...props}
		/>
	);
}

/** Przyciski na ramie okna: jeden jest na środku, a dwa i więcej po prawej. */
export function DialogFooter({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) {
	return (
		<div
			data-dialog-footer=""
			className={cn(
				"sticky bottom-0 z-10 -mx-6 shrink-0 bg-frame px-3 pb-2 pt-3.5 [--color-accent:var(--color-frame-button-hover)] [--color-secondary:var(--color-frame-button)]",
				// Dolne rogi karty. Cień zamalowuje to, co wystaje poza zaokrąglenie.
				"before:pointer-events-none before:absolute before:inset-x-0 before:bottom-full before:h-[18px] before:rounded-b-[18px] before:shadow-[0_6px_0_6px_var(--color-frame)]",
				"flex items-center justify-end gap-2 *:only:mx-auto sm:group-data-sketch/dialog:*:flex-1",
				className,
			)}
			{...props}
		/>
	);
}

/** Przycisk zamknięcia w prawym górnym rogu, z etykietą dla czytnika ekranu. */
export function DialogClose() {
	const { onClose } = useDialogContext("DialogClose");
	return (
		<Button
			variant="ghost"
			size="icon"
			aria-label="Close"
			onClick={onClose}
			className="absolute right-4 top-4 size-9 text-muted-foreground"
		>
			<Icon strokeWidth={2} name="x" />
		</Button>
	);
}
