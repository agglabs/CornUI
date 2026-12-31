import { useState, type ReactNode } from "react";
import { Button, buttonVariants } from "../../components/Button";
import { Hero } from "../../components/Hero";
import { Icon } from "../../components/Icon";
import { PageHeader } from "../../components/PageHeader";
import { SectionHeader } from "../../components/SectionHeader";
import { Sketch } from "../../components/Sketch";
import { StatusLabel } from "../../components/StatusLabel";
import { Tabs } from "../../components/Tabs";
import { Block } from "./Block";
import { PreviewFrame } from "./PreviewFrame";
import accretion from "./images/accretion.webp";
import one from "./images/one.webp";
import xr1 from "./images/xr-1.webp";
import zerotrust from "./images/zerotrust.webp";

const here = "#headings";

export function HomeHero() {
	return (
		<Hero
			eyebrow="Built in Europe"
			title="Technology for a more secure future"
			description="Hardware and software made by one team, from the first sketch to the finished product."
			actions={
				<>
					<a href={here} className={buttonVariants({ size: "lg" })}>
						See products
					</a>
					<a
						href={here}
						className={buttonVariants({
							variant: "secondary",
							size: "lg",
						})}
					>
						Get in touch
					</a>
				</>
			}
		/>
	);
}

export function ProductHero() {
	return (
		<Hero
			layout="split"
			eyebrow="Accretion"
			title="Everything you know, in one place"
			description="Search your files, notes and messages with one question."
			actions={
				<>
					<a href={here} className={buttonVariants()}>
						Try it free
					</a>
					<a
						href={here}
						className={buttonVariants({ variant: "secondary" })}
					>
						Documentation
					</a>
				</>
			}
			media={<img src={accretion} alt="" />}
		/>
	);
}

export function LaunchHero() {
	return (
		<Hero
			layout="cover"
			eyebrow="New"
			title="XR-1 Defense"
			description="See more, sooner. Preorders are open."
			actions={
				<a href={here} className={buttonVariants({ size: "lg" })}>
					Preorder
				</a>
			}
			media={
				// Zbliżenie na samą fakturę, bez logo ze środka obrazka.
				<img
					src={xr1}
					alt=""
					className="origin-top scale-250 object-top"
				/>
			}
		/>
	);
}

export function SubpageHero() {
	return (
		<Hero
			layout="left"
			eyebrow="Careers"
			title="Build things that did not exist before"
			description="We are a small team. Everyone here designs, builds and ships."
			actions={
				<a href={here} className={buttonVariants()}>
					See open roles
				</a>
			}
		/>
	);
}

export function SketchHero() {
	return (
		<Hero
			layout="split"
			eyebrow="SDKs"
			title="Connect your own drone"
			description="A few lines of code, and the picture is in your app."
			actions={
				<a href={here} className={buttonVariants()}>
					Read the docs
				</a>
			}
			media={<Sketch name="drone" className="h-64" />}
		/>
	);
}

export function ArticleHero() {
	return (
		<Hero
			layout="left"
			eyebrow={
				<>
					Newsroom,{" "}
					<time dateTime="2026-12-12">12 December 2026</time>
				</>
			}
			title="Accretion is now open for everyone"
			description="After a year of testing with a small group, anyone can create an account today."
			media={<img src={one} alt="" />}
		/>
	);
}

export function SectionTitle() {
	return (
		<SectionHeader
			title="Our products"
			description="Made to work together, and well on their own."
			actions={
				<a
					href={here}
					className={buttonVariants({ variant: "secondary" })}
				>
					See all
				</a>
			}
		/>
	);
}

export function SectionStory() {
	return (
		<SectionHeader
			layout="split"
			eyebrow="How we work"
			title="One team, from sketch to product"
			description="The people who draw the first line also write the code and solder the board. Problems are solved where they appear, and nothing gets lost on the way."
		/>
	);
}

export function ClosingTitle() {
	return (
		<SectionHeader
			layout="center"
			size="lg"
			title="Ready to start?"
			description="Tell us what you need. We answer within one day."
			actions={
				<a href={here} className={buttonVariants({ size: "lg" })}>
					Get in touch
				</a>
			}
		/>
	);
}

export function AdminTitle() {
	const [tab, setTab] = useState("live");
	return (
		<PageHeader
			back={{ label: "Devices", href: here }}
			title="Sky Camera"
			status={<StatusLabel state="operational">Online</StatusLabel>}
			description="Last picture a moment ago."
			actions={
				<>
					<Button variant="secondary" size="sm">
						Settings
					</Button>
					<Button size="sm" leftIcon={<Icon name="camera" />}>
						Take photo
					</Button>
				</>
			}
		>
			<Tabs
				aria-label="Sky Camera"
				value={tab}
				onValueChange={setTab}
				items={[
					{ value: "live", label: "Live" },
					{ value: "recordings", label: "Recordings", count: 12 },
					{ value: "activity", label: "Activity" },
				]}
			/>
		</PageHeader>
	);
}

const products = [
	{ name: "Accretion", image: accretion },
	{ name: "One", image: one },
	{ name: "ZeroTrust", image: zerotrust },
];

/** Cała strona z tekstami na swoich miejscach. */
export function WholePage() {
	return (
		<main className="@container">
			<HomeHero />
			<div className="mx-auto max-w-page space-y-28 px-4 pb-28 @4xl:px-6">
				<section>
					<SectionTitle />
					<ul className="mt-10 grid gap-4 @2xl:grid-cols-3">
						{products.map(({ name, image }) => (
							<li key={name}>
								<img
									src={image}
									alt=""
									className="aspect-square w-full rounded-panel object-cover"
								/>
								<h3 className="mt-4 font-medium">{name}</h3>
							</li>
						))}
					</ul>
				</section>
				<SectionStory />
				<ClosingTitle />
			</div>
		</main>
	);
}

const heroes: {
	title: string;
	where: string;
	source: string;
	height: number;
	example: ReactNode;
}[] = [
	{
		title: "Home page",
		where: "At the very top of the home page. Says what you do in one sentence.",
		source: "HomeHero",
		height: 600,
		example: <HomeHero />,
	},
	{
		title: "Product",
		where: "At the top of a product page, next to its picture.",
		source: "ProductHero",
		height: 780,
		example: <ProductHero />,
	},
	{
		title: "Launch",
		where: "At the top of a page about something new. Needs a good, calm photo.",
		source: "LaunchHero",
		height: 600,
		example: <LaunchHero />,
	},
	{
		title: "Subpage",
		where: "At the top of About us, Careers, Contact and similar pages.",
		source: "SubpageHero",
		height: 440,
		example: <SubpageHero />,
	},
	{
		title: "With a sketch",
		where: "At the top of a page that has no photo, such as documentation.",
		source: "SketchHero",
		height: 480,
		example: <SketchHero />,
	},
	{
		title: "Article",
		where: "At the top of one article in the newsroom, with its date.",
		source: "ArticleHero",
		height: 640,
		example: <ArticleHero />,
	},
];

const sections: typeof heroes = [
	{
		title: "Section",
		where: "In the middle of a page, above cards or a list. Use it as often as you need.",
		source: "SectionTitle",
		height: 0,
		example: <SectionTitle />,
	},
	{
		title: "Section with a story",
		where: "Between sections, when the text matters more than pictures.",
		source: "SectionStory",
		height: 0,
		example: <SectionStory />,
	},
	{
		title: "Last call",
		where: "At the end of a page, right above the footer. One per page.",
		source: "ClosingTitle",
		height: 0,
		example: <ClosingTitle />,
	},
	{
		title: "Admin panel",
		where: "At the top of a page in an app, below the navbar. Small, with buttons for work.",
		source: "AdminTitle",
		height: 0,
		example: <AdminTitle />,
	},
];

export function HeadingBlocks() {
	return (
		<div className="space-y-14">
			<Block
				title="Whole page"
				description="Where each text goes: home page title, sections, last call. Scroll to see it."
				source="WholePage"
				devices
			>
				<PreviewFrame label="Whole page preview" height={760}>
					<WholePage />
				</PreviewFrame>
			</Block>
			{heroes.map(({ title, where, source, height, example }) => (
				<Block
					key={title}
					title={title}
					description={where}
					source={source}
					devices
				>
					<PreviewFrame label={`${title} preview`} height={height}>
						{example}
					</PreviewFrame>
				</Block>
			))}
			{sections.map(({ title, where, source, example }) => (
				<Block
					key={title}
					title={title}
					description={where}
					source={source}
					devices
				>
					<div className="rounded-panel border border-border p-5 sm:p-10">
						{example}
					</div>
				</Block>
			))}
		</div>
	);
}
