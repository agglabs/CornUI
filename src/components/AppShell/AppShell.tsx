import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { AppShellContext } from "./context";

export interface AppShellProps {
	/** Zwykle `<Sidebar />`. */
	sidebar: ReactNode;
	/** Zwykle `<Navbar />`. Można pominąć, wtedy menu i zwijanie obsługuje sam Sidebar. */
	navbar?: ReactNode;
	/** Zwykle `<Footer />`. Trzyma się dołu, także gdy treści jest mało. */
	footer?: ReactNode;
	/** Czy sidebar jest zwinięty do ikon (tryb kontrolowany). */
	collapsed?: boolean;
	/** Stan na start (tryb niekontrolowany). */
	defaultCollapsed?: boolean;
	/** Np. do zapamiętania wyboru użytkownika. */
	onCollapsedChange?: (collapsed: boolean) => void;
	/** Domyślnie panel zajmuje całą wysokość okna. */
	className?: string;
	children: ReactNode;
}

/**
 * Układ panelu administracyjnego: sidebar z lewej, opcjonalny navbar u góry i przewijana treść.
 * Poniżej 768 px szerokości sidebar chowa się pod przycisk menu.
 */
export function AppShell({
	sidebar,
	navbar,
	footer,
	collapsed,
	defaultCollapsed = false,
	onCollapsedChange,
	className,
	children,
}: AppShellProps) {
	const rootRef = useRef<HTMLDivElement>(null);
	const mainRef = useRef<HTMLElement>(null);
	const [internal, setInternal] = useState(defaultCollapsed);
	const [menuOpen, setMenuOpen] = useState(false);
	const current = collapsed ?? internal;
	const hasNavbar = Boolean(navbar);

	const context = useMemo(
		() => ({
			collapsed: current,
			setCollapsed: (next: boolean) => {
				if (collapsed === undefined) setInternal(next);
				onCollapsedChange?.(next);
			},
			menuOpen,
			setMenuOpen,
			hasNavbar,
		}),
		[current, collapsed, onCollapsedChange, menuOpen, hasNavbar],
	);

	// Gdy ekran się poszerzy, sidebar wraca na miejsce, więc menu jest zbędne.
	useEffect(() => {
		if (!menuOpen || !rootRef.current) return;
		const observer = new ResizeObserver(([entry]) => {
			if (entry.contentRect.width >= 768) setMenuOpen(false);
		});
		observer.observe(rootRef.current);
		return () => observer.disconnect();
	}, [menuOpen]);

	return (
		<AppShellContext.Provider value={context}>
			<div
				ref={rootRef}
				className={cn(
					"@container relative h-[calc(100dvh-var(--banner-height,0px))] w-full overflow-hidden bg-background text-foreground",
					className,
				)}
			>
				<button
					type="button"
					onClick={() => mainRef.current?.focus()}
					className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-control focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
				>
					Skip to content
				</button>
				<div
					className={cn(
						"flex h-full",
						// Na telefonie pasek z menu z Sidebar stoi nad treścią.
						!hasNavbar && "flex-col @3xl:flex-row",
					)}
				>
					{sidebar}
					<div className="flex min-h-0 min-w-0 flex-1 flex-col">
						{navbar}
						<main
							ref={mainRef}
							tabIndex={-1}
							className="flex min-h-0 flex-1 flex-col overflow-y-auto outline-none"
						>
							<div className="flex-1 p-4 @3xl:p-6">
								{children}
							</div>
							{footer}
						</main>
					</div>
				</div>
			</div>
		</AppShellContext.Provider>
	);
}
