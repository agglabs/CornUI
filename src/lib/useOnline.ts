import { useSyncExternalStore } from "react";

function subscribe(update: () => void) {
	window.addEventListener("online", update);
	window.addEventListener("offline", update);
	return () => {
		window.removeEventListener("online", update);
		window.removeEventListener("offline", update);
	};
}

/**
 * Czy przeglądarka ma połączenie z siecią. `true` nie znaczy, że działa sam internet
 * albo Twój serwer: router bez internetu też liczy się jako połączenie.
 */
export function useOnline(): boolean {
	return useSyncExternalStore(
		subscribe,
		() => navigator.onLine,
		() => true,
	);
}
