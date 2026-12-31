import { useRef, useState, type ElementType } from "react";
import { cn } from "../../lib/cn";
import { normalize } from "../../lib/normalize";
import { Button } from "../Button";
import { EmptyState } from "../EmptyState";
import { Icon } from "../Icon";
import { Input } from "../Input";
import { Tabs } from "../Tabs";
import { PostCard, type PostCardProps } from "./PostCard";
import { withLoading } from "../Loading";

export interface Post extends Pick<
	PostCardProps,
	| "title"
	| "href"
	| "date"
	| "category"
	| "description"
	| "minutes"
	| "image"
	| "sketch"
> {
	/** Inne słowa, po których można go znaleźć. */
	keywords?: string[];
}

export interface PostListProps {
	/** Najnowsze same ustawiają się na górze. */
	posts: Post[];
	/** Pokazuje najnowszy wpis jako duży. Znika przy szukaniu i w kategorii. */
	featured?: boolean;
	/** Ile wpisów widać, zanim ktoś kliknie „Show more”. */
	pageSize?: number;
	searchable?: boolean;
	/** `list` to same tytuły, np. dla archiwum. */
	layout?: "grid" | "list";
	headingLevel?: 2 | 3 | 4;
	/** Język daty. */
	locale?: string;
	/** Komponent linku z routera, który przyjmuje `href`. */
	linkComponent?: ElementType;
	className?: string;
}

const ALL = "all";

function PostListView({
	posts,
	featured = true,
	pageSize = 6,
	searchable = true,
	layout = "grid",
	headingLevel = 2,
	locale,
	linkComponent,
	className,
}: PostListProps) {
	const listRef = useRef<HTMLUListElement>(null);
	const [query, setQuery] = useState("");
	const [category, setCategory] = useState(ALL);
	const [limit, setLimit] = useState(pageSize);

	const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
	const categories = [
		...new Set(sorted.flatMap((post) => post.category ?? [])),
	];
	const words = normalize(query).split(/\s+/);
	const found = sorted.filter((post) => {
		const text = normalize(
			[
				post.title,
				post.description,
				post.category,
				...(post.keywords ?? []),
			].join(" "),
		);
		return (
			(category === ALL || post.category === category) &&
			words.every((word) => text.includes(word))
		);
	});
	const filtered = category !== ALL || query.trim() !== "";
	const top = featured && !filtered ? found[0] : undefined;
	const rest = top ? found.slice(1) : found;
	const visible = rest.slice(0, limit);

	const clear = () => {
		setQuery("");
		setCategory(ALL);
		setLimit(pageSize);
	};
	const showMore = () => {
		setLimit(limit + pageSize);
		// Przycisk może zniknąć, więc fokus idzie na pierwszy nowy wpis.
		requestAnimationFrame(() =>
			listRef.current?.children[visible.length]
				?.querySelector("a")
				?.focus({ preventScroll: true }),
		);
	};

	const card = (post: Post, cardLayout: PostCardProps["layout"]) => {
		const { keywords: _, ...props } = post;
		return (
			<PostCard
				layout={cardLayout}
				headingLevel={headingLevel}
				locale={locale}
				linkComponent={linkComponent}
				{...props}
			/>
		);
	};

	return (
		<div className={cn("@container w-full text-foreground", className)}>
			{(categories.length > 1 || searchable) && (
				<div className="mb-10 flex flex-col gap-4 @3xl:flex-row @3xl:items-center @3xl:justify-between">
					{categories.length > 1 && (
						<Tabs
							aria-label="Category"
							variant="pill"
							size="sm"
							value={category}
							onValueChange={(value) => {
								setCategory(value);
								setLimit(pageSize);
							}}
							items={[
								{ value: ALL, label: "All" },
								...categories.map((name) => ({
									value: name,
									label: name,
								})),
							]}
						/>
					)}
					{searchable && (
						<Input
							type="search"
							aria-label="Search posts"
							placeholder="Search"
							leftIcon={<Icon name="search" />}
							value={query}
							onChange={(event) => {
								setQuery(event.target.value);
								setLimit(pageSize);
							}}
							className="@3xl:ml-auto @3xl:max-w-64"
						/>
					)}
				</div>
			)}
			<p role="status" className="sr-only">
				{found.length} {found.length === 1 ? "post" : "posts"}
			</p>
			{top && <div className="mb-16">{card(top, "featured")}</div>}
			{visible.length > 0 && (
				<ul
					ref={listRef}
					className={
						layout === "grid"
							? "grid gap-x-6 gap-y-12 @xl:grid-cols-2 @4xl:grid-cols-3"
							: "divide-y divide-border border-y border-border"
					}
				>
					{visible.map((post) => (
						<li key={post.href}>
							{card(post, layout === "grid" ? "card" : "row")}
						</li>
					))}
				</ul>
			)}
			{found.length === 0 && (
				<EmptyState
					sketch="search"
					title="No posts found"
					description={
						filtered
							? "Try another word or category."
							: "Come back soon."
					}
					headingLevel={headingLevel}
					actions={
						filtered && (
							<Button size="sm" onClick={clear}>
								Show all
							</Button>
						)
					}
				/>
			)}
			{rest.length > limit && (
				<div className="mt-14 flex justify-center">
					<Button variant="secondary" onClick={showMore}>
						Show more
					</Button>
				</div>
			)}
		</div>
	);
}

/** Wpisy z kategoriami i szukaniem, od najnowszego. */
export const PostList = withLoading<PostListProps>("PostList", PostListView, {
	posts: Array.from({ length: 6 }, (_, index) => ({
		title: `A title of the post number ${index}`,
		href: `#${index}`,
		date: "2027-01-01",
		category: "Category",
		description: "One or two sentences that say what this post is about.",
	})),
});
