import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "../Button";
import {
	Dialog,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "../Dialog";
import { type SketchName } from "../Sketch";

export interface ConfirmDialogProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	/** Pytanie, np. „Delete 3 orders?”. */
	title: ReactNode;
	/** Co się stanie i czy da się to cofnąć. */
	description?: ReactNode;
	/** Nazwa akcji, np. „Delete”. Jest jaśniejsza niż „OK”. */
	confirmLabel?: string;
	cancelLabel?: string;
	/** Czerwony przycisk dla akcji, których nie da się cofnąć. */
	destructive?: boolean;
	/** Może zwrócić Promise: okno pokazuje wtedy ładowanie i zamyka się po sukcesie. */
	onConfirm: () => unknown;
	/** Komunikat, gdy `onConfirm` się nie uda. Okno zostaje otwarte. */
	errorMessage?: ReactNode;
	/** Rysunek nad pytaniem. Najlepiej tylko przy ważnych pytaniach. */
	sketch?: SketchName;
	/** Dodatkowa treść, np. lista usuwanych rzeczy. */
	children?: ReactNode;
}

/**
 * Pytanie przed ważną akcją. Fokus zaczyna na przycisku anulowania, a kliknięcie w tło
 * nie zamyka okna, więc trudno coś potwierdzić albo odrzucić przez przypadek.
 */
export function ConfirmDialog({
	open,
	onOpenChange,
	title,
	description,
	confirmLabel = "Confirm",
	cancelLabel = "Cancel",
	destructive = false,
	onConfirm,
	errorMessage = "Something went wrong. Try again.",
	sketch,
	children,
}: ConfirmDialogProps) {
	const cancelRef = useRef<HTMLButtonElement>(null);
	const [pending, setPending] = useState(false);
	const [failed, setFailed] = useState(false);

	// Po każdym otwarciu i po nieudanej próbie, bo zablokowany przycisk gubi fokus.
	useEffect(() => {
		if (open && !pending) cancelRef.current?.focus();
	}, [open, pending]);

	const close = () => {
		if (pending) return;
		setFailed(false);
		onOpenChange(false);
	};

	const confirm = async () => {
		setPending(true);
		setFailed(false);
		try {
			await onConfirm();
			onOpenChange(false);
		} catch {
			setFailed(true);
		} finally {
			setPending(false);
		}
	};

	return (
		<Dialog
			open={open}
			onOpenChange={close}
			closeOnOverlayClick={false}
			role="alertdialog"
			size="sm"
			sketch={sketch}
		>
			<DialogHeader className="pr-0">
				<DialogTitle>{title}</DialogTitle>
				{description && (
					<DialogDescription>{description}</DialogDescription>
				)}
			</DialogHeader>
			{children}
			{failed && (
				<p role="alert" className="text-sm text-destructive-text">
					{errorMessage}
				</p>
			)}
			<DialogFooter className="flex-col-reverse items-stretch sm:flex-row sm:items-center">
				<Button
					ref={cancelRef}
					variant="secondary"
					disabled={pending}
					onClick={close}
				>
					{cancelLabel}
				</Button>
				<Button
					variant={destructive ? "destructive" : "primary"}
					loading={pending}
					onClick={confirm}
				>
					{confirmLabel}
				</Button>
			</DialogFooter>
		</Dialog>
	);
}
