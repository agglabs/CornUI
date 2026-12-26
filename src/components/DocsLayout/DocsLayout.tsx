import {
	useEffect,
	useRef,
	useState,
	type ElementType,
	type ReactNode,
} from "react";
import { cn } from "../../lib/cn";
import { normalize } from "../../lib/normalize";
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

export interface DocsGroup {
	title: string;
	items: DocsLink[];
}

export interface DocsLayoutProps {
	/** Strony w menu. Z ich kolejności są też „Previous” i „Next”. */
	groups: DocsGroup[];
	/** Adres otwartej strony, ten sam co jej `href`. */
	current: string;
	/** Treść strony. Nagłówki z `DocsHeading` same trafiają do spisu. */
	children: ReactNode;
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

/** Odstępy i wygląd zwykłych znaczników w treści. */
const textClass = cn(
	"leading-7 text-foreground/80 [&>*+*]:mt-5 [&>h2]:mt-12 [&>h3]:mt-8 [&>section]:mt-14 [&>:first-child]:mt-0",
	"[&>ul]:list-disc [&>ol]:list-decimal [&>:is(ul,ol)]:space-y-2 [&>:is(ul,ol)]:pl-5 [&>:is(ul,ol)]:marker:text-muted-foreground",
	"[&_:is(p,li,td,dd)>code]:rounded-md [&_:is(p,li,td,dd)>code]:bg-foreground/8 [&_:is(p,li,td,dd)>code]:px-1.5 [&_:is(p,li,td,dd)>code]:py-0.5 [&_:is(p,li,td,dd)>code]:font-mono [&_:is(p,li,td,dd)>code]:text-[0.85em] [&_:is(p,li,td,dd)>code]:wrap-break-word [&_:is(p,li,td,dd)>code]:text-foreground",
	"[&_:is(p,li)>a]:text-foreground [&_:is(p,li)>a]:underline [&_:is(p,li)>a]:underline-offset-4",
);

function DocsNav({
	groups,
	current,
	linkComponent: Link = "a",
	onSelect,
}: Pick<DocsLayoutProps, "groups" | "current" | "linkComponent"> & {
	onSelect?: () => void;
}) {
	return (
		<div className="space-y-6 text-sm">
			{groups.map(({ title, items }) => (
				<div key={title}>
					<div className="mb-1 px-3 font-medium">{title}</div>
					<ul aria-label={title}>
						{items.map(({ label, href }) => (
							<li key={href} data-docs-href={href}>
								<Link
									href={href}
									aria-current={
										href === current ? "page" : undefined
									}
									onClick={onSelect}
									className={cn(
										"flex min-h-8 items-center rounded-control px-3 py-1.5 text-muted-foreground transition-colors hover:text-foreground pointer-coarse:min-h-10",
										"aria-[current=page]:bg-accent aria-[current=page]:text-foreground",
										focusClass,
									)}
								>
									{label}
								</Link>
							</li>
						))}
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

	const links = groups.flatMap(({ items }) => items);
	const index = links.findIndex(({ href }) => href === current);
	const page = links[index];
	const group = groups.find(({ items }) => items.includes(page));
	const previous = links[index - 1];
	const next = index >= 0 ? links[index + 1] : undefined;

	// Po każdej zmianie treści. Bez różnicy w nagłówkach nic się nie przerysowuje.
	useEffect(() => {
		const found = Array.from(
			contentRef.current?.querySelectorAll<HTMLElement>(
				"h2[id], h3[id]",
			) ?? [],
			(heading): TocItem => ({
				id: heading.id,
				label: heading.textContent ?? "",
				level: heading.tagName === "H3" ? 3 : 2,
			}),
		);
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
			className={cn("@container w-full text-foreground", className)}
			style={{ ["--docs-top" as string]: top }}
		>
			<CommandMenu
				open={searchOpen}
				onOpenChange={setSearchOpen}
				keybind={searchKeybind}
				placeholder="Search the docs…"
				aria-label="Search the docs"
				items={groups.flatMap(({ title, items }) =>
					items.map(({ href, label, description, keywords }) => ({
						id: href,
						label,
						description,
						keywords,
						group: title,
						onSelect: () => open(href),
					})),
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
					className="sticky top-(--docs-top) -ml-3 hidden max-h-[calc(var(--viewport-height,100dvh)-var(--docs-top))] w-56 shrink-0 self-start overflow-y-auto py-10 [scrollbar-width:thin] @4xl:block"
				>
					<div className="mb-6 px-0.5">
						<Button
							variant="outline"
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
					<DocsNav
						groups={groups}
						current={current}
						linkComponent={Link}
					/>
				</nav>
				<article className="min-w-0 flex-1 pb-24 pt-10">
					{page && (
						<header className="mb-10">
							<div className="text-sm text-muted-foreground">
								{group?.title}
							</div>
							<h1 className="mt-2 text-3xl font-medium tracking-tight text-balance @4xl:text-4xl">
								{page.label}
							</h1>
							{page.description && (
								<p className="mt-3 text-lg text-pretty text-muted-foreground">
									{page.description}
								</p>
							)}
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
