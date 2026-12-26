import { type ElementType, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { normalize } from "../../lib/normalize";
import { textClass } from "../../lib/textClass";
import { DocsHeading } from "../DocsLayout";
import { Icon } from "../Icon";
import { TableOfContents } from "../TableOfContents";

export interface LegalSection {
	title: string;
	/** Zwykłe znaczniki: `p`, `ul`, `ol`. */
	content: ReactNode;
	/** Adres nagłówka. Domyślnie z tytułu. */
	id?: string;
}

export interface LegalDocument {
	label: string;
	href: string;
}

export interface LegalPageProps {
	title: string;
	/** Od kiedy obowiązuje, np. „2026-12-26”. */
	updated: string;
	description?: ReactNode;
	/** Numery dodają się same. */
	sections: LegalSection[];
	/** Wszystkie dokumenty, do przełączania. */
	documents?: LegalDocument[];
	/** Adres otwartego dokumentu, ten sam co jego `href`. */
	current?: string;
	/** Pod tekstem, zwykle adres do kontaktu. */
	contact?: ReactNode;
	/** Ile miejsca u góry zajmuje przyklejony nagłówek. Domyślnie tyle, co Header z Bannerem. */
	top?: string;
	/** Język daty. */
	locale?: string;
	/** Komponent linku z routera, który przyjmuje `href`. */
	linkComponent?: ElementType;
	className?: string;
}

const toId = (text: string) =>
	normalize(text)
		.replace(/[^\p{L}\p{N}]+/gu, "-")
		.replace(/^-|-$/g, "");

const focusClass =
	"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

/** Dokument prawny: regulamin, polityka prywatności, cookies. Ze spisem i datą zmiany. */
export function LegalPage({
	title,
	updated,
	description,
	sections,
	documents = [],
	current,
	contact,
	top = "calc(4rem + var(--banner-height, 0px))",
	locale = "en-GB",
	linkComponent: Link = "a",
	className,
}: LegalPageProps) {
	const numbered = sections.map((section, index) => ({
		...section,
		id: section.id ?? toId(section.title),
		label: `${index + 1}. ${section.title}`,
	}));
	const date = new Date(`${updated}T00:00:00Z`).toLocaleDateString(locale, {
		day: "numeric",
		month: "long",
		year: "numeric",
		timeZone: "UTC",
	});

	return (
		<div
			className={cn("@container w-full text-foreground", className)}
			style={{ ["--docs-top" as string]: top }}
		>
			<div className="mx-auto max-w-page px-4 pb-24 pt-12 @4xl:px-6 @4xl:pt-20">
				<header>
					<p className="text-sm text-muted-foreground">
						Last updated <time dateTime={updated}>{date}</time>
					</p>
					<h1 className="mt-4 text-4xl font-medium tracking-tighter text-balance @3xl:text-6xl">
						{title}
					</h1>
					{description && (
						<p className="mt-5 max-w-2xl leading-relaxed text-pretty text-muted-foreground @3xl:text-lg">
							{description}
						</p>
					)}
					{documents.length > 0 && (
						<nav aria-label="Legal documents" className="mt-8">
							<ul className="-mx-1 flex flex-wrap gap-1">
								{documents.map(({ label, href }) => (
									<li key={href}>
										<Link
											href={href}
											aria-current={
												href === current
													? "page"
													: undefined
											}
											className={cn(
												"flex min-h-9 items-center rounded-control px-4 text-sm text-muted-foreground transition-colors hover:text-foreground pointer-coarse:min-h-10",
												"aria-[current=page]:bg-accent aria-[current=page]:text-foreground",
												focusClass,
											)}
										>
											{label}
										</Link>
									</li>
								))}
							</ul>
						</nav>
					)}
				</header>

				<div className="mt-12 border-t border-border @4xl:flex @4xl:gap-16">
					<TableOfContents
						title="Contents"
						items={numbered.map(({ id, label }) => ({ id, label }))}
						className="sticky top-(--docs-top) hidden max-h-[calc(var(--viewport-height,100dvh)-var(--docs-top))] w-64 shrink-0 self-start overflow-y-auto py-10 [scrollbar-width:thin] @4xl:block"
					/>
					{/* Na telefonie spis jest zwinięty, żeby nie zasłaniał tekstu. */}
					<details className="group/contents mt-8 rounded-panel border border-border @4xl:hidden">
						<summary
							className={cn(
								"flex cursor-pointer list-none items-center justify-between rounded-panel px-5 py-4 text-sm font-medium [&::-webkit-details-marker]:hidden",
								focusClass,
							)}
						>
							Contents
							<Icon
								name="chevron-down"
								className="size-4 text-muted-foreground transition-transform group-open/contents:rotate-180 motion-reduce:transition-none"
							/>
						</summary>
						<ul className="px-5 pb-4 text-sm">
							{numbered.map(({ id, label }) => (
								<li key={id}>
									<a
										href={`#${id}`}
										className={cn(
											"block rounded-sm py-2 text-muted-foreground transition-colors hover:text-foreground",
											focusClass,
										)}
									>
										{label}
									</a>
								</li>
							))}
						</ul>
					</details>

					<div className="min-w-0 max-w-2xl flex-1 pt-10">
						{numbered.map(({ id, label, content }) => (
							<section key={id} className="not-first:mt-12">
								<DocsHeading
									id={id}
									className="text-xl @max-4xl:scroll-mt-[calc(var(--docs-top)+1.5rem)]"
								>
									{label}
								</DocsHeading>
								<div className={cn("mt-4", textClass)}>
									{content}
								</div>
							</section>
						))}
						{contact && (
							<div className="mt-16 border-t border-border pt-8 text-sm leading-relaxed text-muted-foreground [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-4">
								{contact}
							</div>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}
