import { createContext, useContext } from "react";

export interface AppShellContextValue {
	/** Czy sidebar jest zwinięty do samych ikon. */
	collapsed: boolean;
	setCollapsed: (collapsed: boolean) => void;
	/** Czy na wąskim ekranie otwarte jest menu. */
	menuOpen: boolean;
	setMenuOpen: (open: boolean) => void;
	/** Bez Navbar przyciski menu i zwijania ma Sidebar. */
	hasNavbar: boolean;
}

/** Łączy Navbar z Sidebar. Poza AppShell jest pusty i oba działają osobno. */
export const AppShellContext = createContext<AppShellContextValue | null>(null);

export const useAppShell = () => useContext(AppShellContext);
