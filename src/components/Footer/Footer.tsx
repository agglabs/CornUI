import { useEffect, useState, type ElementType, type ReactNode } from "react";
import { cn } from "../../lib/cn";

export interface FooterLink {
	label: string;
	href: string;
}

export interface FooterProps {
	/** Nazwa firmy. */
	company: string;
	/** Jedno lub dwa zdania o firmie. */
	description?: ReactNode;
	/** Np. Privacy Policy i Terms of Service. */
	links?: FooterLink[];
	/** Domyślnie „© rok firma”. */
	copyright?: ReactNode;
	/** Komponent linku z routera, który przyjmuje `href`, np. `Link` z Next.js. */
	linkComponent?: ElementType;
	className?: string;
}

/** Stopka: krótko o firmie po lewej, dokumenty i prawa autorskie po prawej. */
export function Footer({
	company,
	description,
	links = [],
	copyright,
	linkComponent: Link = "a",
	className,
}: FooterProps) {
	// Rok dopiero w przeglądarce, żeby strona zbudowana wcześniej nie pokazywała starego.
	const [year, setYear] = useState<number>();
	useEffect(() => setYear(new Date().getFullYear()), []);
	const notice =
		copyright === undefined
			? `© ${year ? `${year} ` : ""}${company}`
			: copyright;

	return (
		<footer
			className={cn(
				"@container shrink-0 border-t border-border text-xs text-muted-foreground",
				className,
			)}
		>
			<div className="flex flex-col gap-5 px-4 py-5 @xl:flex-row @xl:items-end @xl:justify-between @xl:gap-10 @xl:px-6">
				{description && (
					<div className="max-w-sm">
						<div className="text-sm font-medium text-foreground">
							{company}
						</div>
						<p className="mt-1 leading-relaxed">{description}</p>
					</div>
				)}
				<div
					className={cn(
						"flex shrink-0 flex-wrap items-center gap-x-5 gap-y-2",
						description
							? "@xl:flex-col-reverse @xl:items-end"
							: "w-full flex-row-reverse justify-between",
					)}
				>
					{links.length > 0 && (
						<nav aria-label="Legal">
							<ul className="flex flex-wrap gap-x-5 gap-y-2">
								{links.map((link) => (
									<li key={link.label}>
										<Link
											href={link.href}
											className="rounded text-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
										>
											{link.label}
										</Link>
									</li>
								))}
							</ul>
						</nav>
					)}
					<span>{notice}</span>
				</div>
			</div>
		</footer>
	);
}
