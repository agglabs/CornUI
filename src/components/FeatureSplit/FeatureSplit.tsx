import { type ReactNode } from "react";
import { cn } from "../../lib/cn";

export interface FeaturePoint {
	title: string;
	description?: ReactNode;
	icon?: ReactNode;
}

export interface FeatureSplitProps {
	/** Mały tekst nad tytułem. */
	eyebrow?: ReactNode;
	title: ReactNode;
	description?: ReactNode;
	/** Krótka lista pod opisem. */
	points?: FeaturePoint[];
	actions?: ReactNode;
	/** Obrazek, film albo Sketch. */
	media: ReactNode;
	/** Obrazek po lewej. Dobrze wygląda co drugi raz. */
	reverse?: boolean;
	headingLevel?: 2 | 3 | 4;
	className?: string;
}

/** Jedna rzecz opisana dokładniej: tekst z listą obok dużego obrazka. */
export function FeatureSplit({
	eyebrow,
	title,
	description,
	points = [],
	actions,
	media,
	reverse = false,
	headingLevel = 2,
	className,
}: FeatureSplitProps) {
	const Heading = `h${headingLevel}` as const;
	return (
		<div className={cn("@container w-full text-foreground", className)}>
			<div className="grid items-center gap-10 @3xl:grid-cols-2 @3xl:gap-16">
				<div className="min-w-0">
					{eyebrow && (
						<div className="mb-3 text-sm text-muted-foreground">
							{eyebrow}
						</div>
					)}
					<Heading className="text-3xl font-medium leading-tight tracking-tight text-balance @3xl:text-4xl">
						{title}
					</Heading>
					{description && (
						<p className="mt-4 max-w-lg leading-relaxed text-pretty text-muted-foreground @3xl:text-lg">
							{description}
						</p>
					)}
					{points.length > 0 && (
						<ul className="mt-8 divide-y divide-border border-y border-border">
							{points.map((point) => (
								<li
									key={point.title}
									className="flex gap-4 py-4"
								>
									{point.icon && (
										<span className="mt-0.5 flex shrink-0 [&_svg]:size-5">
											{point.icon}
										</span>
									)}
									<div className="min-w-0">
										<div className="font-medium">
											{point.title}
										</div>
										{point.description && (
											<p className="mt-0.5 text-pretty text-muted-foreground">
												{point.description}
											</p>
										)}
									</div>
								</li>
							))}
						</ul>
					)}
					{actions && (
						<div className="mt-8 flex flex-wrap items-center gap-3">
							{actions}
						</div>
					)}
				</div>
				<div
					className={cn(
						"flex aspect-square min-w-0 items-center justify-center overflow-hidden rounded-panel border border-border bg-surface",
						"[&>:is(img,video)]:size-full [&>:is(img,video)]:object-cover [&>svg]:h-3/5",
						// Na telefonie tekst zostaje nad obrazkiem.
						reverse && "@3xl:order-first",
					)}
				>
					{media}
				</div>
			</div>
		</div>
	);
}
