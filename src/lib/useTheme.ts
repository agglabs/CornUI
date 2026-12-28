import { useSyncExternalStore } from "react";

/** `system` to motyw ustawiony w systemie. */
export type ThemeChoice = "system" | "light" | "dark";
export type Theme = "light" | "dark";

const KEY = "theme";
/** Rok, w sekundach. */
const YEAR = 31_536_000;
const LIGHT = "(prefers-color-scheme: light)";

const listeners = new Set<() => void>();
let choice = load();
// Każde wejście na stronę przedłuża cookie o rok.
if (choice !== "dark") save(choice);

/** Wybór zapisany w cookie tej przeglądarki. Bez niego jest ciemno. */
function load(): ThemeChoice {
	try {
		const saved =
			document.cookie.match(/(?:^|; )theme=(\w+)/)?.[1] ??
			localStorage.getItem(KEY);
		if (saved === "system" || saved === "light") return saved;
	} catch {
		// Przeglądarka bez dostępu do pamięci.
	}
	return "dark";
}

/** Zapisuje wybór w cookie. Kopia w localStorage powiadamia inne karty. */
function save(next: ThemeChoice) {
	try {
		const secure = window.location.protocol === "https:" ? "; secure" : "";
		document.cookie = `${KEY}=${next}; path=/; max-age=${YEAR}; samesite=lax${secure}`;
		localStorage.setItem(KEY, next);
	} catch {
		// Wybór działa wtedy do zamknięcia strony.
	}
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
	save(next);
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
 * Ustawia `data-theme` na <html>. Wybór zostaje w cookie `theme` przez rok.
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
