import { useEffect, useRef, type RefObject } from "react";

const FOCUSABLE =
	'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]';

function getFocusable(root: HTMLElement): HTMLElement[] {
	return Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
		(element) =>
			element.tabIndex >= 0 && element.getClientRects().length > 0,
	);
}

/** Otwarte okna, od najniższego. Klawisze obsługuje tylko to na wierzchu. */
const stack: symbol[] = [];

/**
 * Wspólne zachowanie Dialog i Sheet: blokuje przewijanie strony, trzyma fokus w oknie,
 * zaczyna od elementu z `data-autofocus`, zamyka na Escape, a po zamknięciu oddaje fokus elementowi, który okno otworzył.
 */
export function useModal(
	open: boolean,
	panelRef: RefObject<HTMLElement | null>,
	onClose: () => void,
) {
	const onCloseRef = useRef(onClose);
	useEffect(() => {
		onCloseRef.current = onClose;
	});

	useEffect(() => {
		if (!open) return;
		const key = Symbol();
		stack.push(key);
		const returnFocus = document.activeElement as HTMLElement | null;
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		const start =
			panelRef.current?.querySelector<HTMLElement>("[data-autofocus]") ??
			panelRef.current;
		start?.focus({ preventScroll: true });

		const onKeyDown = (event: KeyboardEvent) => {
			const panel = panelRef.current;
			// `defaultPrevented`: np. otwarty Select w oknie sam obsłużył Escape.
			if (
				event.defaultPrevented ||
				!panel ||
				stack[stack.length - 1] !== key
			)
				return;
			if (event.key === "Escape") {
				event.preventDefault();
				onCloseRef.current();
				return;
			}
			if (event.key !== "Tab") return;
			const items = getFocusable(panel);
			if (items.length === 0) {
				event.preventDefault();
				return;
			}
			const first = items[0];
			const last = items[items.length - 1];
			const active = document.activeElement;
			const outside = !panel.contains(active);
			if (
				event.shiftKey &&
				(outside || active === first || active === panel)
			) {
				event.preventDefault();
				last.focus();
			} else if (!event.shiftKey && (outside || active === last)) {
				event.preventDefault();
				first.focus();
			}
		};
		document.addEventListener("keydown", onKeyDown);
		return () => {
			document.removeEventListener("keydown", onKeyDown);
			stack.splice(stack.indexOf(key), 1);
			document.body.style.overflow = previousOverflow;
			// Bez przewijania: link z menu mógł właśnie przenieść stronę w inne miejsce.
			returnFocus?.focus({ preventScroll: true });
		};
	}, [open, panelRef]);
}
