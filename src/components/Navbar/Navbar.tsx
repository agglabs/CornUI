import {
	useEffect,
	useRef,
	useState,
	type ElementType,
	type ReactNode,
} from "react";
import { cn } from "../../lib/cn";
import { useAppShell } from "../AppShell/context";
import { Button } from "../Button";

export interface NavbarBreadcrumb {
	label: string;
	/** Adres. Ostatni element to bieżąca strona i nie jest linkiem. */
	href?: string;
}

export interface NavbarProps {
	/** Ścieżka do bieżącej strony. W wąskim pasku widać tylko ostatni element. */
	breadcrumbs?: NavbarBreadcrumb[];
	/** Pole szukania, np. Input. W wąskim pasku otwiera je przycisk z lupą. */
	search?: ReactNode;
	/** Prawa strona: powiadomienia, menu użytkownika. */
	actions?: ReactNode;
	/** Komponent linku z routera, który przyjmuje `href`, np. `Link` z Next.js. */
	linkComponent?: ElementType;
	className?: string;
}

function Icon({ d }: { d: string }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth={2}
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
		>
			<path d={d} />
		</svg>
	);
}

/**
 * Górny pasek panelu administracyjnego. W AppShell ma też przycisk, który zwija Sidebar,
 * a na wąskim ekranie otwiera go jako menu.
 */
export function Navbar({
	breadcrumbs = [],
	search,
	actions,
	linkComponent: Link = "a",
	className,
}: NavbarProps) {
	const shell = useAppShell();
	const searchRef = useRef<HTMLDivElement>(null);
	const searchButtonRef = useRef<HTMLButtonElement>(null);
	const [searchOpen, setSearchOpen] = useState(false);

	useEffect(() => {
		if (searchOpen) searchRef.current?.querySelector("input")?.focus();
	}, [searchOpen]);

	return (
		// W AppShell liczy się szerokość całego panelu, a osobno szerokość paska.
		<div className={cn("shrink-0", !shell && "@container", className)}>
			<header className="flex flex-wrap items-center gap-x-2 gap-y-3 border-b border-border bg-background px-3 py-3 text-foreground @3xl:px-4">
				{shell && (
					<>
						<Button
							variant="ghost"
							size="icon"
							aria-label="Open menu"
							aria-haspopup="dialog"
							aria-expanded={shell.menuOpen}
							onClick={() => shell.setMenuOpen(true)}
							className="@3xl:hidden"
						>
							<Icon d="M4 9h16M4 15h16" />
						</Button>
						<Button
							variant="ghost"
							size="icon"
							aria-label="Sidebar"
							aria-expanded={!shell.collapsed}
							onClick={() => shell.setCollapsed(!shell.collapsed)}
							className="hidden text-muted-foreground @3xl:inline-flex"
						>
							<Icon d="M6 4h12a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3ZM9 4v16" />
						</Button>
					</>
				)}
				<nav
					aria-label="Breadcrumb"
					className={cn("min-w-0 flex-1", !shell && "pl-2")}
				>
					<ol className="flex items-center gap-2 text-sm">
						{breadcrumbs.map((crumb, index) => {
							const last = index === breadcrumbs.length - 1;
							return (
								<li
									key={index}
									className={cn(
										"items-center gap-2",
										last
											? "flex min-w-0"
											: "hidden shrink-0 @3xl:flex",
									)}
								>
									{last || !crumb.href ? (
										<span
											aria-current={
												last ? "page" : undefined
											}
											className={cn(
												"truncate",
												last
													? "font-medium"
													: "text-muted-foreground",
											)}
										>
											{crumb.label}
										</span>
									) : (
										<Link
											href={crumb.href}
											className="rounded text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
										>
											{crumb.label}
										</Link>
									)}
									{!last && (
										<span
											aria-hidden="true"
											className="text-muted-foreground/50"
										>
											/
										</span>
									)}
								</li>
							);
						})}
					</ol>
				</nav>
				{search && (
					<>
						<Button
							ref={searchButtonRef}
							variant="ghost"
							size="icon"
							aria-label="Search"
							aria-expanded={searchOpen}
							onClick={() => setSearchOpen(!searchOpen)}
							className="@3xl:hidden"
						>
							<Icon d="m20 20-4-4M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z" />
						</Button>
						<div
							ref={searchRef}
							onKeyDown={(event) => {
								if (event.key !== "Escape" || !searchOpen)
									return;
								event.preventDefault();
								setSearchOpen(false);
								searchButtonRef.current?.focus();
							}}
							className={cn(
								// W wąskim pasku drugi rząd, więc nie zasłania treści.
								"order-last w-full",
								"@3xl:order-none @3xl:block @3xl:w-64 @3xl:shrink-0",
								!searchOpen && "hidden",
							)}
						>
							{search}
						</div>
					</>
				)}
				{actions && (
					<div className="flex shrink-0 items-center gap-1 @3xl:gap-2">
						{actions}
					</div>
				)}
			</header>
		</div>
	);
}
