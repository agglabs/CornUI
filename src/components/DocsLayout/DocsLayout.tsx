import {
	useEffect,
	useId,
	useRef,
	useState,
	type ElementType,
	type ReactNode,
} from "react";
import { cn } from "../../lib/cn";
import { normalize } from "../../lib/normalize";
import { textClass } from "../../lib/textClass";
import { Button } from "../Button";
import { CommandMenu } from "../CommandMenu";
import { Icon } from "../Icon";
import { Kbd } from "../Kbd";
import {
	Sheet,
	SheetBody,
	SheetClose,
	SheetHeader,
	SheetTitle,
} from "../Sheet";
import { TableOfContents, type TocItem } from "../TableOfContents";

export interface DocsLink {
	label: string;
	href: string;
	/** Jedno zdanie pod tytułem strony i w wyszukiwarce. */
	description?: string;
	/** Inne słowa, po których można ją znaleźć. */
	keywords?: string[];
}

/** Kategoria w grupie. W menu rozwija się po kliknięciu. */
export interface DocsFolder {
	label: string;
	items: DocsLink[];
}

export interface DocsGroup {
	title: string;
	/** Strony, a dla dużej grupy także kategorie ze stronami. */
	items: (DocsLink | DocsFolder)[];
}

export interface DocsLayoutProps {
	/** Strony w menu. Z ich kolejności są też „Previous” i „Next”. */
	groups: DocsGroup[];
	/** Adres otwartej strony, ten sam co jej `href`. */
	current: string;
	/** Treść strony. Nagłówki z `DocsHeading` same trafiają do spisu. */
	children: ReactNode;
	/** Przyciski pod tytułem, np. `AskAi`. */
	actions?: ReactNode;
	/** Spis nagłówków po prawej. */
	toc?: boolean;
	/** Skrót wyszukiwarki. `null` go wyłącza. */
	searchKeybind?: string | null;
	/** Ile miejsca u góry zajmuje przyklejony nagłówek. Domyślnie tyle, co Header z Bannerem. */
	top?: string;
	/** Komponent linku z routera, który przyjmuje `href`. */
	linkComponent?: ElementType;
	className?: string;
}

const focusClass =
	"focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary";

const isFolder = (item: DocsLink | DocsFolder): item is DocsFolder =>
	"items" in item;

const linksOf = ({ items }: DocsGroup): DocsLink[] =>
	items.flatMap((item) => (isFolder(item) ? item.items : item));

const rowClass =
	"flex min-h-8 w-full items-center rounded-control px-3 py-1.5 text-left text-muted-foreground transition-colors hover:text-foreground pointer-coarse:min-h-10";

/** Kategoria, która zaczyna rozwinięta, gdy jest w niej otwarta strona. */
function DocsNavFolder({
	label,
	hasCurrent,
	children,
}: {
	label: string;
	hasCurrent: boolean;
	children: ReactNode;
}) {
	const id = useId();
	const [open, setOpen] = useState(hasCurrent);
	const [had, setHad] = useState(hasCurrent);
	// Przejście na stronę z tej kategorii, np. z wyszukiwarki, też ją otwiera.
	if (had !== hasCurrent) {
		setHad(hasCurrent);
		if (hasCurrent) setOpen(true);
	}

	return (
		<li>
			<button
				type="button"
				aria-expanded={open}
				aria-controls={id}
				onClick={() => setOpen(!open)}
				className={cn(
					rowClass,
					"cursor-pointer justify-between gap-2",
					hasCurrent && "text-foreground",
					focusClass,
				)}
			>
				{label}
				<Icon
					strokeWidth={2}
					name="chevron-right"
					className={cn(
						"size-3.5 shrink-0 transition-transform motion-reduce:transition-none",
						open && "rotate-90",
					)}
				/>
			</button>
			<div
				id={id}
				className={cn(
					"grid transition-[grid-template-rows,visibility] duration-200 motion-reduce:transition-none",
					// `invisible` wyłącza zwinięte linki z klawiatury.
					open ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr]",
				)}
			>
				<ul
					aria-label={label}
					className="ml-3 min-h-0 overflow-hidden border-l border-border pl-1.5"
				>
					{children}
				</ul>
			</div>
		</li>
	);
}

/** Przewija samą listę, bez strony, tak żeby było widać otwartą pozycję. */
function showCurrent(nav: HTMLElement) {
	const link = nav.querySelector('[aria-current="page"]');
	let box = nav.parentElement;
	while (box && !/auto|scroll/.test(getComputedStyle(box).overflowY))
		box = box.parentElement;
	if (!link || !box || box === document.documentElement) return;
	const row = link.getBoundingClientRect();
	const view = box.getBoundingClientRect();
	const margin = 32;
	if (row.top >= view.top + margin && row.bottom <= view.bottom - margin)
		return;
	box.scrollTop +=
		row.top + row.height / 2 - (view.top + box.clientHeight / 2);
}

function DocsNav({
	groups,
	current,
	linkComponent: Link = "a",
	onSelect,
}: Pick<DocsLayoutProps, "groups" | "current" | "linkComponent"> & {
	onSelect?: () => void;
}) {
	const ref = useRef<HTMLDivElement>(null);
	useEffect(() => {
		const nav = ref.current;
		if (!nav) return;
		showCurrent(nav);
		// Drugi raz, gdy kategoria się rozwinie: wcześniej lista jest za krótka.
		const timer = setTimeout(() => showCurrent(nav), 250);
		return () => clearTimeout(timer);
	}, [current]);

	const row = ({ label, href }: DocsLink) => (
		<li key={href} data-docs-href={href}>
			<Link
				href={href}
				aria-current={href === current ? "page" : undefined}
				onClick={onSelect}
				className={cn(
					rowClass,
					"aria-[current=page]:bg-accent aria-[current=page]:text-foreground",
					focusClass,
				)}
			>
				{label}
			</Link>
		</li>
	);

	return (
		<div ref={ref} className="space-y-6 text-sm">
			{groups.map(({ title, items }) => (
				<div key={title}>
					<div className="mb-1 px-3 font-medium">{title}</div>
					<ul aria-label={title}>
						{items.map((item) =>
							isFolder(item) ? (
								<DocsNavFolder
									key={item.label}
									label={item.label}
									hasCurrent={item.items.some(
										({ href }) => href === current,
									)}
								>
									{item.items.map(row)}
								</DocsNavFolder>
							) : (
								row(item)
							),
						)}
					</ul>
				</div>
			))}
		</div>
	);
}

/** Strona dokumentacji: menu po lewej, treść i spis nagłówków po prawej. */
export function DocsLayout({
	groups,
	current,
	children,
	actions,
	toc = true,
	searchKeybind = "mod+k",
	top = "calc(4rem + var(--banner-height, 0px))",
	linkComponent: Link = "a",
	className,
}: DocsLayoutProps) {
	const navRef = useRef<HTMLElement>(null);
	const contentRef = useRef<HTMLDivElement>(null);
	const [menuOpen, setMenuOpen] = useState(false);
	const [searchOpen, setSearchOpen] = useState(false);
	const [headings, setHeadings] = useState<TocItem[]>([]);

	const links = groups.flatMap(linksOf);
	const index = links.findIndex(({ href }) => href === current);
	const page = links[index];
	const group = groups.find((other) => linksOf(other).includes(page));
	const folder = group?.items
		.filter(isFolder)
		.find(({ items }) => items.includes(page));
	const previous = links[index - 1];
	const next = index >= 0 ? links[index + 1] : undefined;

	// Po każdej zmianie treści. Bez różnicy w nagłówkach nic się nie przerysowuje.
	useEffect(() => {
		const found = Array.from(
			contentRef.current?.querySelectorAll<HTMLElement>(
				"h2[id], h3[id]",
			) ?? [],
		)
			// Bez nagłówków z przykładu, który sam jest dokumentacją.
			.filter(
				(heading) =>
					heading.closest("[data-docs]") ===
					contentRef.current?.closest("[data-docs]"),
			)
			.map((heading): TocItem => ({
				id: heading.id,
				label: heading.textContent ?? "",
				level: heading.tagName === "H3" ? 3 : 2,
			}));
		setHeadings((before) =>
			JSON.stringify(before) === JSON.stringify(found) ? before : found,
		);
	});

	/** Klika link w menu, więc działa z każdym routerem. */
	const open = (href: string) => {
		const items =
			navRef.current?.querySelectorAll<HTMLElement>("[data-docs-href]");
		Array.from(items ?? [])
			.find((item) => item.dataset.docsHref === href)
			?.querySelector("a")
			?.click();
	};

	const neighbour = (link: DocsLink, side: "Previous" | "Next") => (
		<Link
			href={link.href}
			className={cn(
				"group/next flex min-w-0 flex-1 flex-col gap-1 rounded-panel border border-border px-5 py-4 text-sm transition-colors hover:border-border-control hover:bg-surface",
				side === "Next" && "items-end text-right",
				focusClass,
			)}
		>
			<span className="flex items-center gap-1 text-muted-foreground">
				{side === "Previous" && (
					<Icon name="chevron-left" className="size-4" />
				)}
				{side}
				{side === "Next" && (
					<Icon name="chevron-right" className="size-4" />
				)}
			</span>
			<span className="max-w-full truncate font-medium text-foreground">
				{link.label}
			</span>
		</Link>
	);

	return (
		<div
			data-docs=""
			className={cn("@container w-full text-foreground", className)}
			style={{ ["--docs-top" as string]: top }}
		>
			<CommandMenu
				open={searchOpen}
				onOpenChange={setSearchOpen}
				keybind={searchKeybind}
				placeholder="Search the docs…"
				aria-label="Search the docs"
				items={groups.flatMap((group) =>
					linksOf(group).map(
						({ href, label, description, keywords }) => ({
							id: href,
							label,
							description,
							keywords,
							group: group.title,
							onSelect: () => open(href),
						}),
					),
				)}
			/>
			<div className="sticky top-(--docs-top) z-10 flex items-center gap-2 border-b border-border bg-background px-4 py-2 @4xl:hidden">
				<Button
					variant="ghost"
					size="sm"
					aria-haspopup="dialog"
					leftIcon={<Icon name="menu" />}
					onClick={() => setMenuOpen(true)}
					className="-ml-2 min-w-0"
				>
					<span className="sr-only">Menu, </span>
					<span className="truncate">{page?.label ?? "Menu"}</span>
				</Button>
				<Button
					variant="ghost"
					size="icon"
					aria-label="Search the docs"
					onClick={() => setSearchOpen(true)}
					className="-mr-2 ml-auto size-9"
				>
					<Icon name="search" />
				</Button>
			</div>
			<Sheet open={menuOpen} onOpenChange={setMenuOpen} side="left">
				<SheetHeader>
					<SheetTitle>Documentation</SheetTitle>
				</SheetHeader>
				<SheetBody className="px-3">
					<DocsNav
						groups={groups}
						current={current}
						linkComponent={Link}
						onSelect={() => setMenuOpen(false)}
					/>
				</SheetBody>
				<SheetClose />
			</Sheet>

			<div className="mx-auto flex max-w-page gap-12 px-4 @4xl:px-6">
				<nav
					ref={navRef}
					aria-label="Documentation"
					className="sticky top-(--docs-top) -ml-3 hidden max-h-[calc(var(--viewport-height,100dvh)-var(--docs-top))] w-56 shrink-0 flex-col self-start @4xl:flex"
				>
					<div className="shrink-0 px-0.5 pb-3 pt-10">
						<Button
							variant="secondary"
							size="sm"
							fullWidth
							aria-label="Search the docs"
							leftIcon={<Icon name="search" />}
							onClick={() => setSearchOpen(true)}
							className="justify-start text-muted-foreground"
						>
							Search
							{searchKeybind && (
								<Kbd
									keybind={searchKeybind}
									aria-hidden="true"
									className="ml-auto pointer-coarse:hidden"
								/>
							)}
						</Button>
					</div>
					<div className="min-h-0 overflow-y-auto pb-10 pt-3 [mask-image:linear-gradient(transparent,#000_0.75rem)] [scrollbar-width:thin]">
						<DocsNav
							groups={groups}
							current={current}
							linkComponent={Link}
						/>
					</div>
				</nav>
				<article className="min-w-0 flex-1 pb-24 pt-10">
					{page && (
						<header className="mb-10">
							<div className="text-sm text-muted-foreground">
								{[group?.title, folder?.label]
									.filter(Boolean)
									.join(" / ")}
							</div>
							<h1 className="mt-2 text-3xl font-medium tracking-tight text-balance @4xl:text-4xl">
								{page.label}
							</h1>
							{page.description && (
								<p className="mt-3 text-lg text-pretty text-muted-foreground">
									{page.description}
								</p>
							)}
							{actions && <div className="mt-6">{actions}</div>}
						</header>
					)}
					<div ref={contentRef} className={textClass}>
						{children}
					</div>
					{(previous || next) && (
						<nav
							aria-label="Previous and next"
							className="mt-16 flex gap-3"
						>
							{previous && neighbour(previous, "Previous")}
							{next && neighbour(next, "Next")}
						</nav>
					)}
				</article>
				{toc && (
					<TableOfContents
						items={headings}
						className="sticky top-(--docs-top) hidden max-h-[calc(var(--viewport-height,100dvh)-var(--docs-top))] w-48 shrink-0 self-start overflow-y-auto py-10 [scrollbar-width:thin] @5xl:block"
					/>
				)}
			</div>
		</div>
	);
}

/** „First request” → „first-request”. */
const toId = (text: string) =>
	normalize(text)
		.replace(/[^\p{L}\p{N}]+/gu, "-")
		.replace(/^-|-$/g, "");

export interface DocsHeadingProps {
	children: string;
	/** 3 to podpunkt. */
	level?: 2 | 3;
	/** Adres nagłówka. Domyślnie z jego tekstu. */
	id?: string;
	className?: string;
}

/** Nagłówek w dokumentacji. Ma swój adres, więc można wysłać do niego link. */
export function DocsHeading({
	children,
	level = 2,
	id = toId(children),
	className,
}: DocsHeadingProps) {
	const Heading = `h${level}` as const;
	return (
		<Heading
			id={id}
			className={cn(
				"scroll-mt-[calc(var(--docs-top,0px)+2rem)] font-medium tracking-tight text-foreground @max-4xl:scroll-mt-[calc(var(--docs-top,0px)+4.5rem)]",
				level === 2 ? "text-2xl" : "text-lg",
				className,
			)}
		>
			<a
				href={`#${id}`}
				className="rounded-sm after:ml-2 after:text-muted-foreground after:opacity-0 after:transition-opacity after:content-['#'/''] hover:after:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary focus-visible:after:opacity-100"
			>
				{children}
			</a>
		</Heading>
	);
}
