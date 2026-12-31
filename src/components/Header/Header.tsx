import {
	useCallback,
	useEffect,
	useId,
	useRef,
	useState,
	type ElementType,
	type KeyboardEvent,
	type PointerEvent,
	type ReactNode,
} from "react";
import { cn } from "../../lib/cn";
import { useModal } from "../../lib/useModal";
import { Button } from "../Button";
import { DropdownMenu, type DropdownMenuItem } from "../DropdownMenu";
import { Icon } from "../Icon";
import { ScrollArrow, scrollerClass, useScrollArrows } from "../ScrollArrow";

/** Od tej szerokości headera (@2xl) widać całe menu. Węziej jest przycisk menu. */
const WIDE = 672;
/** Krótka zwłoka, żeby menu nie migało, gdy kursor tylko przejeżdża. */
const OPEN_DELAY = 100;
const CLOSE_DELAY = 200;

export interface HeaderLink {
	label: string;
	/** Adres z `https://` otwiera się w nowej karcie i ma strzałkę. */
	href: string;
}

/** Główna pozycja w menu, np. produkt. */
export interface HeaderCard {
	title: string;
	description?: string;
	/** Obrazek albo SVG. Wypełnia kafelek 128 × 128 px, na telefonie 96 × 96 px. */
	image?: ReactNode;
	/** Adres całego kafelka z obrazkiem. */
	href?: string;
	links?: HeaderLink[];
}

/** Boczna kolumna z linkami. */
export interface HeaderGroup {
	label: string;
	links: HeaderLink[];
}

export interface HeaderItem {
	label: string;
	/** Zwykły link. Pomijany, gdy pozycja ma `cards` albo `groups`. */
	href?: string;
	active?: boolean;
	cards?: HeaderCard[];
	groups?: HeaderGroup[];
}

export interface HeaderProps {
	logo: ReactNode;
	logoHref?: string;
	/** Nazwa linku z logo dla czytników ekranu. */
	logoLabel?: string;
	/** Menu po kliknięciu logo, np. kopiowanie logo. Zastępuje link `logoHref`. */
	logoItems?: DropdownMenuItem[];
	items?: HeaderItem[];
	/** Prawa strona, widoczna zawsze, np. szukanie. */
	actions?: ReactNode;
	/** Główny przycisk. Na wąskim ekranie stoi na dole menu. */
	cta?: ReactNode;
	/** Komponent linku z routera, który przyjmuje `href`, np. `Link` z Next.js. */
	linkComponent?: ElementType;
	className?: string;
}

const isExternal = (href: string) => /^https?:\/\//i.test(href);
const hasMenu = (item: HeaderItem) =>
	Boolean(item.cards?.length || item.groups?.length);

const focusRing =
	"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
const itemClass = `flex h-9 items-center gap-1.5 whitespace-nowrap rounded-control px-3 text-sm transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary @min-[58rem]:px-4`;
/** Obrót strzałek: pół obrotu z lekkim odbiciem na końcu. */
const turnClass =
	"transition-[rotate,color] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none";
const rowClass =
	"flex w-full items-center justify-between py-4 text-left font-medium focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary";

/**
 * Header strony z rozwijanym menu, przypięty na stałe do góry ekranu. Stoi pod Banner,
 * a gdy go nie ma, na samej górze.
 * Menu otwiera się po najechaniu, kliknięciu albo z klawiatury.
 */
export function Header({
	logo,
	logoHref = "/",
	logoLabel = "Home",
	logoItems,
	items = [],
	actions,
	cta,
	linkComponent: Link = "a",
	className,
}: HeaderProps) {
	const id = useId();
	const rootRef = useRef<HTMLElement>(null);
	const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
	const byHover = useRef(false);
	const [open, setOpen] = useState<number | null>(null);
	/** Menu wjeżdża tylko przy otwarciu, a nie przy przejściu między pozycjami. */
	const [entering, setEntering] = useState(false);
	const [phoneOpen, setPhoneOpen] = useState(false);
	const [section, setSection] = useState<number | null>(null);

	const navRef = useRef<HTMLUListElement>(null);
	const arrows = useScrollArrows(navRef);

	// Mierzy pasek po każdej zmianie szerokości, także gdy wczyta się font.
	useEffect(() => {
		const list = navRef.current;
		if (!list) return;
		const observer = new ResizeObserver(arrows.measure);
		observer.observe(list);
		for (const item of list.children) observer.observe(item);
		return () => observer.disconnect();
	}, [items]);

	const closePhone = useCallback(() => setPhoneOpen(false), []);
	useModal(phoneOpen, rootRef, closePhone);

	const show = (index: number | null, hover: boolean) => {
		clearTimeout(timer.current);
		byHover.current = hover;
		setEntering(open === null);
		setOpen(index);
	};
	const closeAll = () => {
		show(null, false);
		setPhoneOpen(false);
	};

	useEffect(() => () => clearTimeout(timer.current), []);

	useEffect(() => {
		if (open === null) return;
		const onPointerDown = (event: globalThis.PointerEvent) => {
			if (!rootRef.current?.contains(event.target as Node)) setOpen(null);
		};
		document.addEventListener("pointerdown", onPointerDown);
		return () => document.removeEventListener("pointerdown", onPointerDown);
	}, [open]);

	// Po zmianie szerokości otwarte menu należy do niewidocznego już układu.
	useEffect(() => {
		if ((open === null && !phoneOpen) || !rootRef.current) return;
		const observer = new ResizeObserver(([entry]) => {
			if (entry.contentRect.width >= WIDE) setPhoneOpen(false);
			else setOpen(null);
		});
		observer.observe(rootRef.current);
		return () => observer.disconnect();
	}, [open, phoneOpen]);

	const later = (action: () => void, delay: number) => {
		clearTimeout(timer.current);
		timer.current = setTimeout(action, delay);
	};
	const onItemEnter = (event: PointerEvent, index: number) => {
		if (event.pointerType !== "mouse") return;
		clearTimeout(timer.current);
		const next = hasMenu(items[index]) ? index : null;
		if (next !== open) later(() => show(next, true), OPEN_DELAY);
	};
	const onLeave = (event: PointerEvent) => {
		if (event.pointerType !== "mouse") return;
		later(() => setOpen(null), CLOSE_DELAY);
	};
	const onKeyDown = (event: KeyboardEvent) => {
		if (event.key !== "Escape" || open === null) return;
		event.preventDefault();
		document.getElementById(`${id}-item-${open}`)?.focus();
		show(null, false);
	};

	const renderLink = ({ label, href }: HeaderLink, linkClassName: string) => {
		const external = isExternal(href);
		const Tag = external ? "a" : Link;
		return (
			<Tag
				href={href}
				{...(external && { target: "_blank", rel: "noreferrer" })}
				onClick={closeAll}
				className={cn(
					"inline-flex items-center gap-1 rounded-sm transition-colors",
					focusRing,
					linkClassName,
				)}
			>
				{label}
				{external && (
					<Icon name="arrow-up-right" className="size-4 shrink-0" />
				)}
			</Tag>
		);
	};

	const renderCard = (card: HeaderCard, phone: boolean) => {
		const tile = cn(
			"block shrink-0 overflow-hidden bg-surface",
			"[&>img]:size-full [&>img]:object-cover [&>svg]:size-full",
			phone ? "size-24" : "mx-auto size-32",
		);
		return (
			<li
				key={card.title}
				className={cn(
					"min-w-0",
					phone ? "flex items-center gap-4" : "text-center",
				)}
			>
				{card.image &&
					(card.href ? (
						<Link
							href={card.href}
							onClick={closeAll}
							aria-label={card.title}
							className={cn(
								tile,
								focusRing,
								"transition-opacity hover:opacity-80",
							)}
						>
							{card.image}
						</Link>
					) : (
						<div className={tile}>{card.image}</div>
					))}
				<div className={cn("min-w-0", !phone && "mt-4")}>
					<div className="font-medium">{card.title}</div>
					{card.description && (
						<p className="mt-1 text-pretty text-sm text-muted-foreground">
							{card.description}
						</p>
					)}
					{card.links && (
						<div
							className={cn(
								"mt-1.5 flex flex-wrap gap-x-4 gap-y-1.5 text-sm",
								!phone && "justify-center",
							)}
						>
							{card.links.map((link) => (
								<span key={link.label}>
									{renderLink(
										link,
										"underline decoration-dotted underline-offset-4 hover:decoration-solid",
									)}
								</span>
							))}
						</div>
					)}
				</div>
			</li>
		);
	};

	const renderGroup = (group: HeaderGroup) => (
		<div key={group.label} className="min-w-0">
			<div className="font-medium">{group.label}</div>
			<ul className="mt-3 space-y-2.5 text-sm">
				{group.links.map((link) => (
					<li key={link.label}>
						{renderLink(
							link,
							"text-muted-foreground hover:text-foreground",
						)}
					</li>
				))}
			</ul>
		</div>
	);

	const renderPanel = (item: HeaderItem, index: number) => (
		<div
			id={`${id}-panel-${index}`}
			className={cn(
				// Cień o ogromnym zasięgu przyciemnia stronę pod menu.
				"absolute inset-x-0 top-full -z-1 cursor-default border-b border-border bg-background shadow-[0_0_0_100vmax_var(--color-overlay)]",
				"max-h-[calc(var(--viewport-height,100dvh)-4rem-var(--banner-height,0px))] overflow-y-auto",
				entering && "animate-overlay-in motion-reduce:animate-none",
			)}
		>
			<div className="mx-auto flex max-w-page gap-6 px-4 pb-10 pt-4 @4xl:gap-12 @4xl:px-6">
				{item.cards && (
					<ul
						className={cn(
							"grid flex-1 grid-cols-2 gap-x-6 gap-y-10",
							// Cztery karty mieszczą się w jednym rzędzie, więc żadna nie zostaje sama.
							item.cards.length === 4
								? "@4xl:grid-cols-4"
								: "@4xl:grid-cols-3 @4xl:gap-x-10",
						)}
					>
						{item.cards.map((card) => renderCard(card, false))}
					</ul>
				)}
				{item.groups && (
					<div
						className={cn(
							item.cards
								? "w-48 shrink-0 self-start space-y-8 border-l border-border pl-6 @4xl:w-60 @4xl:pl-12"
								: "grid flex-1 grid-cols-3 gap-10",
						)}
					>
						{item.groups.map(renderGroup)}
					</div>
				)}
			</div>
		</div>
	);

	return (
		// Puste miejsce pod headerem, żeby nie zasłaniał początku strony.
		<div className="h-16 shrink-0">
			<header
				ref={rootRef}
				onKeyDown={onKeyDown}
				onPointerLeave={onLeave}
				onBlur={(event) => {
					// Tab wyszedł poza header. Kliknięcie w tło nie ma `relatedTarget`.
					if (
						event.relatedTarget &&
						!event.currentTarget.contains(event.relatedTarget)
					)
						setOpen(null);
				}}
				className={cn(
					"@container fixed inset-x-0 top-(--banner-height,0px) z-30 text-foreground",
					className,
				)}
			>
				<div
					className={cn(
						"border-b bg-background",
						// Rozwinięte menu łączy się z headerem w całość.
						open !== null || phoneOpen
							? "border-transparent"
							: "border-border",
					)}
				>
					<div className="mx-auto flex h-[calc(4rem-1px)] max-w-page items-center gap-3 px-4 @4xl:px-6">
						<div
							className={cn(
								// Bez limitu szerokości logo w obrazku nie wchodzi na menu.
								"flex flex-1 items-center [&_img]:max-w-none",
								logoItems && "-ml-2.5",
							)}
							onPointerEnter={onLeave}
						>
							{logoItems ? (
								<DropdownMenu
									items={logoItems}
									trigger={
										<button
											type="button"
											aria-label={logoLabel}
											className={cn(
												"flex h-9 shrink-0 cursor-pointer items-center rounded-control px-2.5 transition-colors hover:bg-secondary aria-expanded:bg-secondary",
												focusRing,
											)}
										>
											{logo}
										</button>
									}
								/>
							) : (
								<Link
									href={logoHref}
									aria-label={logoLabel}
									onClick={closeAll}
									className={cn(
										"shrink-0 rounded-md",
										focusRing,
									)}
								>
									{logo}
								</Link>
							)}
						</div>
						{renderNav()}
						<div className="flex items-center justify-end gap-1 @2xl:flex-1">
							{actions}
							{cta && (
								<div className="ml-2 hidden items-center gap-2 @2xl:flex">
									{cta}
								</div>
							)}
							{(items.length > 0 || cta) && (
								<Button
									variant="ghost"
									size="icon"
									aria-label={
										phoneOpen ? "Close menu" : "Open menu"
									}
									aria-expanded={phoneOpen}
									aria-controls={
										phoneOpen ? `${id}-phone` : undefined
									}
									onClick={() => {
										setSection(null);
										setPhoneOpen(!phoneOpen);
									}}
									// Pole klikania jest większe od przycisku, żeby łatwo trafić palcem.
									className="size-8 after:absolute after:-inset-y-2 after:-left-0.5 after:-right-2 @2xl:hidden"
								>
									<Icon name={phoneOpen ? "x" : "menu"} />
								</Button>
							)}
						</div>
					</div>
				</div>
				{phoneOpen && renderPhone()}
			</header>
		</div>
	);

	function renderNav() {
		return (
			// Strzałki leżą na pasku dzięki siatce, a nie `relative`: menu ma się rozciągać na cały header.
			<nav
				aria-label="Main"
				className="hidden min-w-0 grid-cols-[minmax(0,1fr)] items-center *:[grid-area:1/1] @2xl:grid"
			>
				<ul
					ref={navRef}
					onScroll={arrows.measure}
					onPointerDown={arrows.stop}
					onWheel={arrows.stop}
					className={cn(
						scrollerClass,
						"scroll-px-14 items-center gap-px",
					)}
				>
					{items.map((item, index) => {
						const current = open === index;
						return (
							// Panel jest w tym samym <li>, więc Tab idzie prosto do niego.
							<li
								key={item.label}
								onPointerEnter={(event) =>
									onItemEnter(event, index)
								}
							>
								{hasMenu(item) ? (
									<button
										type="button"
										id={`${id}-item-${index}`}
										aria-expanded={current}
										aria-controls={
											current
												? `${id}-panel-${index}`
												: undefined
										}
										onClick={() =>
											// Pierwsze kliknięcie po najechaniu nie zamyka menu.
											show(
												current && !byHover.current
													? null
													: index,
												false,
											)
										}
										className={cn(
											itemClass,
											"cursor-pointer",
											(current || item.active) &&
												"bg-secondary",
										)}
									>
										{item.label}
										<Icon
											name="chevrons"
											className={cn(
												"-mr-0.5 size-[17px] shrink-0",
												turnClass,
												current
													? "rotate-180 text-foreground"
													: "text-muted-foreground",
											)}
										/>
									</button>
								) : (
									<Link
										href={item.href}
										aria-current={
											item.active ? "page" : undefined
										}
										onClick={closeAll}
										className={cn(
											itemClass,
											item.active && "bg-secondary",
										)}
									>
										{item.label}
									</Link>
								)}
								{current && renderPanel(item, index)}
							</li>
						);
					})}
				</ul>
				{(["start", "end"] as const).map((side) => (
					<ScrollArrow
						key={side}
						side={side}
						visible={arrows.hidden[side]}
						onClick={() =>
							arrows.scrollPage(side === "start" ? -1 : 1)
						}
						className={cn(
							"static h-full [--scroll-fade:var(--color-background)]",
							side === "end" && "justify-self-end",
						)}
					/>
				))}
			</nav>
		);
	}

	function renderPhone() {
		return (
			<div
				id={`${id}-phone`}
				className="absolute inset-x-0 top-full flex h-[calc(var(--viewport-height,100dvh)-4rem-var(--banner-height,0px))] animate-overlay-in flex-col bg-background motion-reduce:animate-none @2xl:hidden"
			>
				<nav
					aria-label="Main"
					className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4"
				>
					<ul className="divide-y divide-border">
						{items.map((item, index) => {
							const expanded = section === index;
							return (
								<li key={item.label}>
									{hasMenu(item) ? (
										<>
											<button
												type="button"
												aria-expanded={expanded}
												aria-controls={`${id}-section-${index}`}
												onClick={() =>
													setSection(
														expanded ? null : index,
													)
												}
												className={cn(
													rowClass,
													"cursor-pointer",
												)}
											>
												{item.label}
												<Icon
													name="chevron-down"
													className={cn(
														"size-4 text-muted-foreground",
														turnClass,
														expanded &&
															"rotate-180",
													)}
												/>
											</button>
											<div
												id={`${id}-section-${index}`}
												inert={!expanded}
												className={cn(
													"grid transition-[grid-template-rows] duration-250 ease-out motion-reduce:transition-none",
													expanded
														? "grid-rows-[1fr]"
														: "grid-rows-[0fr]",
												)}
											>
												<div className="min-h-0 overflow-hidden">
													<div className="space-y-7 px-0.5 pb-7 pt-1">
														{item.cards && (
															<ul className="space-y-4">
																{item.cards.map(
																	(card) =>
																		renderCard(
																			card,
																			true,
																		),
																)}
															</ul>
														)}
														{item.groups?.map(
															renderGroup,
														)}
													</div>
												</div>
											</div>
										</>
									) : (
										<Link
											href={item.href}
											aria-current={
												item.active ? "page" : undefined
											}
											onClick={closeAll}
											className={rowClass}
										>
											{item.label}
										</Link>
									)}
								</li>
							);
						})}
					</ul>
				</nav>
				{cta && (
					<div className="flex shrink-0 gap-2 border-t border-border px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 *:h-12 *:min-w-0 *:flex-1 *:text-base [&>:not(a,button)>button]:size-full [&>:not(a,button)>button]:text-base">
						{/* Duże, bo klika się je palcem. */}
						{cta}
					</div>
				)}
			</div>
		);
	}
}
