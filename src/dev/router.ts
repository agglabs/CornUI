import { useEffect, useSyncExternalStore } from "react";
import { hrefOf } from "./links";
import { pages } from "./pages";

const listeners = new Set<() => void>();
const update = () => listeners.forEach((listener) => listener());

const clean = (path: string) => path.replace(/\/$/, "") || "/";

// Stare adresy, np. cornui.dev/#button, dalej działają.
const hash = window.location.hash.slice(1);
const old = hash === "tokens" ? "theming" : hash;
if (window.location.pathname === "/" && pages.some(({ id }) => id === old))
	window.history.replaceState(null, "", hrefOf(old));

export const usePath = () =>
	useSyncExternalStore(
		(listener) => {
			listeners.add(listener);
			return () => listeners.delete(listener);
		},
		() => clean(window.location.pathname),
	);

/** Zwykłe linki do stron dokumentacji zmieniają stronę bez przeładowania. */
export function useLinks() {
	useEffect(() => {
		const onClick = (event: MouseEvent) => {
			const link = (event.target as Element).closest("a");
			if (
				!link ||
				event.defaultPrevented ||
				event.button !== 0 ||
				event.metaKey ||
				event.ctrlKey ||
				event.shiftKey ||
				event.altKey ||
				link.target === "_blank" ||
				link.origin !== window.location.origin
			)
				return;
			const path = clean(link.pathname);
			if (path === clean(window.location.pathname) && link.hash) return;
			const known =
				path === "/" || pages.some(({ id }) => hrefOf(id) === path);
			// Linki w przykładach, np. `/orders`, nigdzie nie prowadzą.
			if (link.closest("[data-preview]") || known) event.preventDefault();
			if (!known || link.closest("[data-preview]")) return;
			window.history.pushState(null, "", path + link.hash);
			update();
			if (!link.hash) window.scrollTo({ top: 0, behavior: "instant" });
		};
		document.addEventListener("click", onClick);
		window.addEventListener("popstate", update);
		return () => {
			document.removeEventListener("click", onClick);
			window.removeEventListener("popstate", update);
		};
	}, []);
}
