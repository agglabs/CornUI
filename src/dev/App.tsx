import { useEffect, useRef, useState } from "react";
import pkg from "../../package.json";
import { AppShell } from "../components/AppShell";
import { AppShellContext } from "../components/AppShell/context";
import { Button, buttonVariants } from "../components/Button";
import { CommandMenu, type CommandMenuItem } from "../components/CommandMenu";
import { Footer } from "../components/Footer";
import { Icon } from "../components/Icon";
import { Kbd } from "../components/Kbd";
import { Navbar } from "../components/Navbar";
import { Sidebar, type SidebarSection } from "../components/Sidebar";
import { Toaster } from "../components/Toast";
import { GitHubButton, REPO_URL } from "./github";
import { CodeLine, Home } from "./Home";
import { SourceCode, ViewSwitch, type View } from "./SourceCode";
import { ThemeButton } from "./ThemeButton";
import { areas, basics, pages, type Page } from "./pages";

const HOME = "home";

const go = (id: string) => {
	window.location.hash = id;
};

/** Strona z adresu. Nieznany adres, np. link z przykładu Sidebar, nic nie zmienia. */
function usePageId(): string {
	const [id, setId] = useState(HOME);
	useEffect(() => {
		const read = () => {
			const next = window.location.hash.slice(1) || HOME;
			if (next === HOME || pages.some((page) => page.id === next))
				setId(next);
		};
		read();
		window.addEventListener("hashchange", read);
		return () => window.removeEventListener("hashchange", read);
	}, []);
	return id;
}

const toItem = (page: Page, current: string) => ({
	label: page.id === "icon" ? "Icons" : page.name,
	icon: <Icon name={page.icon} />,
	href: `#${page.id}`,
	active: current === page.id,
});

const sectionsFor = (current: string): SidebarSection[] => [
	{
		items: [
			{
				label: "Overview",
				icon: <Icon name="home" />,
				href: `#${HOME}`,
				active: current === HOME,
			},
			...basics.map((page) => toItem(page, current)),
		],
	},
	...areas.map((area) => ({
		label: area.name,
		items: [
			...area.categories.map((category) => ({
				label: category.name,
				icon: <Icon name={category.icon} />,
				count: category.pages.length,
				items: category.pages.map((page) => ({
					label: page.name,
					href: `#${page.id}`,
					active: current === page.id,
				})),
			})),
			...area.blocks.map((page) => toItem(page, current)),
		],
	})),
];

const searchItems: CommandMenuItem[] = [
	{
		id: HOME,
		label: "Overview",
		icon: <Icon name="home" />,
		group: "Basics",
		onSelect: () => go(HOME),
	},
	...pages.map((page) => ({
		id: page.id,
		label: page.name,
		icon: <Icon name={page.icon} />,
		group: page.path.join(", "),
		keywords: [page.description],
		onSelect: () => go(page.id),
	})),
	{
		id: "github",
		label: "Open GitHub",
		icon: <Icon name="star" />,
		group: "Links",
		keywords: ["source", "code", "repository", "star"],
		onSelect: () => window.open(REPO_URL, "_blank", "noreferrer"),
	},
];

const Logo = () => (
	<span className="flex size-5.5 items-center justify-center rounded-md bg-primary text-xs font-semibold text-primary-foreground">
		c
	</span>
);

/** Strona jednego komponentu. */
function ComponentPage({ page }: { page: Page }) {
	const index = pages.indexOf(page);
	const previous = pages[index - 1];
	const next = pages[index + 1];
	const [view, setView] = useState<View>("preview");
	return (
		<article className="mx-auto max-w-page py-6">
			<div className="text-sm text-muted-foreground">
				{page.path.join(" / ")}
			</div>
			<h1 className="mt-2 text-4xl font-medium tracking-tight">
				{page.name}
			</h1>
			<p className="mt-3 max-w-2xl text-pretty text-muted-foreground">
				{page.description}
			</p>
			{page.code && (
				<div className="mt-6 flex flex-wrap items-center gap-3">
					<CodeLine code={page.code} />
					<a
						href={`${REPO_URL}/tree/main/src/components/${page.folder}`}
						target="_blank"
						rel="noreferrer"
						className={buttonVariants({
							variant: "ghost",
							size: "sm",
						})}
					>
						Source
						<Icon name="arrow-up-right" />
					</a>
				</div>
			)}
			<div className="mt-10 border-t border-border pt-10">
				{page.source && (
					<div className="mb-10 flex">
						<ViewSwitch
							label={page.name}
							view={view}
							onChange={setView}
						/>
					</div>
				)}
				{page.source && view === "code" && (
					<SourceCode name={page.source} />
				)}
				{/* Przykłady Sidebar i Navbar nie mogą sterować menu tej strony. */}
				<div hidden={view === "code"}>
					<AppShellContext.Provider value={null}>
						{page.render()}
					</AppShellContext.Provider>
				</div>
			</div>
			<nav
				aria-label="Previous and next"
				className="mt-16 flex justify-between gap-3 border-t border-border pt-6"
			>
				{previous ? (
					<a
						href={`#${previous.id}`}
						className={buttonVariants({
							variant: "ghost",
							size: "sm",
						})}
					>
						<Icon name="chevron-left" />
						{previous.name}
					</a>
				) : (
					<span />
				)}
				{next && (
					<a
						href={`#${next.id}`}
						className={buttonVariants({
							variant: "ghost",
							size: "sm",
						})}
					>
						{next.name}
						<Icon name="chevron-right" />
					</a>
				)}
			</nav>
		</article>
	);
}

export function App() {
	const id = usePageId();
	const page = pages.find((entry) => entry.id === id);
	const [searchOpen, setSearchOpen] = useState(false);
	const contentRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		document.title = page ? `${page.name} — cornUI` : "cornUI";
		contentRef.current?.closest("main")?.scrollTo({ top: 0 });
	}, [page]);

	return (
		<>
			<Toaster />
			<CommandMenu
				open={searchOpen}
				onOpenChange={setSearchOpen}
				items={searchItems}
				// Na tej stronie skrót otwiera wyszukiwarkę z przykładu.
				keybind={id === "docs" ? null : "mod+k"}
				placeholder="Search components…"
			/>
			<AppShell
				sidebar={
					<Sidebar
						brand="cornUI"
						caption={`v${pkg.version}`}
						logo={<Logo />}
						sections={sectionsFor(id)}
						footerItems={[
							{
								label: "Report a bug",
								icon: <Icon name="warning" />,
								href: `${REPO_URL}/issues`,
							},
						]}
					/>
				}
				navbar={
					<Navbar
						breadcrumbs={
							page
								? [
										{ label: "cornUI", href: `#${HOME}` },
										...page.path.map((label) => ({
											label,
										})),
										{ label: page.name },
									]
								: [{ label: "Overview" }]
						}
						actions={
							<>
								<Button
									variant="secondary"
									size="sm"
									aria-label="Search components"
									leftIcon={<Icon name="search" />}
									className="text-muted-foreground"
									onClick={() => setSearchOpen(true)}
								>
									<span className="hidden pr-6 @3xl:inline">
										Search
									</span>
									<Kbd
										keybind="mod+k"
										aria-hidden="true"
										className="-mr-1 hidden @3xl:inline-flex pointer-coarse:hidden"
									/>
								</Button>
								<ThemeButton />
								<GitHubButton />
							</>
						}
					/>
				}
				footer={
					<Footer
						company="agglabs"
						links={[
							{ label: "GitHub", href: REPO_URL },
							{
								label: "MIT License",
								href: `${REPO_URL}/blob/main/LICENSE`,
							},
						]}
					/>
				}
			>
				<div ref={contentRef} key={id}>
					{page ? <ComponentPage page={page} /> : <Home />}
				</div>
			</AppShell>
		</>
	);
}
