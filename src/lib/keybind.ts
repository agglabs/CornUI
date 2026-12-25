import { useEffect, useRef, useSyncExternalStore, type RefObject } from "react";

const isApple = () => /Mac|iPhone|iPad/.test(navigator.platform);
const noSubscribe = () => () => {};

/** Czy to Mac. Na serwerze zawsze nie, więc strona z SSR się nie rozjeżdża. */
export const useIsApple = () =>
	useSyncExternalStore(noSubscribe, isApple, () => false);

const modifiers = ["mod", "ctrl", "alt", "shift"];

/** Nazwy w skrócie → `event.key`. Pozostałe klawisze to po prostu ich znak. */
const eventKeys: Record<string, string> = {
	enter: "enter",
	esc: "escape",
	space: " ",
	up: "arrowup",
	down: "arrowdown",
	left: "arrowleft",
	right: "arrowright",
};

/** Znak i nazwa klawisza: zwykła i na Macu. */
const keyNames: Record<string, { text: string; name: string }> = {
	mod: { text: "Ctrl", name: "Control" },
	ctrl: { text: "Ctrl", name: "Control" },
	alt: { text: "Alt", name: "Alt" },
	shift: { text: "Shift", name: "Shift" },
	enter: { text: "↵", name: "Enter" },
	esc: { text: "Esc", name: "Escape" },
	space: { text: "Space", name: "Space" },
	backspace: { text: "⌫", name: "Backspace" },
	up: { text: "↑", name: "ArrowUp" },
	down: { text: "↓", name: "ArrowDown" },
	left: { text: "←", name: "ArrowLeft" },
	right: { text: "→", name: "ArrowRight" },
};
const appleKeyNames: typeof keyNames = {
	mod: { text: "⌘", name: "Command" },
	ctrl: { text: "⌃", name: "Control" },
	alt: { text: "⌥", name: "Option" },
	shift: { text: "⇧", name: "Shift" },
};

const split = (keybind: string) => keybind.toLowerCase().split("+");

/** Klawisze skrótu do pokazania, np. „⌘” i „K”. */
export const describeKeybind = (keybind: string, apple: boolean) =>
	split(keybind).map(
		(key) =>
			(apple && appleKeyNames[key]) ||
			keyNames[key] || {
				text: key.length === 1 ? key.toUpperCase() : key,
				name: key.length === 1 ? key.toUpperCase() : key,
			},
	);

/** Wartość `aria-keyshortcuts`, np. „Meta+K”. */
export const ariaKeybind = (keybind: string, apple: boolean) =>
	describeKeybind(keybind, apple)
		.map(({ name }) =>
			name === "Command" ? "Meta" : name === "Option" ? "Alt" : name,
		)
		.join("+");

function matches(event: KeyboardEvent, keybind: string): boolean {
	const parts = split(keybind);
	const key = parts.find((part) => !modifiers.includes(part));
	if (!key) return false;
	const apple = isApple();
	const mod = parts.includes("mod");
	if (event.metaKey !== (mod && apple)) return false;
	if (event.ctrlKey !== (parts.includes("ctrl") || (mod && !apple)))
		return false;
	if (event.altKey !== parts.includes("alt")) return false;
	// Znak taki jak „?” może wymagać Shift, zależnie od układu klawiatury.
	const isSymbol = key.length === 1 && !/[a-z0-9]/.test(key);
	if (event.shiftKey !== parts.includes("shift") && !isSymbol) return false;
	const pressed = event.key.toLowerCase();
	return (
		pressed === (eventKeys[key] ?? key) ||
		// Option na Macu albo inny alfabet zmienia znak, a klawisz jest ten sam.
		(/^[a-z]$/.test(key) &&
			!/^[a-z]$/.test(pressed) &&
			event.code === `Key${key.toUpperCase()}`)
	);
}

const typingFields =
	"textarea, select, [contenteditable]:not([contenteditable='false']), input:not([type='checkbox'], [type='radio'], [type='range'], [type='button'], [type='submit'], [type='reset'], [type='file'], [type='color'])";

/** Czy klawisz należy do miejsca, w którym jest fokus: pisanie w polu albo Enter na przycisku. */
function belongsToFocused(event: KeyboardEvent): boolean {
	if (event.metaKey || event.ctrlKey || event.altKey) return false;
	if (!(event.target instanceof Element)) return false;
	if (event.target.closest(typingFields)) return event.key !== "Escape";
	return (
		["Enter", " "].includes(event.key) &&
		event.target.closest("button, a, summary, input") !== null
	);
}

/** Czy element jest pod otwartym oknem. Bez elementu wystarczy, że jakieś okno jest otwarte. */
function isBehindModal(element: HTMLElement | null | undefined): boolean {
	const modals = document.querySelectorAll('[aria-modal="true"]');
	const top = modals[modals.length - 1];
	return top !== undefined && !(element && top.contains(element));
}

export interface Keybinding {
	keybind: string;
	onPress: () => void;
}

/** Nasłuchuje kilku skrótów naraz. `target` to element, którego dotyczą. */
export function useKeybinds(
	bindings: Keybinding[],
	target?: RefObject<HTMLElement | null>,
) {
	const latest = useRef(bindings);
	useEffect(() => {
		latest.current = bindings;
	});
	const enabled = bindings.length > 0;

	useEffect(() => {
		if (!enabled) return;
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.defaultPrevented || event.isComposing) return;
			const found = latest.current.find(({ keybind }) =>
				matches(event, keybind),
			);
			if (
				!found ||
				belongsToFocused(event) ||
				isBehindModal(target?.current)
			)
				return;
			event.preventDefault();
			if (!event.repeat) found.onPress();
		};
		document.addEventListener("keydown", onKeyDown);
		return () => document.removeEventListener("keydown", onKeyDown);
	}, [enabled, target]);
}

/**
 * Uruchamia `onPress` po naciśnięciu skrótu, np. `mod+k`. `mod` to Cmd na Macu i Ctrl gdzie indziej.
 * Zwykłe klawisze nie działają w trakcie pisania w polu, a żadne nie działają pod otwartym oknem.
 */
export function useKeybind(keybind: string | undefined, onPress: () => void) {
	useKeybinds(keybind ? [{ keybind, onPress }] : []);
}

/** Skrót, który dotyczy elementu na stronie. Ukryty albo wyłączony element go pomija. */
export function useElementKeybind<T extends HTMLElement>(
	keybind: string | undefined,
	ref: RefObject<T | null>,
	onPress: (element: T) => void,
) {
	useKeybinds(
		keybind
			? [
					{
						keybind,
						onPress: () => {
							const element = ref.current;
							if (
								element &&
								!element.matches(":disabled") &&
								element.getClientRects().length > 0
							)
								onPress(element);
						},
					},
				]
			: [],
		ref,
	);
}
