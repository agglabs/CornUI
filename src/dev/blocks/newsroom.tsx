import { type ElementType, type ReactNode } from "react";
import {
	ArticleLayout,
	type ArticleAuthor,
} from "../../components/ArticleLayout";
import { buttonVariants } from "../../components/Button";
import { PostCard, PostList, type Post } from "../../components/PostList";
import { SectionHeader } from "../../components/SectionHeader";
import { Block } from "./Block";
import { PreviewFrame } from "./PreviewFrame";
import { SitePreview } from "./SitePreview";
import accretion from "./images/accretion.webp";
import one from "./images/one.webp";
import xr1 from "./images/xr-1.webp";
import zerotrust from "./images/zerotrust.webp";

const newsPath = "/newsroom";

const newsAuthor: ArticleAuthor = {
	name: "Alex Morgan",
	role: "Product team",
};

interface NewsArticle extends Post {
	content: ReactNode;
}

const newsArticles: NewsArticle[] = [
	{
		title: "Accretion is open for everyone",
		href: `${newsPath}/accretion-is-open`,
		date: "2026-12-18",
		category: "Product",
		description:
			"The waiting list is gone. Create an account and start your first project today.",
		minutes: 3,
		image: accretion,
		content: (
			<>
				<p>
					Until now you needed an invitation. From today you only need
					an e-mail address. Everything you know from the preview
					stays where it was, and your projects move over by
					themselves.
				</p>
				<h2>What is new</h2>
				<ul>
					<li>One place for all projects, with search.</li>
					<li>Shared projects, with a role for each person.</li>
					<li>A history of changes that you can go back to.</li>
				</ul>
				<blockquote>
					We removed more than we added. That was the hard part.
				</blockquote>
				<h2>How to start</h2>
				<ol>
					<li>Create an account.</li>
					<li>Name your first project.</li>
					<li>Invite the people you work with.</li>
				</ol>
				<p>
					If something does not work, write to us. A person reads
					every message.
				</p>
			</>
		),
	},
	{
		title: "One account for all our products",
		href: `${newsPath}/one-account`,
		date: "2026-12-04",
		category: "Product",
		description: "Sign in once with One, and every product knows you.",
		minutes: 2,
		image: one,
		keywords: ["login", "passkey"],
		content: (
			<>
				<p>
					Each product used to have its own password. Now there is one
					account, and you can open it with a passkey instead of a
					password.
				</p>
				<h2>What you need to do</h2>
				<p>
					Nothing. The next time you sign in, we ask if you want to
					join your accounts. You can say no and do it later.
				</p>
			</>
		),
	},
	{
		title: "How we draw our products before we build them",
		href: `${newsPath}/how-we-draw`,
		date: "2026-11-20",
		category: "Design",
		description: "Every device starts as a few dashed lines on a grid.",
		minutes: 5,
		sketch: "drone",
		keywords: ["sketch", "drawing"],
		content: (
			<>
				<p>
					A sketch is cheap. You can throw away ten of them before
					lunch, and nobody is sad. That is why we stay with lines for
					as long as we can.
				</p>
				<h2>Lines first, color last</h2>
				<p>
					Without color you see the shape. If a drawing is hard to
					read in one color, more colors will not help.
				</p>
				<h2>When the sketch is ready</h2>
				<p>
					Someone who was not in the room should be able to say what
					it is. Only then do we open the 3D program.
				</p>
			</>
		),
	},
	{
		title: "ZeroTrust checks every request",
		href: `${newsPath}/zerotrust-every-request`,
		date: "2026-11-06",
		category: "Security",
		description: "Being inside the network is no longer enough to get in.",
		minutes: 4,
		image: zerotrust,
		content: (
			<>
				<p>
					Old networks trust everyone who is inside. ZeroTrust asks
					the same questions each time: who are you, which device is
					it, and may you open this.
				</p>
				<h2>What people notice</h2>
				<p>
					Very little. The check happens in the background, and you
					see it only when something is wrong.
				</p>
			</>
		),
	},
	{
		title: "A first look at XR-1",
		href: `${newsPath}/first-look-at-xr-1`,
		date: "2026-10-22",
		category: "Product",
		description: "What it does, who it is for, and what is still missing.",
		minutes: 4,
		image: xr1,
		content: (
			<>
				<p>
					XR-1 is not finished, and we want to show it anyway. This is
					what works today and what we are still working on.
				</p>
				<h2>What works</h2>
				<ul>
					<li>The camera and the live picture.</li>
					<li>Control from a browser.</li>
				</ul>
				<h2>What is missing</h2>
				<p>
					The case is still printed, and the battery is too heavy. We
					will write again when both are solved.
				</p>
			</>
		),
	},
	{
		title: "How to keep your account safe",
		href: `${newsPath}/keep-your-account-safe`,
		date: "2026-10-09",
		category: "Security",
		description: "Three small things that stop most attacks.",
		minutes: 2,
		sketch: "lock",
		keywords: ["passkey", "password"],
		content: (
			<>
				<p>You can do all of this in five minutes.</p>
				<ol>
					<li>Add a passkey, so there is no password to steal.</li>
					<li>Remove devices that you no longer use.</li>
					<li>Save your recovery codes outside your computer.</li>
				</ol>
			</>
		),
	},
	{
		title: "We are looking for people who like to build",
		href: `${newsPath}/people-who-build`,
		date: "2026-09-25",
		category: "Company",
		description: "Open places in software, hardware and design.",
		minutes: 2,
		sketch: "user",
		keywords: ["jobs", "careers"],
		content: (
			<>
				<p>
					We are a small team, so everyone sees the whole product. If
					you like to finish what you start, we should talk.
				</p>
				<h2>How to apply</h2>
				<p>
					Send us one thing you made and two sentences about it. You
					do not need a cover letter.
				</p>
			</>
		),
	},
	{
		title: "What we learned from our first camera",
		href: `${newsPath}/first-camera`,
		date: "2026-09-11",
		category: "Design",
		description: "It was too big, too warm, and it taught us a lot.",
		minutes: 6,
		sketch: "camera",
		content: (
			<>
				<p>
					The first version worked on the table and failed on the
					wall. The sun warmed it up, and the picture stopped.
				</p>
				<h2>What we changed</h2>
				<p>
					The board got smaller, the back became metal, and the camera
					now lowers its own quality before it gets too warm.
				</p>
			</>
		),
	},
];

export function NewsroomPage({
	linkComponent,
}: {
	linkComponent?: ElementType;
}) {
	return (
		<main className="@container">
			<div className="mx-auto max-w-page px-4 pb-24 pt-14 @4xl:px-6 @4xl:pt-20">
				<h1 className="mb-10 text-5xl font-medium tracking-tighter @3xl:text-7xl">
					Newsroom
				</h1>
				<PostList posts={newsArticles} linkComponent={linkComponent} />
			</div>
		</main>
	);
}

export function NewsArticlePage({
	path = newsArticles[0].href,
	linkComponent,
}: {
	path?: string;
	linkComponent?: ElementType;
}) {
	const article =
		newsArticles.find((item) => item.href === path) ?? newsArticles[0];
	return (
		<main>
			<ArticleLayout
				title={article.title}
				date={article.date}
				category={article.category}
				description={article.description}
				minutes={article.minutes}
				image={article.image}
				sketch={article.sketch}
				author={newsAuthor}
				back={{ label: "Newsroom", href: newsPath }}
				linkComponent={linkComponent}
			>
				{article.content}
			</ArticleLayout>
		</main>
	);
}

export function LatestNews() {
	return (
		<section className="@container mx-auto max-w-page px-4 py-16 @4xl:px-6">
			<SectionHeader
				title="Latest news"
				actions={
					<a
						href={newsPath}
						className={buttonVariants({ variant: "secondary" })}
					>
						See all
					</a>
				}
			/>
			<ul className="mt-10 grid gap-x-6 gap-y-12 @xl:grid-cols-2 @4xl:grid-cols-3">
				{newsArticles.slice(0, 3).map((article) => (
					<li key={article.href}>
						<PostCard
							title={article.title}
							href={article.href}
							date={article.date}
							category={article.category}
							description={article.description}
							image={article.image}
							sketch={article.sketch}
						/>
					</li>
				))}
			</ul>
		</section>
	);
}

export function NewsArchive() {
	return (
		<section className="@container mx-auto max-w-page px-4 py-16 @4xl:px-6">
			<SectionHeader title="All posts" className="mb-10" />
			<PostList
				posts={newsArticles}
				layout="list"
				featured={false}
				searchable={false}
				headingLevel={3}
			/>
		</section>
	);
}

const isArticle = (path: string) =>
	newsArticles.some((article) => article.href === path);

/** Linki w podglądzie nie wychodzą ze strony. */
function StaticPreview({
	label,
	height,
	children,
}: {
	label: string;
	height: number;
	children: ReactNode;
}) {
	return (
		<div
			onClick={(event) => {
				if ((event.target as HTMLElement).closest("a"))
					event.preventDefault();
			}}
		>
			<PreviewFrame label={`${label} preview`} height={height}>
				{children}
			</PreviewFrame>
		</div>
	);
}

export function NewsroomBlocks() {
	return (
		<div className="space-y-16">
			<Block
				title="Newsroom"
				description="The newest post is on top. Click any post to read it."
				source="NewsroomPage"
				devices
			>
				<SitePreview
					label="Newsroom"
					start={newsPath}
					height={900}
					hasPage={(path) => path === newsPath || isArticle(path)}
				>
					{(path) =>
						isArticle(path) ? (
							<NewsArticlePage key={path} path={path} />
						) : (
							<NewsroomPage />
						)
					}
				</SitePreview>
			</Block>
			<Block
				title="Article"
				description="One post: a title, the author, a cover and the text."
				source="NewsArticlePage"
				devices
			>
				<SitePreview
					label="Article"
					start={newsArticles[2].href}
					height={800}
					hasPage={isArticle}
				>
					{(path) => <NewsArticlePage key={path} path={path} />}
				</SitePreview>
			</Block>
			<Block
				title="Latest news"
				description="Three posts for the home page."
				source="LatestNews"
				devices
			>
				<StaticPreview label="Latest news" height={680}>
					<LatestNews />
				</StaticPreview>
			</Block>
			<Block
				title="Archive"
				description="Only dates and titles, for a long list."
				source="NewsArchive"
				devices
			>
				<StaticPreview label="Archive" height={680}>
					<NewsArchive />
				</StaticPreview>
			</Block>
		</div>
	);
}
