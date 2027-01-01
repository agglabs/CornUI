import { useEffect, useState, type ReactNode } from "react";
import type { PropsByFolder, PropTable } from "./propTypes";
import { CodeBlock } from "../components/CodeBlock";
import { DocsHeading } from "../components/DocsLayout";
import { Skeleton } from "../components/Skeleton";
import { cn } from "../lib/cn";
import { Readme } from "./Markdown";
import type { Page } from "./pages";
import { propText } from "./propTexts";
import { SourceCode, ViewSwitch, type View } from "./SourceCode";
import * as usage from "./usage";

/** Całe układy i rzeczy przyklejone do ekranu. W małym podglądzie nie mają sensu. */
const CODE_ONLY = new Set([
	"AppShellExample",
	"ArticleLayoutExample",
	"BuyBarExample",
	"DocsLayoutExample",
	"NavbarExample",
	"OfflineNoticeExample",
	"RailSidebarExample",
	"SidebarExample",
]);

/** Żywy przykład. Nie dziedziczy odstępów ani kolorów tekstu dokumentacji. */
function Live({
	className,
	children,
}: {
	className?: string;
	children: ReactNode;
}) {
	return (
		<div
			data-preview=""
			className={cn(
				"text-base leading-normal text-foreground [--container-page:72rem]",
				className,
			)}
		>
			{children}
		</div>
	);
}

/** Najkrótszy działający przykład: podgląd, a pod nim jego kod. */
function Usage({ name }: { name: keyof typeof usage }) {
	const Example = usage[name];
	return (
		<div className="space-y-3">
			{!CODE_ONLY.has(name) && (
				<Live className="@container flex min-h-44 items-center justify-center rounded-panel bg-tile px-4 py-10 @xl:px-8">
					<Example />
				</Live>
			)}
			<SourceCode name={name} />
		</div>
	);
}

/** Wszystkie warianty z przełącznikiem na ich kod. */
function Examples({ page }: { page: Page }) {
	const [view, setView] = useState<View>("preview");
	return (
		<>
			<ViewSwitch label={page.name} view={view} onChange={setView} />
			{view === "code" && page.source && (
				<SourceCode name={page.source} />
			)}
			<Live className={cn("pt-3", view === "code" && "hidden")}>
				{page.render()}
			</Live>
		</>
	);
}

function PropList({ table }: { table: PropTable }) {
	return (
		<dl className="divide-y divide-border text-sm leading-6">
			{table.rows.map(({ name, type, required, initial }) => (
				<div key={name} className="py-3.5 first:pt-0">
					<dt className="flex flex-wrap items-baseline gap-x-3 font-mono text-[13px]">
						<span className="text-foreground">{name}</span>
						<span className="min-w-0 wrap-break-word text-muted-foreground">
							{type}
						</span>
						{required && (
							<span className="font-sans text-foreground">
								Required
							</span>
						)}
					</dt>
					<dd className="mt-0.5 text-muted-foreground">
						{propText(table.name, name)}
						{initial && initial.length < 40 && (
							<>
								{" "}
								Default:{" "}
								<span className="font-mono text-[13px] text-foreground/80">
									{initial}
								</span>
							</>
						)}
					</dd>
				</div>
			))}
		</dl>
	);
}

/** Właściwości prosto z typów. Wczytują się dopiero tutaj. */
function Props({ folders }: { folders: string[] }) {
	const [all, setAll] = useState<PropsByFolder>();
	const [failed, setFailed] = useState(false);
	useEffect(() => {
		let active = true;
		import("virtual:props")
			.then((module) => active && setAll(module.default))
			.catch(() => active && setFailed(true));
		return () => {
			active = false;
		};
	}, []);

	if (failed)
		return <p>The list did not load. Refresh the page and try again.</p>;
	if (!all) return <Skeleton className="h-60 w-full rounded-panel" />;
	const found = folders.flatMap((folder) => all[folder] ?? []);
	const tables = found.flatMap((item) => item.tables);
	const types = found.map((item) => item.types).filter(Boolean);
	return (
		<>
			{tables.map((table) => (
				<div key={table.name}>
					{tables.length > 1 && (
						<DocsHeading level={3} className="mb-4">
							{table.name.replace(/Props$/, "")}
						</DocsHeading>
					)}
					<PropList table={table} />
					{table.element && (
						<p className="mt-3 text-sm">
							It also takes every attribute of{" "}
							<code>{`<${table.element}>`}</code>.
						</p>
					)}
				</div>
			))}
			{types.length > 0 && (
				<>
					<DocsHeading>Types</DocsHeading>
					<CodeBlock
						language="ts"
						code={types.join("\n\n")}
						maxHeight={480}
					/>
				</>
			)}
		</>
	);
}

/** Strona jednego komponentu albo gotowego układu. */
export function ComponentPage({ page }: { page: Page }) {
	if (page.isText) return page.render();
	const example = `${page.usage}Example` as keyof typeof usage;
	return (
		<>
			{page.usage && (
				<>
					<DocsHeading>Usage</DocsHeading>
					<Usage name={example} />
				</>
			)}
			{page.readme && (
				<>
					{page.usage && <DocsHeading>How it works</DocsHeading>}
					<Readme name={page.readme} />
				</>
			)}
			{(page.usage || page.readme) && <DocsHeading>Examples</DocsHeading>}
			{page.source ? (
				<Examples page={page} />
			) : (
				<Live>{page.render()}</Live>
			)}
			{page.props.length > 0 && (
				<>
					<DocsHeading>Props</DocsHeading>
					<Props folders={page.props} />
				</>
			)}
		</>
	);
}
