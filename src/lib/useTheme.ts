import { useSyncExternalStore } from "react";

/** `system` to motyw ustawiony w systemie. */
export type ThemeChoice = "system" | "light" | "dark";
export type Theme = "light" | "dark";

const KEY = "theme";
const LIGHT = "(prefers-color-scheme: light)";

const listeners = new Set<() => void>();
let choice = load();

/** Wybór zapisany w tej przeglądarce. Bez niego jest ciemno. */
function load(): ThemeChoice {
	try {
		const saved = localStorage.getItem(KEY);
		if (saved === "system" || saved === "light") return saved;
	} catch {
		// Przeglądarka bez dostępu do pamięci.
	}
	return "dark";
}

function resolve(): Theme {
	if (choice !== "system") return choice;
	return window.matchMedia(LIGHT).matches ? "light" : "dark";
}

/** Ustawia motyw na stronie i kolor paska przeglądarki na telefonie. */
function apply() {
	const root = document.documentElement;
	root.dataset.theme = resolve();
	document
		.querySelector('meta[name="theme-color"]')
		?.setAttribute(
			"content",
			getComputedStyle(root).getPropertyValue("--color-background"),
		);
	for (const listener of listeners) listener();
}

/** Zmiana w innej karcie. */
function onStorage(event: StorageEvent) {
	if (event.key !== KEY && event.key !== null) return;
	choice = load();
	apply();
}

function setChoice(next: ThemeChoice) {
	choice = next;
	try {
		localStorage.setItem(KEY, next);
	} catch {
		// Wybór działa wtedy do zamknięcia strony.
	}
	apply();
}

function subscribe(listener: () => void) {
	if (listeners.size === 0) {
		window.matchMedia(LIGHT).addEventListener("change", apply);
		window.addEventListener("storage", onStorage);
		apply();
	}
	listeners.add(listener);
	return () => {
		listeners.delete(listener);
		if (listeners.size > 0) return;
		window.matchMedia(LIGHT).removeEventListener("change", apply);
		window.removeEventListener("storage", onStorage);
	};
}

/**
 * Jasny i ciemny motyw strony. `choice` to wybór osoby, a `theme` to motyw, który widać.
 * Ustawia `data-theme` na <html>. Wybór zostaje w przeglądarce.
 */
export function useTheme() {
	return {
		choice: useSyncExternalStore<ThemeChoice>(
			subscribe,
			() => choice,
			() => "dark",
		),
		theme: useSyncExternalStore<Theme>(subscribe, resolve, () => "dark"),
		setChoice,
	};
}
