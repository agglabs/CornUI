import { type ElementType, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Icon } from "../Icon";

export interface PageHeaderProps {
	title: ReactNode;
	description?: ReactNode;
	/** Link powrotu nad tytułem, np. do listy. */
	back?: { label: string; href: string };
	/** Obok tytułu, np. StatusLabel albo Badge. */
	status?: ReactNode;
	/** Przyciski po prawej. Na telefonie są pod opisem. */
	actions?: ReactNode;
	/** Pod tytułem, zwykle Tabs. */
	children?: ReactNode;
	/** Poziom nagłówka. Domyślnie 1, bo to tytuł całej strony. */
	headingLevel?: 1 | 2 | 3;
	/** Komponent linku z routera, który przyjmuje `href`, np. `Link` z Next.js. */
	linkComponent?: ElementType;
	className?: string;
}

/** Tytuł strony w panelu: mniejszy niż Hero, z przyciskami do pracy. */
export function PageHeader({
	title,
	description,
	back,
	status,
	actions,
	children,
	headingLevel = 1,
	linkComponent: Link = "a",
	className,
}: PageHeaderProps) {
	const Heading = `h${headingLevel}` as const;
	return (
		<div className={cn("@container w-full text-foreground", className)}>
			{back && (
				<Link
					href={back.href}
					className="mb-3 -ml-1 inline-flex items-center gap-1 rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
				>
					<Icon name="chevron-left" className="size-4" />
					{back.label}
				</Link>
			)}
			<div className="flex flex-col gap-4 @xl:flex-row @xl:items-start @xl:justify-between">
				<div className="min-w-0">
					<div className="flex flex-wrap items-center gap-x-3 gap-y-1">
						<Heading className="min-w-0 text-2xl font-medium tracking-tight">
							{title}
						</Heading>
						{status && <div className="text-sm">{status}</div>}
					</div>
					{description && (
						<p className="mt-1.5 max-w-xl text-sm leading-relaxed text-pretty text-muted-foreground">
							{description}
						</p>
					)}
				</div>
				{actions && (
					<div className="flex shrink-0 flex-wrap items-center gap-2">
						{actions}
					</div>
				)}
			</div>
			{children && <div className="mt-6">{children}</div>}
		</div>
	);
}
