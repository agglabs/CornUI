import { useId, useState, type ElementType, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { useAppShell } from "../AppShell/context";
import {
	Sheet,
	SheetBody,
	SheetClose,
	SheetHeader,
	SheetTitle,
} from "../Sheet";
import { Tooltip } from "../Tooltip";

export interface SidebarSubItem {
	label: string;
	href: string;
	/** Bieżąca strona. */
	active?: boolean;
}

export interface SidebarItem {
	label: string;
	/** Ikona SVG. Po zwinięciu widać tylko ją. */
	icon: ReactNode;
	/** Adres. Zbędny, gdy podajesz `items`. */
	href?: string;
	/** Bieżąca strona. */
	active?: boolean;
	/** Licznik po prawej, np. liczba nowych zamówień. Po zwinięciu zostaje kropka. */
	count?: number;
	/** Podstrony rozwijane pod pozycją. */
	items?: SidebarSubItem[];
}

export interface SidebarSection {
	/** Nagłówek sekcji. */
	label?: string;
	items: SidebarItem[];
}

export interface SidebarProps {
	/** Nazwa obok logo. */
	brand: ReactNode;
	/** Mały podpis pod nazwą, np. „Admin” albo nazwa firmy. */
	caption?: ReactNode;
	/** Małe logo, 32 px. Zostaje widoczne po zwinięciu. */
	logo?: ReactNode;
	sections: SidebarSection[];
	/** Pozycje przyklejone do dołu, np. ustawienia i pomoc. */
	footerItems?: SidebarItem[];
	/** Zwinięcie do ikon. W AppShell steruje nim przycisk w Navbar. */
	collapsed?: boolean;
	/** Komponent linku z routera, który przyjmuje `href`, np. `Link` z Next.js. */
	linkComponent?: ElementType;
	/** Nazwa nawigacji dla czytnika ekranu. */
	"aria-label"?: string;
	className?: string;
}

const rowClass =
	"relative flex h-10 cursor-pointer items-center gap-3 overflow-hidden rounded-2xl px-3 text-left text-sm transition-colors hover:bg-foreground/5 hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary";

interface RowContext {
	collapsed: boolean;
	linkComponent: ElementType;
	/** Po kliknięciu linku, np. zamknięcie menu na telefonie. */
	onNavigate?: () => void;
	/** Rozwija sidebar, gdy ktoś kliknie zwiniętą grupę. */
	expand?: () => void;
}

function Row({
	item,
	collapsed,
	linkComponent: Link,
	onNavigate,
	expand,
}: RowContext & { item: SidebarItem }) {
	const id = useId();
	const hasActive = item.items?.some((sub) => sub.active) ?? false;
	// Dopóki użytkownik nie kliknie, otwarta jest grupa z bieżącą stroną.
	const [toggled, setToggled] = useState<boolean>();
	const open = !collapsed && (toggled ?? hasActive);
	const highlighted = item.active || (hasActive && !open);

	const content = (
		<>
			<span className="relative flex shrink-0 [&_svg]:size-5">
				{item.icon}
				{collapsed && Boolean(item.count) && (
					<span
						aria-hidden="true"
						className="absolute -right-0.5 -top-0.5 size-2 rounded-full bg-primary ring-2 ring-surface"
					/>
				)}
			</span>
			<span
				className={cn(
					"min-w-0 flex-1 truncate transition-opacity",
					collapsed && "opacity-0",
				)}
			>
				{item.label}
			</span>
			{!collapsed && Boolean(item.count) && (
				<span className="shrink-0 rounded-full bg-foreground/10 px-2 py-0.5 text-xs tabular-nums text-foreground">
					{item.count}
				</span>
			)}
		</>
	);
	const className = cn(
		rowClass,
		collapsed ? "w-11" : "w-full",
		highlighted
			? "bg-foreground/10 font-medium text-foreground hover:bg-foreground/10"
			: "text-muted-foreground",
		open && "text-foreground",
	);

	const control = item.items ? (
		<button
			type="button"
			aria-expanded={open}
			aria-controls={id}
			className={className}
			onClick={() => {
				setToggled(collapsed || !open);
				if (collapsed) expand?.();
			}}
		>
			{content}
			{!collapsed && (
				<svg
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth={2}
					strokeLinecap="round"
					strokeLinejoin="round"
					aria-hidden="true"
					className={cn(
						"size-4 shrink-0 transition-transform motion-reduce:transition-none",
						open && "rotate-90",
					)}
				>
					<path d="m9 6 6 6-6 6" />
				</svg>
			)}
		</button>
	) : (
		<Link
			href={item.href}
			aria-current={item.active ? "page" : undefined}
			onClick={onNavigate}
			className={className}
		>
			{content}
		</Link>
	);

	return (
		<li>
			{collapsed ? (
				<Tooltip content={item.label} side="right">
					{control}
				</Tooltip>
			) : (
				control
			)}
			{item.items && (
				<div
					id={id}
					className={cn(
						"grid transition-[grid-template-rows,visibility] duration-200 motion-reduce:transition-none",
						// `invisible` wyłącza zwinięte linki z klawiatury.
						open ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr]",
					)}
				>
					<ul className="min-h-0 overflow-hidden">
						{item.items.map((sub) => (
							<li
								key={sub.label}
								className="ml-5.5 border-l border-border pl-3 first:pt-1"
							>
								<Link
									href={sub.href}
									aria-current={
										sub.active ? "page" : undefined
									}
									onClick={onNavigate}
									className={cn(
										rowClass,
										"h-9",
										sub.active
											? "bg-foreground/10 font-medium text-foreground hover:bg-foreground/10"
											: "text-muted-foreground",
									)}
								>
									<span className="truncate">
										{sub.label}
									</span>
								</Link>
							</li>
						))}
					</ul>
				</div>
			)}
		</li>
	);
}

function Sections({
	sections,
	...row
}: RowContext & { sections: SidebarSection[] }) {
	return sections.map((section, index) => (
		<div
			key={section.label ?? index}
			className={index > 0 ? "mt-4" : undefined}
		>
			{section.label && (
				<div className="relative flex h-8 items-center px-3 text-xs text-muted-foreground">
					<span
						className={cn(
							"truncate transition-opacity",
							row.collapsed && "opacity-0",
						)}
					>
						{section.label}
					</span>
					{row.collapsed && (
						<span className="absolute inset-x-3 h-px bg-border" />
					)}
				</div>
			)}
			<ul aria-label={section.label} className="grid grid-cols-1 gap-1">
				{section.items.map((item) => (
					<Row key={item.label} item={item} {...row} />
				))}
			</ul>
		</div>
	));
}

/**
 * Boczne menu panelu. Zwija się do samych ikon z podpowiedziami, a na wąskim ekranie
 * otwiera się jako Sheet. Oboma sterują przyciski w Navbar, gdy całość jest w AppShell.
 */
export function Sidebar({
	brand,
	caption,
	logo,
	sections,
	footerItems,
	collapsed: collapsedProp,
	linkComponent = "a",
	"aria-label": ariaLabel = "Main",
	className,
}: SidebarProps) {
	const shell = useAppShell();
	const collapsed = collapsedProp ?? shell?.collapsed ?? false;

	const header = (hideBrand: boolean) => (
		<>
			{logo && (
				<span className="flex size-8 shrink-0 items-center justify-center">
					{logo}
				</span>
			)}
			<span
				className={cn(
					"flex min-w-0 flex-col gap-1 text-left leading-none transition-opacity",
					hideBrand && "opacity-0",
				)}
			>
				<span className="truncate text-base font-medium leading-none tracking-tight">
					{brand}
				</span>
				{caption && (
					<span className="truncate text-xs font-normal leading-none tracking-normal text-muted-foreground">
						{caption}
					</span>
				)}
			</span>
		</>
	);
	const row = {
		collapsed,
		linkComponent,
		expand: () => shell?.setCollapsed(false),
	};
	const mobileRow = {
		collapsed: false,
		linkComponent,
		onNavigate: () => shell?.setMenuOpen(false),
	};

	return (
		<>
			<aside
				className={cn(
					"h-full shrink-0 flex-col overflow-hidden border-r border-border bg-surface text-foreground",
					"transition-[width] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
					collapsed ? "w-[calc(4.25rem+1px)]" : "w-64",
					shell ? "hidden @3xl:flex" : "flex",
					className,
				)}
			>
				<div className="flex h-16 shrink-0 items-center gap-3 px-4.5">
					{header(collapsed)}
				</div>
				<nav
					aria-label={ariaLabel}
					className="flex min-h-0 flex-1 flex-col"
				>
					<div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-3 pb-3 [scrollbar-width:none]">
						<Sections sections={sections} {...row} />
					</div>
					{footerItems && (
						<div className="shrink-0 border-t border-border p-3">
							<Sections
								sections={[{ items: footerItems }]}
								{...row}
							/>
						</div>
					)}
				</nav>
			</aside>
			{shell && (
				<Sheet
					open={shell.menuOpen}
					onOpenChange={shell.setMenuOpen}
					side="left"
					size="sm"
				>
					<SheetHeader>
						<SheetTitle className="flex items-center gap-3">
							{header(false)}
						</SheetTitle>
					</SheetHeader>
					<SheetClose />
					<SheetBody className="px-3">
						<nav aria-label={ariaLabel}>
							<Sections
								sections={
									footerItems
										? [...sections, { items: footerItems }]
										: sections
								}
								{...mobileRow}
							/>
						</nav>
					</SheetBody>
				</Sheet>
			)}
		</>
	);
}
