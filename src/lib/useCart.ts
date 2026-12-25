import { useEffect, useMemo, useRef, useState } from "react";
import { roundMoney } from "./money";
import { type CartItem } from "../components/CartList";

const MAX = 99;

const clamp = (quantity: number, max = MAX) =>
	Math.min(Math.max(1, Math.round(quantity)), max);

/** Zapisany koszyk albo `undefined`, gdy jeszcze go nie było. */
function read(key: string): CartItem[] | undefined {
	try {
		const saved: unknown = JSON.parse(localStorage.getItem(key) ?? "null");
		return Array.isArray(saved) ? saved : undefined;
	} catch {
		return undefined;
	}
}

export interface CartOptions {
	/** Pod tą nazwą koszyk zostaje w przeglądarce. Bez niej znika po odświeżeniu. */
	storageKey?: string;
	defaultItems?: CartItem[];
}

/**
 * Zawartość koszyka. Zapisuj w niej tylko dane tekstowe i liczby. Ceny z przeglądarki da się
 * podmienić, więc przy płatności serwer musi policzyć je od nowa.
 */
export function useCart({ storageKey, defaultItems = [] }: CartOptions = {}) {
	const [items, setItems] = useState(defaultItems);
	const initial = useRef(items);

	// Po pierwszym rysowaniu, bo na serwerze nie ma localStorage.
	useEffect(() => {
		if (!storageKey) return;
		const saved = read(storageKey);
		if (saved) setItems(saved);
		// Zmiana w drugiej karcie.
		const sync = (event: StorageEvent) => {
			if (event.key === storageKey) setItems(read(storageKey) ?? []);
		};
		window.addEventListener("storage", sync);
		return () => window.removeEventListener("storage", sync);
	}, [storageKey]);

	useEffect(() => {
		// Początkowa zawartość nie może nadpisać zapisanej.
		if (!storageKey || items === initial.current) return;
		try {
			localStorage.setItem(storageKey, JSON.stringify(items));
		} catch {
			// Tryb prywatny albo brak miejsca: koszyk działa do odświeżenia.
		}
	}, [items, storageKey]);

	const actions = useMemo(
		() => ({
			/** Ten sam produkt zwiększa ilość. */
			add: (item: Omit<CartItem, "quantity">, quantity = 1) =>
				setItems((current) =>
					current.some(({ id }) => id === item.id)
						? current.map((entry) =>
								entry.id === item.id
									? {
											...entry,
											...item,
											quantity: clamp(
												entry.quantity + quantity,
												item.max,
											),
										}
									: entry,
							)
						: [
								...current,
								{
									...item,
									quantity: clamp(quantity, item.max),
								},
							],
				),
			setQuantity: (id: string, quantity: number) =>
				setItems((current) =>
					current.map((item) =>
						item.id === id
							? { ...item, quantity: clamp(quantity, item.max) }
							: item,
					),
				),
			remove: (id: string) =>
				setItems((current) => current.filter((item) => item.id !== id)),
			clear: () => setItems([]),
		}),
		[],
	);

	return {
		items,
		...actions,
		/** Liczba sztuk. */
		count: items.reduce((sum, item) => sum + item.quantity, 0),
		subtotal: getSubtotal(items),
	};
}

/** Suma cen bez dostawy i rabatu. */
export const getSubtotal = (items: Pick<CartItem, "price" | "quantity">[]) =>
	roundMoney(
		items.reduce((sum, item) => sum + item.price * item.quantity, 0),
	);
