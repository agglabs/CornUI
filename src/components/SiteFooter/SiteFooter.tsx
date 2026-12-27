import { type ElementType, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { useYear } from "../../lib/useYear";
import { Icon } from "../Icon";

export interface SiteFooterLink {
	label: string;
	/** Adres z `https://` otwiera się w nowej karcie i ma strzałkę. */
	href: string;
	/** Mały tekst nad linkiem, np. data artykułu. */
	note?: string;
}

export interface SiteFooterColumn {
	label: string;
	/** Nagłówek kolumny jako link, np. do wszystkich artykułów. */
	href?: string;
	links?: SiteFooterLink[];
}

export interface SiteFooterSocial {
	/** Nazwa dla czytników ekranu. */
	label: string;
	href: string;
	icon: ReactNode;
}

export interface SiteFooterProps {
	/** Nazwa firmy w prawach autorskich. */
	company: string;
	logo?: ReactNode;
	logoHref?: string;
	/** Nazwa linku z logo dla czytników ekranu. */
	logoLabel?: string;
	/** Jedno zdanie pod logo. */
	description?: ReactNode;
	columns?: SiteFooterColumn[];
	socials?: SiteFooterSocial[];
	/** Obok ikon na dole, np. link do statusu usług. */
	status?: ReactNode;
	/** Duże hasło nad linkami. */
	title?: ReactNode;
	/** Przyciski obok hasła. */
	action?: ReactNode;
	/** Wielkie logo pod stroną. Na komputerze odsłania się na końcu przewijania. Obrazek albo SVG. */
	wordmark?: ReactNode;
	/** Pierwszy rok działalności, np. 2023 daje „© 2023–2026”. */
	since?: number;
	/** Zastępuje cały tekst z prawami autorskimi. `null` go ukrywa, np. gdy jest w `wordmark`. */
	copyright?: ReactNode;
	/** Komponent linku z routera, który przyjmuje `href`, np. `Link` z Next.js. */
	linkComponent?: ElementType;
	className?: string;
}

const isExternal = (href: string) => /^https?:\/\//i.test(href);

const focusRing =
	"rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

/** Stopka strony internetowej: logo, kolumny z linkami, media społecznościowe. */
export function SiteFooter({
	company,
	logo,
	logoHref = "/",
	logoLabel = "Home",
	description,
	columns = [],
	socials = [],
	status,
	title,
	action,
	wordmark,
	since,
	copyright,
	linkComponent: Link = "a",
	className,
}: SiteFooterProps) {
	const year = useYear();
	const years = year && since && since < year ? `${since}–${year}` : year;
	const notice =
		copyright === undefined
			? `© ${years ? `${years} ` : ""}${company.replace(/\.$/, "")}. All rights reserved.`
			: copyright;

	const renderLink = ({ label, href, note }: SiteFooterLink) => {
		const external = isExternal(href);
		const Tag = external ? "a" : Link;
		return (
			<Tag
				href={href}
				{...(external && { target: "_blank", rel: "noreferrer" })}
				className={cn(
					"inline-block text-muted-foreground transition-colors hover:text-foreground",
					focusRing,
				)}
			>
				{note && (
					<span className="mb-0.5 block text-xs tabular-nums">
						{note}
					</span>
				)}
				<span className={cn(note && "text-foreground")}>{label}</span>
				{external && (
					<Icon
						name="arrow-up-right"
						className="ml-1 inline size-4 align-[-0.2em]"
					/>
				)}
			</Tag>
		);
	};

	return (
		<footer
			className={cn(
				// `clip`, bo `hidden` wyłącza przyklejanie logo do dołu ekranu.
				"@container shrink-0 overflow-clip border-t border-border text-sm text-foreground",
				wordmark
					? "bg-[color-mix(in_srgb,#000_50%,var(--color-background))]"
					: "bg-background",
				className,
			)}
		>
			<div
				className={cn(
					"relative z-10 bg-background",
					wordmark &&
						"border-b border-border shadow-[0_24px_48px_var(--color-shadow)]",
				)}
			>
				<div className="mx-auto max-w-page px-4 @4xl:px-6">
					{(title || action) && (
						<div className="flex flex-col items-start gap-8 border-b border-border py-10 @3xl:flex-row @3xl:items-end @3xl:justify-between @3xl:py-14">
							{title && (
								<h2 className="max-w-2xl text-4xl font-medium tracking-tighter text-balance @3xl:text-6xl">
									{title}
								</h2>
							)}
							{action && (
								<div className="flex shrink-0 flex-wrap gap-2">
									{action}
								</div>
							)}
						</div>
					)}
					<div className="flex flex-col gap-x-16 gap-y-10 py-10 @4xl:flex-row">
						{(logo || description) && (
							<div className="shrink-0 @4xl:w-48">
								{logo && (
									<Link
										href={logoHref}
										aria-label={logoLabel}
										className={cn("inline-flex", focusRing)}
									>
										{logo}
									</Link>
								)}
								{description && (
									<p className="mt-4 max-w-56 leading-relaxed text-muted-foreground">
										{description}
									</p>
								)}
							</div>
						)}
						{columns.length > 0 && (
							<nav
								aria-label="Footer"
								className="grid flex-1 grid-cols-2 gap-x-6 gap-y-10 @2xl:grid-cols-3 @4xl:auto-cols-fr @4xl:grid-flow-col @4xl:grid-cols-none"
							>
								{columns.map((column) => (
									<div
										key={column.label}
										className={cn(
											"min-w-0",
											// Tytuły artykułów są długie, więc na telefonie mają cały rząd.
											column.links?.some(
												(link) => link.note,
											) && "col-span-2 @2xl:col-span-1",
										)}
									>
										<h3 className="font-medium">
											{column.href ? (
												<Link
													href={column.href}
													className={cn(
														"underline-offset-4 hover:underline",
														focusRing,
													)}
												>
													{column.label}
												</Link>
											) : (
												column.label
											)}
										</h3>
										{column.links && (
											<ul className="mt-4 space-y-3">
												{column.links.map((link) => (
													<li key={link.label}>
														{renderLink(link)}
													</li>
												))}
											</ul>
										)}
									</div>
								))}
							</nav>
						)}
					</div>
					<div className="flex flex-col gap-x-8 gap-y-4 border-t border-border py-4 text-muted-foreground @2xl:flex-row @2xl:items-center @2xl:justify-between">
						{notice && <p>{notice}</p>}
						{(status || socials.length > 0) && (
							<div
								className={cn(
									"flex flex-wrap items-center gap-x-5 gap-y-2",
									!notice && "w-full justify-between",
								)}
							>
								{status}
								{socials.length > 0 && (
									<ul className="-mx-2 flex">
										{socials.map(
											({ label, href, icon }) => (
												<li key={label}>
													<a
														href={href}
														target="_blank"
														rel="noreferrer"
														aria-label={label}
														className="flex size-9 items-center justify-center rounded-control transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary [&_svg]:size-[18px]"
													>
														{icon}
													</a>
												</li>
											),
										)}
									</ul>
								)}
							</div>
						)}
					</div>
				</div>
			</div>
			{wordmark && (
				// Z myszką trzyma się dołu ekranu, a zjeżdżająca strona je odsłania.
				// Na telefonie leży pod stopką, bo w Safari prześwitywało za wcześnie.
				<div className="pointer-fine:sticky pointer-fine:bottom-0">
					<div className="mx-auto max-w-page px-4 py-5 @4xl:px-6 [&>*]:mx-auto [&>*]:h-auto [&>*]:w-full [&>*]:max-w-4xl">
						{wordmark}
					</div>
				</div>
			)}
		</footer>
	);
}
