import { type ReactNode } from "react";
import { cn } from "../../lib/cn";

export interface LogoItem {
	/** Nazwa firmy dla czytników ekranu. */
	name: string;
	/** Obrazek albo SVG. */
	logo: ReactNode;
	href?: string;
}

export interface LogoRowProps {
	/** Krótki tekst nad logotypami, np. „Works with”. */
	title?: ReactNode;
	items: LogoItem[];
	className?: string;
}

/** Logotypy firm w jednym kolorze: partnerzy, klienci albo integracje. */
export function LogoRow({ title, items, className }: LogoRowProps) {
	return (
		<div className={cn("w-full text-center text-foreground", className)}>
			{title && (
				<p className="mb-8 text-sm text-muted-foreground">{title}</p>
			)}
			<ul className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
				{items.map(({ name, logo, href }) => {
					const content = (
						<>
							<span
								aria-hidden="true"
								// Kolorowe logo w pliku też robi się białe.
								className="flex items-center gap-2.5 text-lg font-medium tracking-tight [&>:is(img,svg)]:h-7 [&>:is(img,svg)]:w-auto [&>img]:brightness-0 [&>img]:invert [[data-theme=light]_&>img]:invert-0"
							>
								{logo}
							</span>
							<span className="sr-only">{name}</span>
						</>
					);
					return (
						<li key={name}>
							{href ? (
								<a
									href={href}
									target="_blank"
									rel="noreferrer"
									className="block rounded-md opacity-60 transition-opacity hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
								>
									{content}
								</a>
							) : (
								<span className="block opacity-60">
									{content}
								</span>
							)}
						</li>
					);
				})}
			</ul>
		</div>
	);
}
