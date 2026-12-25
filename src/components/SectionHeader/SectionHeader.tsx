import { type ReactNode } from "react";
import { cn } from "../../lib/cn";

export interface SectionHeaderProps {
	/** Mały tekst nad tytułem. */
	eyebrow?: ReactNode;
	title: ReactNode;
	description?: ReactNode;
	/** Link „See all” albo przyciski. */
	actions?: ReactNode;
	/** `left`: przyciski po prawej. `center`: wszystko na środku. `split`: opis po prawej stronie tytułu. */
	layout?: "left" | "center" | "split";
	/** `lg` na najważniejsze miejsca, np. zachętę na końcu strony. */
	size?: "md" | "lg";
	/** Poziom nagłówka. Domyślnie 2, bo stoi pod tytułem strony. */
	headingLevel?: 1 | 2 | 3 | 4;
	className?: string;
}

const titleSizes = {
	md: "text-2xl @3xl:text-4xl",
	lg: "text-4xl @3xl:text-6xl",
};

/** Tytuł jednej części strony, nad kartami, listą albo tekstem. */
export function SectionHeader({
	eyebrow,
	title,
	description,
	actions,
	layout = "left",
	size = "md",
	headingLevel = 2,
	className,
}: SectionHeaderProps) {
	const Heading = `h${headingLevel}` as const;
	const center = layout === "center";
	const split = layout === "split";
	const about = description && (
		<p
			className={cn(
				"max-w-xl leading-relaxed text-pretty text-muted-foreground",
				size === "lg" && "@3xl:text-lg",
			)}
		>
			{description}
		</p>
	);
	return (
		<div className={cn("@container w-full text-foreground", className)}>
			<div
				className={cn(
					"flex flex-col gap-6",
					center
						? "items-center text-center"
						: split
							? "@3xl:grid @3xl:grid-cols-2 @3xl:gap-10"
							: "@xl:flex-row @xl:items-end @xl:justify-between",
				)}
			>
				<div className="min-w-0">
					{eyebrow && (
						<div className="mb-3 text-sm text-muted-foreground">
							{eyebrow}
						</div>
					)}
					<Heading
						className={cn(
							"max-w-3xl font-medium leading-tight tracking-tight text-balance",
							titleSizes[size],
						)}
					>
						{title}
					</Heading>
					{!split && about && (
						<div
							className={cn(
								"mt-3",
								center && "flex justify-center",
								size === "lg" && "mt-5",
							)}
						>
							{about}
						</div>
					)}
				</div>
				{split ? (
					<div className="grid content-end gap-6">
						{about}
						{actions && (
							<div className="flex flex-wrap items-center gap-3">
								{actions}
							</div>
						)}
					</div>
				) : (
					actions && (
						<div className="flex shrink-0 flex-wrap items-center gap-3">
							{actions}
						</div>
					)
				)}
			</div>
		</div>
	);
}
