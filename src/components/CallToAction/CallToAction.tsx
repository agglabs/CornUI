import { type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Blueprint } from "../Blueprint";
import { solidClass } from "../Blueprint/solid";

export interface CallToActionProps {
	title: ReactNode;
	description?: ReactNode;
	/** Jeden główny przycisk, najwyżej dwa. */
	actions: ReactNode;
	/** Tło panelu. Domyślnie Blueprint, a `null` zostawia sam kolor. */
	background?: ReactNode;
	headingLevel?: 2 | 3 | 4;
	className?: string;
}

/** Zachęta na końcu strony, nad stopką. Jedna na stronę. */
export function CallToAction({
	title,
	description,
	actions,
	background = <Blueprint />,
	headingLevel = 2,
	className,
}: CallToActionProps) {
	const Heading = `h${headingLevel}` as const;
	return (
		<div className={cn("@container w-full text-foreground", className)}>
			<div className="relative overflow-hidden rounded-panel bg-tile">
				{background}
				<div
					className={cn(
						"relative flex flex-col items-center px-6 py-20 text-center @3xl:py-28",
						background && solidClass,
					)}
				>
					<Heading className="max-w-3xl text-4xl font-medium leading-[1.05] tracking-tighter text-balance @3xl:text-6xl">
						{title}
					</Heading>
					{description && (
						<p className="mt-5 max-w-lg leading-relaxed text-pretty text-muted-foreground @3xl:text-lg">
							{description}
						</p>
					)}
					<div className="mt-8 flex flex-wrap items-center justify-center gap-3">
						{actions}
					</div>
				</div>
			</div>
		</div>
	);
}
