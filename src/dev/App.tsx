import { useEffect } from "react";
import { buttonVariants } from "../components/Button";
import { DocsLayout, type DocsGroup } from "../components/DocsLayout";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { Icon } from "../components/Icon";
import { Toaster } from "../components/Toast";
import { ComponentPage } from "./ComponentPage";
import { GitHubButton, REPO_URL } from "./github";
import { Introduction } from "./Guides";
import { hrefOf } from "./links";
import { areas, basics, INTRODUCTION, pages, type Page } from "./pages";
import { useLinks, usePath } from "./router";
import { ThemeButton } from "./ThemeButton";

const toLink = (page: Page) => ({
	label: page.name,
	href: hrefOf(page.id),
	description: page.description,
});

const groups: DocsGroup[] = [
	{
		title: "Getting started",
		items: [
			{ label: "Introduction", href: "/", description: INTRODUCTION },
			...basics.map(toLink),
		],
	},
	...areas.map((area) => ({
		title: area.name,
		items: [
			...area.categories.map((category) => ({
				label: category.name,
				items: category.pages.map(toLink),
			})),
			...(area.blocks.length > 0
				? [{ label: "Blocks", items: area.blocks.map(toLink) }]
				: []),
		],
	})),
];

const Logo = () => (
	<span className="flex items-center gap-2.5 font-medium">
		<span className="flex size-5.5 items-center justify-center rounded-md bg-primary text-xs font-semibold text-primary-foreground">
			c
		</span>
		cornUI
	</span>
);

export function App() {
	useLinks();
	const path = usePath();
	const page = pages.find(({ id }) => hrefOf(id) === path);
	const isBlock = page?.path.includes("Blocks") ?? false;

	useEffect(() => {
		document.title = page
			? `${page.name} — cornUI`
			: "cornUI — React components";
		// Link do nagłówka otwarty z innej strony albo z paska adresu.
		const id = decodeURIComponent(window.location.hash.slice(1));
		if (id) document.getElementById(id)?.scrollIntoView();
	}, [page]);

	return (
		// Szerzej niż zwykła strona, żeby przykłady miały miejsce obok menu i spisu.
		<div className="[--container-page:88rem]">
			<Toaster />
			<Header
				logo={<Logo />}
				logoLabel="cornUI"
				items={[
					{ label: "Docs", href: "/", active: path === "/" },
					{
						label: "Components",
						href: hrefOf("button"),
						active: Boolean(page) && !isBlock && !basics.includes(page!),
					},
					{
						label: "Blocks",
						href: hrefOf("home-page"),
						active: isBlock,
					},
				]}
				actions={
					<>
						<ThemeButton />
						<GitHubButton />
					</>
				}
			/>
			<main className="min-h-dvh">
				<DocsLayout
					groups={groups}
					current={page ? path : "/"}
					toc={!isBlock}
					// Na tej stronie skrót otwiera wyszukiwarkę z przykładu.
					searchKeybind={page?.id === "docs" ? null : "mod+k"}
					actions={
						page?.folder && (
							<a
								href={`${REPO_URL}/tree/main/src/components/${page.folder}`}
								target="_blank"
								rel="noreferrer"
								className={buttonVariants({
									variant: "secondary",
									size: "sm",
								})}
							>
								Source
								<Icon name="arrow-up-right" />
							</a>
						)
					}
				>
					{page ? (
						<ComponentPage key={path} page={page} />
					) : (
						<Introduction />
					)}
				</DocsLayout>
			</main>
			<Footer
				company="agglabs"
				links={[
					{ label: "GitHub", href: REPO_URL },
					{ label: "Report a bug", href: `${REPO_URL}/issues` },
					{
						label: "MIT License",
						href: `${REPO_URL}/blob/main/LICENSE`,
					},
				]}
			/>
		</div>
	);
}
