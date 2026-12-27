import pkg from "../../package.json";
import { Badge } from "../components/Badge";
import { Button, buttonVariants } from "../components/Button";
import { Card } from "../components/Card";
import { Icon } from "../components/Icon";
import { Sketch } from "../components/Sketch";
import { Stat } from "../components/Stat";
import { toast } from "../components/Toast";
import { GitHubButton, REPO_URL, useStars } from "./github";
import { areas, pages } from "./pages";

/** Jeden wiersz kodu z przyciskiem kopiowania. */
export function CodeLine({ code }: { code: string }) {
	const copy = () =>
		navigator.clipboard.writeText(code).then(
			() => toast.success("Copied"),
			() => toast.error("Could not copy"),
		);
	return (
		<div className="flex max-w-full items-center gap-2 rounded-control border border-border bg-field py-1 pl-4 pr-1">
			<code className="min-w-0 overflow-x-auto whitespace-nowrap font-mono text-xs [scrollbar-width:none]">
				{code}
			</code>
			<Button
				variant="ghost"
				size="sm"
				className="text-muted-foreground"
				aria-label={`Copy: ${code}`}
				onClick={copy}
			>
				Copy
			</Button>
		</div>
	);
}

/** Table ma dwie strony, a to jeden komponent. */
const componentCount = new Set(pages.flatMap((page) => page.folder ?? [])).size;

const links = [
	{ label: "Report a bug", href: `${REPO_URL}/issues` },
	{ label: "Read the docs", href: `${REPO_URL}#readme` },
	{ label: "License", href: `${REPO_URL}/blob/main/LICENSE` },
];

export function Home() {
	const stars = useStars();
	return (
		<div className="space-y-16">
			<header className="showcase-hero overflow-x-clip -mx-4 -mt-4 border-b border-border px-4 pb-16 pt-20 @3xl:-mx-6 @3xl:-mt-6 @3xl:px-6">
				<div className="relative mx-auto max-w-page">
					<Sketch
						name="planet"
						className="pointer-events-none absolute -right-12 -top-10 h-32 max-w-none @xl:h-44 @4xl:-right-16 @4xl:top-1/2 @4xl:h-88 @4xl:-translate-y-1/2"
					/>
					<Badge variant="secondary">
						Open source, v{pkg.version}
					</Badge>
					<h1 className="mt-6 text-5xl font-medium tracking-tighter @3xl:text-7xl">
						cornUI
					</h1>
					<p className="mt-5 max-w-lg text-pretty text-lg text-muted-foreground">
						React components for admin panels, websites and shops.
						Dark or light, monochrome and free for anyone to use.
					</p>
					<div className="mt-8 flex flex-wrap items-center gap-3">
						<a
							href="#button"
							className={buttonVariants({ size: "lg" })}
						>
							Browse components
						</a>
						<GitHubButton size="lg" />
					</div>
					<div className="mt-8 flex">
						<CodeLine code="npm install github:agglabs/CornUI" />
					</div>
				</div>
			</header>

			<div className="mx-auto max-w-page space-y-16">
				<div className="grid grid-cols-2 gap-4 @3xl:grid-cols-4">
					<Stat label="Components" value={componentCount} />
					<Stat
						label="GitHub stars"
						value={stars ?? "–"}
						icon={<Icon name="star" />}
					/>
					<Stat label="License" value={pkg.license} />
					<Stat
						label="Dependencies"
						value={Object.keys(pkg.dependencies).length}
					/>
				</div>

				{areas.map((area) => (
					<section key={area.name}>
						<h2 className="text-2xl font-medium tracking-tight">
							{area.name}
						</h2>
						<p className="mt-2 text-muted-foreground">
							{area.description}
						</p>
						{area.categories.length > 0 && (
							<div className="mt-6 grid gap-4 @3xl:grid-cols-2">
								{area.categories.map((category) => (
									<Card
										key={category.name}
										className="gap-5 p-6"
									>
										<div className="flex items-start gap-3">
											<Icon
												name={category.icon}
												className="mt-0.5 size-5 shrink-0"
											/>
											<div>
												<h3 className="font-medium">
													{category.name}
												</h3>
												<p className="mt-1 text-sm text-muted-foreground">
													{category.description}
												</p>
											</div>
										</div>
										<ul className="flex flex-wrap gap-1.5">
											{category.pages.map((page) => (
												<li key={page.id}>
													<Badge
														variant="secondary"
														href={`#${page.id}`}
													>
														{page.name}
													</Badge>
												</li>
											))}
										</ul>
									</Card>
								))}
							</div>
						)}
						{area.blocks.length > 0 && (
							<>
								<h3 className="mt-8 text-sm text-muted-foreground">
									Blocks, ready parts of a page to copy
								</h3>
								<ul className="mt-4 grid gap-4 @xl:grid-cols-2 @4xl:grid-cols-3">
									{area.blocks.map((page) => (
										<li key={page.id}>
											<a
												href={`#${page.id}`}
												className="flex h-full items-start gap-3 rounded-panel border border-border bg-surface p-6 transition-colors hover:border-border-control focus-visible:outline-2 focus-visible:outline-primary"
											>
												<Icon
													name={page.icon}
													className="mt-0.5 size-5 shrink-0"
												/>
												<span>
													<span className="block font-medium">
														{page.name}
													</span>
													<span className="mt-1 line-clamp-2 text-sm text-muted-foreground">
														{page.description}
													</span>
												</span>
											</a>
										</li>
									))}
								</ul>
							</>
						)}
					</section>
				))}

				<section className="flex flex-wrap items-center justify-between gap-6 border-t border-border py-10">
					<div className="max-w-md">
						<h2 className="text-2xl font-medium tracking-tight">
							Open source
						</h2>
						<p className="mt-2 text-pretty text-muted-foreground">
							Use it, change it and share it, also in commercial
							projects. Ideas and fixes are welcome.
						</p>
					</div>
					<div className="flex flex-wrap gap-2">
						{links.map(({ label, href }) => (
							<a
								key={label}
								href={href}
								target="_blank"
								rel="noreferrer"
								className={buttonVariants({
									variant: "outline",
									size: "sm",
								})}
							>
								{label}
							</a>
						))}
					</div>
				</section>
			</div>
		</div>
	);
}
