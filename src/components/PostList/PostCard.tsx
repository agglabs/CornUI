import { type ElementType } from "react";
import { cn } from "../../lib/cn";
import { formatDate } from "../../lib/formatDate";
import { type SketchName } from "../Sketch";
import { PostCover } from "./PostCover";
import { withLoading } from "../Loading";

export interface PostCardProps {
	title: string;
	href: string;
	/** Dzień publikacji, np. „2026-12-26”. */
	date: string;
	category?: string;
	/** Jedno albo dwa zdania. */
	description?: string;
	/** Czas czytania w minutach. */
	minutes?: number;
	image?: string;
	/** Rysunek, gdy nie ma zdjęcia. */
	sketch?: SketchName;
	/** `featured`: duży wpis na górze. `row`: jeden wiersz bez okładki. */
	layout?: "card" | "featured" | "row";
	headingLevel?: 2 | 3 | 4;
	/** Język daty. */
	locale?: string;
	/** Komponent linku z routera, który przyjmuje `href`. */
	linkComponent?: ElementType;
	className?: string;
}

function PostCardView({
	title,
	href,
	date,
	category,
	description,
	minutes,
	image,
	sketch,
	layout = "card",
	headingLevel = 3,
	locale,
	linkComponent: Link = "a",
	className,
}: PostCardProps) {
	const Heading = `h${headingLevel}` as const;
	const link = (
		<Link
			href={href}
			className="outline-none after:absolute after:inset-0 after:rounded-panel"
		>
			{title}
		</Link>
	);
	const time = <time dateTime={date}>{formatDate(date, locale)}</time>;
	const focus =
		"has-focus-visible:rounded-panel has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-primary";

	if (layout === "row")
		return (
			<article
				className={cn(
					"group/post relative flex flex-col gap-x-8 gap-y-1 py-5 text-foreground @2xl:flex-row @2xl:items-baseline",
					focus,
					className,
				)}
			>
				<div className="shrink-0 text-sm text-muted-foreground @2xl:w-40">
					{time}
				</div>
				<Heading className="min-w-0 flex-1 font-medium text-pretty underline-offset-4 group-hover/post:underline">
					{link}
				</Heading>
				{category && (
					<div className="text-sm text-muted-foreground">
						{category}
					</div>
				)}
			</article>
		);

	const featured = layout === "featured";
	return (
		<article
			className={cn(
				"group/post relative flex flex-col text-foreground",
				featured
					? "gap-6 @3xl:flex-row @3xl:items-center @3xl:gap-12"
					: "gap-5",
				focus,
				className,
			)}
		>
			<PostCover
				image={image}
				sketch={sketch}
				className={cn(
					featured
						? "aspect-[4/3] w-full shrink-0 @3xl:w-3/5"
						: "aspect-[4/3]",
				)}
			/>
			<div className="min-w-0">
				<div className="flex flex-wrap gap-x-3 text-sm text-muted-foreground">
					{category && (
						<span className="text-foreground">{category}</span>
					)}
					{time}
				</div>
				<Heading
					className={cn(
						"mt-2 font-medium tracking-tight text-balance",
						featured
							? "text-3xl leading-tight @3xl:mt-4 @4xl:text-5xl @4xl:tracking-tighter"
							: "text-lg leading-snug",
					)}
				>
					{link}
				</Heading>
				{description && (
					<p
						className={cn(
							"leading-relaxed text-pretty text-muted-foreground",
							featured ? "mt-4" : "mt-2 text-sm",
						)}
					>
						{description}
					</p>
				)}
				{minutes !== undefined && featured && (
					<p className="mt-4 text-sm text-muted-foreground">
						{minutes} min read
					</p>
				)}
			</div>
		</article>
	);
}

/** Jeden wpis na blogu albo w newsroomie. Cały jest linkiem. */
export const PostCard = withLoading<PostCardProps>("PostCard", PostCardView, {
	title: "A title of the post",
	date: "2027-01-01",
	category: "Category",
	description: "One or two sentences that say what this post is about.",
});
