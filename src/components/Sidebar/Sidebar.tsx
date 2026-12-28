import {
	cloneElement,
	isValidElement,
	useId,
	useState,
	type ElementType,
	type MouseEvent,
	type ReactNode,
} from "react";
import { cn } from "../../lib/cn";
import { useAppShell } from "../AppShell/context";
import { Avatar } from "../Avatar";
import { Button } from "../Button";
import { DropdownMenu, type DropdownMenuItem } from "../DropdownMenu";
import { Sheet, SheetTitle } from "../Sheet";
import { Tooltip } from "../Tooltip";
import { Icon, type IconProps } from "../Icon";

export interface SidebarSubItem {
	label: string;
	href: string;
	/** Ikona SVG przed tekstem. */
	icon?: ReactNode;
	/** Bieżąca strona. */
	active?: boolean;
	/** Mała etykieta po prawej, np. „New” albo „Online”. */
	badge?: ReactNode;
}

export interface SidebarItem {
	label: string;
	/** Ikona SVG. Po zwinięciu widać tylko ją. */
	icon: ReactNode;
	/** Adres. Razem z `items` kliknięcie otwiera stronę i rozwija listę. */
	href?: string;
	/** Bieżąca strona. */
	active?: boolean;
	/** Licznik po prawej, np. liczba nowych zamówień. Po zwinięciu zostaje kropka. */
	count?: number;
	/** Mała etykieta po prawej, np. „New”. Po zwinięciu zostaje kropka. */
	badge?: ReactNode;
	/** Link do innej strony. Otwiera się w nowej karcie i ma strzałkę po prawej. */
	external?: boolean;
	/** Podstrony rozwijane pod pozycją. */
	items?: SidebarSubItem[];
}

export interface SidebarSection {
	/** Nagłówek sekcji. */
	label?: string;
	items: SidebarItem[];
}

export interface SidebarAccount {
	/** Imię i nazwisko. Bez zdjęcia awatar pokazuje inicjały. */
	name: string;
	/** Drugi wiersz, np. e-mail. */
	caption?: string;
	/** Adres zdjęcia. */
	src?: string;
	/** Menu po kliknięciu, np. profil i wylogowanie. */
	items: DropdownMenuItem[];
}

export interface SidebarProps {
	/** Nazwa obok logo. Zbędna, gdy podajesz `fullLogo`. */
	brand?: ReactNode;
	/** Mały podpis pod nazwą, np. „Admin” albo nazwa firmy. */
	caption?: ReactNode;
	/** Znak w polu 32 px, najlepiej 20–24 px. Zostaje widoczny po zwinięciu. */
	logo?: ReactNode;
	/**
	 * Pełne logo ze znakiem i napisem, zamiast `logo` i `brand` w rozwiniętym sidebarze.
	 * Po zwinięciu widać samo `logo`. Znak o szerokości 22 px nie przesuwa się przy zwijaniu.
	 */
	fullLogo?: ReactNode;
	sections: SidebarSection[];
	/** Pozycje przyklejone do dołu, np. ustawienia i pomoc. */
	footerItems?: SidebarItem[];
	/** Zalogowana osoba na samym dole, z menu konta. */
	account?: SidebarAccount;
	/** Zwinięcie do ikon. W AppShell steruje nim przycisk w Navbar, a bez Navbar przycisk obok logo. */
	collapsed?: boolean;
	/** Komponent linku z routera, który przyjmuje `href`, np. `Link` z Next.js. */
	linkComponent?: ElementType;
	/** Nazwa nawigacji dla czytnika ekranu. */
	"aria-label"?: string;
	className?: string;
}

/** Niski wiersz pod mysz, wyższy pod palec. */
const rowClass =
	"relative flex h-8 cursor-pointer items-center gap-2.5 overflow-hidden rounded-control px-2 text-left text-sm pointer-coarse:h-10 transition-colors hover:bg-foreground/5 hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary";

function RowBadge({ children }: { children: ReactNode }) {
	return (
		<span className="shrink-0 rounded-full bg-foreground/10 px-2 text-xs font-normal leading-5 tabular-nums text-foreground">
			{children}
		</span>
	);
}

const hasBadge = (badge: ReactNode) =>
	badge !== undefined && badge !== null && badge !== false && badge !== "";

/** Bieżąca strona ma pełną ikonę. Działa z ikonami z `Icon`, inne zostają bez zmian. */
export const iconFor = (icon: ReactNode, active?: boolean) =>
	active && isValidElement<IconProps>(icon) && icon.type === Icon
		? cloneElement(icon, { variant: "fill" })
		: icon;

interface RowContext {
	collapsed: boolean;
	/** Ikony 20 px i wyższe wiersze, takie jak w wąskim pasku RailSidebar. */
	large?: boolean;
	linkComponent: ElementType;
	/** Po kliknięciu linku, np. zamknięcie menu na telefonie. */
	onNavigate?: () => void;
	/** Rozwija sidebar, gdy ktoś kliknie zwiniętą grupę. */
	expand?: () => void;
}

function Row({
	item,
	collapsed,
	large,
	linkComponent: Link,
	onNavigate,
	expand,
}: RowContext & { item: SidebarItem }) {
	const id = useId();
	const hasActive = item.items?.some((sub) => sub.active) ?? false;
	// Dopóki użytkownik nie kliknie, otwarta jest grupa z bieżącą stroną.
	const [toggled, setToggled] = useState<boolean>();
	const open = !collapsed && (toggled ?? (hasActive || Boolean(item.active)));
	const highlighted = item.active || (hasActive && !open);

	const content = (
		<>
			<span
				className={cn(
					"relative flex shrink-0",
					large ? "[&_svg]:size-5" : "[&_svg]:size-4",
				)}
			>
				{iconFor(item.icon, item.active || hasActive)}
				{collapsed && (Boolean(item.count) || hasBadge(item.badge)) && (
					<span
						aria-hidden="true"
						className="absolute -right-0.5 -top-0.5 size-1.5 rounded-full bg-primary ring-2 ring-background"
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
				<span className="shrink-0 text-xs tabular-nums text-muted-foreground">
					{item.count}
				</span>
			)}
			{!collapsed && hasBadge(item.badge) && (
				<RowBadge>{item.badge}</RowBadge>
			)}
		</>
	);
	const className = cn(
		rowClass,
		large && "h-9",
		collapsed ? (large ? "w-9 pointer-coarse:h-9" : "w-8") : "w-full",
		highlighted
			? "bg-foreground/8 font-medium text-foreground hover:bg-foreground/8"
			: "text-muted-foreground",
		open && "text-foreground",
	);

	const chevron = !collapsed && (
		<Icon
			strokeWidth={2}
			name="chevron-right"
			className={cn(
				"size-3.5 shrink-0 transition-transform motion-reduce:transition-none",
				open && "rotate-90",
			)}
		/>
	);

	const control =
		item.items && item.href ? (
			<Link
				href={item.href}
				aria-current={item.active ? "page" : undefined}
				aria-expanded={open}
				aria-controls={id}
				onClick={(event: MouseEvent) => {
					// Na otwartej stronie kliknięcie tylko zwija i rozwija listę.
					if (item.active && !collapsed) event.preventDefault();
					setToggled(collapsed || !item.active || !open);
				}}
				className={className}
			>
				{content}
				{chevron}
			</Link>
		) : item.items ? (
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
				{chevron}
			</button>
		) : (
			<Link
				href={item.href}
				aria-current={item.active ? "page" : undefined}
				{...(item.external && { target: "_blank", rel: "noreferrer" })}
				onClick={onNavigate}
				className={className}
			>
				{content}
				{!collapsed && item.external && (
					<Icon
						strokeWidth={2}
						name="arrow-up-right"
						className="size-3.5 shrink-0"
					/>
				)}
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
					<div className="min-h-0 overflow-hidden">
						<ul
							className={cn(
								"mt-0.5 grid grid-cols-1 gap-0.5 border-l border-border pl-2.5",
								large ? "ml-4.5" : "ml-4",
							)}
						>
							{item.items.map((sub) => (
								<li key={sub.href}>
									<Link
										href={sub.href}
										aria-current={
											sub.active ? "page" : undefined
										}
										onClick={onNavigate}
										className={cn(
											rowClass,
											large && "h-9",
											sub.active
												? "bg-foreground/8 font-medium text-foreground hover:bg-foreground/8"
												: "text-muted-foreground",
										)}
									>
										{sub.icon && (
											<span
												className={cn(
													"flex shrink-0",
													large
														? "[&_svg]:size-5"
														: "[&_svg]:size-4",
												)}
											>
												{iconFor(sub.icon, sub.active)}
											</span>
										)}
										<span className="min-w-0 flex-1 truncate">
											{sub.label}
										</span>
										{hasBadge(sub.badge) && (
											<RowBadge>{sub.badge}</RowBadge>
										)}
									</Link>
								</li>
							))}
						</ul>
					</div>
				</div>
			)}
		</li>
	);
}

export function Sections({
	sections,
	...row
}: RowContext & { sections: SidebarSection[] }) {
	return sections.map((section, index) => (
		<div
			key={section.label ?? index}
			className={cn(
				"transition-[margin] duration-200 motion-reduce:transition-none",
				// W zwiniętym menu odstęp daje sama linia, po równo z obu stron.
				index > 0 && !(row.collapsed && section.label) && "mt-4",
			)}
		>
			{section.label && (
				<div
					className={cn(
						"relative flex items-center px-2 text-xs text-muted-foreground",
						"transition-[height] duration-200 motion-reduce:transition-none",
						!row.collapsed && "h-7",
						row.collapsed && (index > 0 ? "h-[21px]" : "h-0"),
					)}
				>
					<span
						className={cn(
							"truncate transition-opacity",
							row.collapsed && "opacity-0",
						)}
					>
						{section.label}
					</span>
					{row.collapsed && index > 0 && (
						<span className="absolute inset-x-2 h-px bg-border" />
					)}
				</div>
			)}
			<ul aria-label={section.label} className="grid grid-cols-1 gap-0.5">
				{section.items.map((item) => (
					<Row key={item.label} item={item} {...row} />
				))}
			</ul>
		</div>
	));
}

export function AccountMenu({
	account,
	variant,
	onNavigate,
}: {
	account: SidebarAccount;
	/** `row` na dole menu, `avatar` w zwiniętym sidebarze, `bar` w górnym pasku na telefonie. */
	variant: "row" | "avatar" | "bar";
	onNavigate?: () => void;
}) {
	const bar = variant === "bar";
	const avatar = <Avatar name={account.name} src={account.src} size="sm" />;
	const text = (
		<span
			className={cn("flex min-w-0 flex-1 flex-col", bar && "text-right")}
		>
			<span className="truncate font-medium leading-tight">
				{account.name}
			</span>
			{account.caption && (
				<span className="truncate text-xs leading-tight text-muted-foreground">
					{account.caption}
				</span>
			)}
		</span>
	);
	return (
		<DropdownMenu
			align={bar ? "end" : "start"}
			items={account.items.map((item) => ({
				...item,
				onSelect: () => {
					onNavigate?.();
					item.onSelect?.();
				},
			}))}
			trigger={
				<button
					type="button"
					aria-label={`Account: ${account.name}`}
					className={cn(
						rowClass,
						// Awatar ma z każdej strony ten sam odstęp, 4 px.
						"text-foreground",
						variant === "avatar" && "w-8 px-0 pointer-coarse:h-8",
						variant === "row" && "h-10 w-full pl-1 pr-3",
						bar && "h-10 max-w-full pl-4 pr-1",
					)}
				>
					{bar && text}
					{avatar}
					{variant === "row" && (
						<>
							{text}
							<Icon
								strokeWidth={2}
								name="chevrons"
								className="size-3.5 shrink-0 text-muted-foreground"
							/>
						</>
					)}
				</button>
			}
		/>
	);
}

/**
 * Boczne menu panelu. Zwija się do samych ikon z podpowiedziami, a na wąskim ekranie
 * wysuwa się z lewej jako Sheet. W AppShell sterują tym przyciski w Navbar, a gdy go nie ma,
 * przycisk obok logo, a na telefonie mały pasek z przyciskiem menu i kontem.
 */
export function Sidebar({
	brand,
	caption,
	logo,
	fullLogo,
	sections,
	footerItems,
	account,
	collapsed: collapsedProp,
	linkComponent = "a",
	"aria-label": ariaLabel = "Main",
	className,
}: SidebarProps) {
	const shell = useAppShell();
	const collapsed = collapsedProp ?? shell?.collapsed ?? false;
	/** Bez Navbar sidebar sam ma przyciski do zwijania i otwierania menu. */
	const standalone = shell !== null && !shell.hasNavbar;

	const header = (hideBrand: boolean) =>
		fullLogo && !(hideBrand && logo) ? (
			<span className="flex min-w-0 shrink-0 pl-1.25">{fullLogo}</span>
		) : (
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
					<span className="truncate text-sm font-medium leading-none tracking-tight">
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
			{standalone && (
				<div className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-border px-2.5 @3xl:hidden">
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
					{account && (
						<div className="flex min-w-0 max-w-64 justify-end *:min-w-0">
							<AccountMenu account={account} variant="bar" />
						</div>
					)}
				</div>
			)}
			<aside
				className={cn(
					"h-full shrink-0 flex-col overflow-hidden border-r border-border bg-background text-foreground",
					"transition-[width] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
					collapsed ? "w-[calc(3.25rem+1px)]" : "w-60",
					shell ? "hidden @3xl:flex" : "flex",
					className,
				)}
			>
				<div
					className={cn(
						"relative shrink-0 transition-[height] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
						standalone && collapsed
							? "h-[calc(5.875rem+1px)] border-b border-border"
							: "h-14",
					)}
				>
					<div
						className={cn(
							"flex h-14 items-center gap-1.5 px-2.5",
							standalone && "pr-12",
						)}
					>
						{header(collapsed)}
					</div>
					{standalone && (
						<Button
							variant="ghost"
							size="icon"
							aria-label="Sidebar"
							aria-expanded={!collapsed}
							onClick={() => shell.setCollapsed(!collapsed)}
							className={cn(
								"absolute size-8 text-muted-foreground [&_svg]:size-4",
								collapsed
									? "left-2.5 top-13"
									: "right-2.5 top-3",
							)}
						>
							<Icon strokeWidth={2} name="sidebar" />
						</Button>
					)}
				</div>
				<nav
					aria-label={ariaLabel}
					className="flex min-h-0 flex-1 flex-col"
				>
					<div
						className={cn(
							"min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-2.5 pb-2.5 [scrollbar-width:none]",
							standalone && collapsed && "pt-2.5",
						)}
					>
						<Sections sections={sections} {...row} />
					</div>
					{footerItems && (
						<div className="shrink-0 border-t border-border p-2.5">
							<Sections
								sections={[{ items: footerItems }]}
								{...row}
							/>
						</div>
					)}
				</nav>
				{account && (
					<div className="grid shrink-0 grid-cols-1 border-t border-border p-2.5">
						<AccountMenu
							account={account}
							variant={collapsed ? "avatar" : "row"}
						/>
					</div>
				)}
			</aside>
			{shell && (
				<Sheet
					open={shell.menuOpen}
					onOpenChange={shell.setMenuOpen}
					side="left"
					bottomOnPhone={false}
					size="sm"
					className="bg-background max-sm:max-w-80 sm:w-72 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]"
				>
					<div className="flex h-14 shrink-0 items-center gap-1.5 border-b border-border px-2.5">
						<SheetTitle className="flex min-w-0 flex-1 items-center gap-1.5">
							{header(false)}
						</SheetTitle>
						<Button
							variant="ghost"
							size="icon"
							aria-label="Close"
							onClick={() => shell.setMenuOpen(false)}
							className="size-8 text-muted-foreground"
						>
							<Icon strokeWidth={2} name="x" />
						</Button>
					</div>
					<nav
						aria-label={ariaLabel}
						className="flex min-h-0 flex-1 flex-col"
					>
						<div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-2.5">
							<Sections sections={sections} {...mobileRow} />
						</div>
						{footerItems && (
							<div className="shrink-0 border-t border-border p-2.5">
								<Sections
									sections={[{ items: footerItems }]}
									{...mobileRow}
								/>
							</div>
						)}
					</nav>
					{account && (
						<div className="grid shrink-0 grid-cols-1 border-t border-border p-2.5">
							<AccountMenu
								account={account}
								variant="row"
								onNavigate={mobileRow.onNavigate}
							/>
						</div>
					)}
				</Sheet>
			)}
		</>
	);
}
