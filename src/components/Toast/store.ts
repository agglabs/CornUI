import { type AlertProps } from "../Alert";

export interface ToastOptions {
	/** Podaj id istniejącego toastu, żeby go podmienić, np. „Zapisuję” na „Zapisano”. */
	id?: string;
	variant?: AlertProps["variant"];
	icon?: AlertProps["icon"];
	loading?: boolean;
	/** Czas w ms. `Infinity` zostawia toast do zamknięcia. Domyślnie 4000. */
	duration?: number;
	/** Przycisk w toaście, np. „Cofnij”. Kliknięcie też go zamyka. */
	action?: { label: string; onClick: () => void };
}

export interface ToastItem extends ToastOptions {
	id: string;
	message: string;
	duration: number;
	/** Rośnie przy każdej podmianie, żeby czas liczył się od nowa. */
	version: number;
	/** Toast właśnie znika. */
	closing: boolean;
}

/** Czas animacji znikania, w ms. Taki sam jak `duration-300` w Toaster. */
const EXIT_MS = 300;

let items: ToastItem[] = [];
let counter = 0;
const listeners = new Set<() => void>();

function set(next: ToastItem[]) {
	items = next;
	for (const listener of listeners) listener();
}

export function subscribe(listener: () => void) {
	listeners.add(listener);
	return () => {
		listeners.delete(listener);
	};
}

export const getItems = () => items;

const empty: ToastItem[] = [];
export const getServerItems = () => empty;

function show(message: string, options: ToastOptions = {}): string {
	const id = options.id ?? `toast-${++counter}`;
	const previous = items.find((item) => item.id === id);
	const next: ToastItem = {
		...options,
		id,
		message,
		duration: options.duration ?? (options.loading ? Infinity : 4000),
		version: (previous?.version ?? 0) + 1,
		closing: false,
	};
	set(
		previous
			? items.map((item) => (item.id === id ? next : item))
			: [...items, next],
	);
	return id;
}

function dismiss(id?: string) {
	const matches = (item: ToastItem) => id === undefined || item.id === id;
	const closing = new Set(items.filter(matches).map((item) => item.id));
	if (closing.size === 0) return;
	set(
		items.map((item) =>
			closing.has(item.id) ? { ...item, closing: true } : item,
		),
	);
	setTimeout(() => {
		// Toast podmieniony w trakcie znikania ma już `closing: false` i zostaje.
		set(items.filter((item) => !(item.closing && closing.has(item.id))));
	}, EXIT_MS);
}

type Preset = Omit<ToastOptions, "icon" | "loading">;

/**
 * Pokazuje krótki komunikat z dowolnego miejsca w kodzie i zwraca jego id.
 * Wymaga jednego `<Toaster />` w aplikacji.
 */
export const toast = Object.assign(show, {
	success: (message: string, options?: Preset) =>
		show(message, { ...options, icon: "success" }),
	warning: (message: string, options?: Preset) =>
		show(message, { ...options, icon: "warning" }),
	error: (message: string, options?: Preset) =>
		show(message, { variant: "destructive", ...options, icon: "error" }),
	/** Zostaje na ekranie, dopóki go nie podmienisz przez `id` albo nie zamkniesz. */
	loading: (message: string, options?: Preset) =>
		show(message, { ...options, loading: true }),
	/** Zamyka jeden toast, a bez id wszystkie. */
	dismiss,
});
