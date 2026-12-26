import { type ReactNode } from "react";
import { ArticleLayout } from "../components/ArticleLayout";
import { PostCard, PostList } from "../components/PostList";
import { PreviewFrame } from "./blocks/PreviewFrame";

function PostCardDemo() {
	return (
		<div className="@container w-full space-y-12">
			<PostCard
				layout="featured"
				title="A new way to sign in"
				href="#post-card"
				date="2026-12-18"
				category="Product"
				description="No password to remember, and nothing to steal."
				minutes={3}
				sketch="lock"
			/>
			<PostCard
				title="How we test in the rain"
				href="#post-card"
				date="2026-12-04"
				category="Design"
				description="A bucket, a ladder and a lot of towels."
				sketch="camera"
				className="max-w-sm"
			/>
			<PostCard
				layout="row"
				title="Our office has moved"
				href="#post-card"
				date="2026-11-20"
				category="Company"
			/>
		</div>
	);
}

function PostListDemo() {
	return (
		<PostList
			featured={false}
			pageSize={3}
			posts={[
				{
					title: "A new way to sign in",
					href: "#post-list",
					date: "2026-12-18",
					category: "Product",
					sketch: "lock",
				},
				{
					title: "How we test in the rain",
					href: "#post-list?rain",
					date: "2026-12-04",
					category: "Design",
					sketch: "camera",
				},
				{
					title: "Our office has moved",
					href: "#post-list?office",
					date: "2026-11-20",
					category: "Company",
					sketch: "box",
				},
				{
					title: "What the numbers say",
					href: "#post-list?numbers",
					date: "2026-11-06",
					category: "Company",
					sketch: "chart",
				},
			]}
		/>
	);
}

function ArticleLayoutDemo() {
	return (
		<PreviewFrame label="ArticleLayout preview" height={640}>
			<ArticleLayout
				title="How we test in the rain"
				date="2026-12-04"
				category="Design"
				description="A bucket, a ladder and a lot of towels."
				minutes={3}
				author={{ name: "Alex Morgan", role: "Hardware" }}
				sketch="camera"
				back={{ label: "All posts", href: "#article-layout" }}
			>
				<p>
					Write plain paragraphs, headings and lists. They already
					look right.
				</p>
				<h2>A heading</h2>
				<p>A quote stands out by itself:</p>
				<blockquote>If it survives Monday, it is ready.</blockquote>
			</ArticleLayout>
		</PreviewFrame>
	);
}

export const newsComponents: {
	id: string;
	name: string;
	description: string;
	render: () => ReactNode;
}[] = [
	{
		id: "post-card",
		name: "PostCard",
		description:
			"One post in three looks: a card, a big one for the top of the page and a single row.",
		render: () => <PostCardDemo />,
	},
	{
		id: "post-list",
		name: "PostList",
		description:
			"Posts from the newest, with categories, search and a button for more.",
		render: () => <PostListDemo />,
	},
	{
		id: "article-layout",
		name: "ArticleLayout",
		description: "The page of one post: title, author, cover and text.",
		render: () => <ArticleLayoutDemo />,
	},
];
