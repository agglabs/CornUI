import { useState, type ElementType, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { useAppShell } from "../AppShell/context";
import { Button } from "../Button";
import { Icon } from "../Icon";
import { Sheet, SheetTitle } from "../Sheet";
import type { SidebarAccount, SidebarSection } from "../Sidebar";
import { AccountMenu, iconFor, Sections } from "../Sidebar/Sidebar";
import { Tooltip } from "../Tooltip";

export interface RailItem {
	/** Nazwa w podpowiedzi i dla czytnika ekranu. */
	label: string;
	icon: ReactNode;
	/** Adres. Bez niego pozycja jest przyciskiem z `onSelect`. */
	href?: string;
	onSelect?: () => void;
	/** Otwarta część panelu. */
	active?: boolean;
	/** Kropka, np. przy nowych powiadomieniach. */
	dot?: boolean;
}

export interface RailSidebarProps {
	/** Znak na górze paska, najlepiej 22 px. */
	logo?: ReactNode;
	/** Główne części panelu, na górze paska. */
	rail: RailItem[];
	/** Pozycje na dole paska, np. ustawienia i powiadomienia. */
	railFooter?: RailItem[];
	/** Konto na samym dole paska. */
	account?: SidebarAccount;
	/** Nazwa otwartej części, nad menu. */
	title: string;
	/** Menu otwartej części, takie samo jak w Sidebar. */
	sections: SidebarSection[];
	/** Komponent linku, np. `Link` z routera. Dostaje `href`. */
	linkComponent?: ElementType;
	"aria-label"?: string;
	className?: string;
}

function RailButton({
	item,
	linkComponent: Link,
	onNavigate,
}: {
	item: RailItem;
	linkComponent: ElementType;
	onNavigate?: () => void;
}) {
	const className = cn(
		"relative flex size-9 cursor-pointer items-center justify-center rounded-control transition-colors [&_svg]:size-5",
		"hover:bg-foreground/5 hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary",
		item.active
			? "bg-foreground/8 text-foreground hover:bg-foreground/8"
			: "text-muted-foreground",
	);
	const content = (
		<>
			{iconFor(item.icon, item.active)}
			{item.dot && (
				<span
					aria-hidden="true"
					className="absolute right-1.5 top-1.5 size-2 rounded-full bg-primary ring-2 ring-background"
				/>
			)}
		</>
	);
	const label = item.dot ? `${item.label}, new` : item.label;
	return (
		<li>
			<Tooltip content={item.label} side="right">
				{item.href ? (
					<Link
						href={item.href}
						aria-label={label}
						aria-current={item.active ? "true" : undefined}
						onClick={() => {
							item.onSelect?.();
							onNavigate?.();
						}}
						className={className}
					>
						{content}
					</Link>
				) : (
					<button
						type="button"
						aria-label={label}
						aria-current={item.active ? "true" : undefined}
						onClick={() => {
							onNavigate?.();
							item.onSelect?.();
						}}
						className={className}
					>
						{content}
					</button>
				)}
			</Tooltip>
		</li>
	);
}

/**
 * Menu w dwóch kolumnach: wąski pasek z częściami panelu i obok menu otwartej części.
 * Menu można schować, a pasek zostaje. W AppShell na wąskim ekranie obie kolumny
 * wysuwają się z lewej jako Sheet.
 */
export function RailSidebar({
	logo,
	rail,
	railFooter,
	account,
	title,
	sections,
	linkComponent = "a",
	"aria-label": ariaLabel = "Main",
	className,
}: RailSidebarProps) {
	const shell = useAppShell();
	const [closed, setClosed] = useState(false);
	const collapsed = shell?.collapsed ?? closed;
	const setCollapsed = shell?.setCollapsed ?? setClosed;
	/** Z Navbar przyciski do menu ma Navbar. */
	const hasToggle = !shell?.hasNavbar;
	const closeMenu = () => shell?.setMenuOpen(false);

	const toggle = (
		<Button
			variant="ghost"
			size="icon"
			aria-label={collapsed ? "Show menu" : "Hide menu"}
			aria-expanded={!collapsed}
			onClick={() => setCollapsed(!collapsed)}
			className="size-8 shrink-0 text-muted-foreground [&_svg]:size-4"
		>
			<Icon strokeWidth={2} name="sidebar" />
		</Button>
	);

	const column = (phone: boolean) => {
		const onNavigate = phone ? closeMenu : undefined;
		return (
			<nav
				aria-label={ariaLabel}
				className="flex h-full w-14 shrink-0 flex-col items-center border-r border-border"
			>
				{logo && (
					<span className="flex h-14 shrink-0 items-center">
						{logo}
					</span>
				)}
				<div
					className={cn(
						"flex min-h-0 flex-1 flex-col justify-between gap-6 overflow-y-auto pb-2.5 [scrollbar-width:none]",
						!logo && "pt-2.5",
					)}
				>
					<ul className="grid gap-1">
						{!phone && hasToggle && collapsed && (
							<li className="flex justify-center pb-1">
								{toggle}
							</li>
						)}
						{/* Na telefonie zmiana części zostawia menu otwarte. */}
						{rail.map((item) => (
							<RailButton
								key={item.label}
								item={item}
								linkComponent={linkComponent}
							/>
						))}
					</ul>
					{railFooter && (
						<ul className="grid gap-1">
							{railFooter.map((item) => (
								<RailButton
									key={item.label}
									item={item}
									linkComponent={linkComponent}
									onNavigate={onNavigate}
								/>
							))}
						</ul>
					)}
				</div>
				{account && (
					<div className="flex w-full shrink-0 justify-center border-t border-border py-2.5">
						<AccountMenu
							account={account}
							variant="avatar"
							onNavigate={onNavigate}
						/>
					</div>
				)}
			</nav>
		);
	};

	const menu = (phone: boolean) => (
		<nav
			aria-label={title}
			className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2.5 pb-2.5 [scrollbar-width:none]"
		>
			<Sections
				sections={sections}
				collapsed={false}
				linkComponent={linkComponent}
				onNavigate={phone ? closeMenu : undefined}
			/>
		</nav>
	);

	return (
		<>
			{shell && hasToggle && (
				<div className="flex h-14 shrink-0 items-center gap-2 border-b border-border px-2.5 @3xl:hidden">
					<Button
						variant="ghost"
						size="icon"
						aria-label="Open menu"
						aria-haspopup="dialog"
						aria-expanded={shell.menuOpen}
						onClick={() => shell.setMenuOpen(true)}
						className="size-8 text-muted-foreground"
					>
						<Icon strokeWidth={2} name="sidebar" />
					</Button>
					<span className="truncate text-sm font-medium">{title}</span>
				</div>
			)}
			<aside
				className={cn(
					"h-full shrink-0 overflow-hidden bg-background text-foreground",
					shell ? "hidden @3xl:flex" : "flex",
					className,
				)}
			>
				{column(false)}
				<div
					className={cn(
						"overflow-hidden transition-[width,visibility] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
						// `invisible` wyłącza schowane linki z klawiatury.
						collapsed ? "invisible w-0" : "w-60",
					)}
				>
					<div className="flex h-full w-60 flex-col border-r border-border">
						<div className="flex h-14 shrink-0 items-center justify-between gap-2 pl-4.5 pr-2.5">
							<span className="truncate font-medium tracking-tight">
								{title}
							</span>
							{hasToggle && toggle}
						</div>
						{menu(false)}
					</div>
				</div>
			</aside>
			{shell && (
				<Sheet
					open={shell.menuOpen}
					onOpenChange={shell.setMenuOpen}
					side="left"
					bottomOnPhone={false}
					size="sm"
					className="bg-background pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] max-sm:max-w-80 sm:w-80"
				>
					<div className="flex min-h-0 flex-1">
						{column(true)}
						<div className="flex min-w-0 flex-1 flex-col">
							<div className="flex h-14 shrink-0 items-center justify-between gap-2 pl-4.5 pr-2.5">
								<SheetTitle className="truncate text-base font-medium tracking-tight">
									{title}
								</SheetTitle>
								<Button
									variant="ghost"
									size="icon"
									aria-label="Close"
									onClick={closeMenu}
									className="size-8 text-muted-foreground"
								>
									<Icon strokeWidth={2} name="x" />
								</Button>
							</div>
							{menu(true)}
						</div>
					</div>
				</Sheet>
			)}
		</>
	);
}
