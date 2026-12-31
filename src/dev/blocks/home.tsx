import { type ReactNode } from "react";
import { Blueprint } from "../../components/Blueprint";
import { buttonVariants } from "../../components/Button";
import { CallToAction } from "../../components/CallToAction";
import { FeatureGrid } from "../../components/FeatureGrid";
import { FeatureSplit } from "../../components/FeatureSplit";
import { Hero } from "../../components/Hero";
import { Icon } from "../../components/Icon";
import { NumberRow } from "../../components/NumberRow";
import { SectionHeader } from "../../components/SectionHeader";
import { Sketch } from "../../components/Sketch";
import { Testimonials } from "../../components/Testimonials";
import { Block } from "./Block";
import { SitePreview } from "./SitePreview";
import accretion from "./images/accretion.webp";
import one from "./images/one.webp";
import xr1 from "./images/xr-1.webp";
import zerotrust from "./images/zerotrust.webp";

const homePath = "/";

/** Strona firmy: najpierw produkty, potem to, co je łączy. */
export function CompanyHome() {
	return (
		<main className="@container">
			<Hero
				fullHeight
				background={<Blueprint />}
				title="Technology for a more secure future"
				description="Hardware and software made by one team, from the first sketch to the finished product."
				actions={
					<>
						<a
							href="#products"
							className={buttonVariants({ size: "lg" })}
						>
							See products
						</a>
						<a
							href="/contact"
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
			<div className="mx-auto max-w-page space-y-28 px-4 pb-24 @4xl:px-6">
				<section id="products" className="scroll-mt-24">
					<SectionHeader
						title="Our products"
						description="Each one works alone. Together they work better."
					/>
					<FeatureGrid
						className="mt-10"
						items={[
							{
								title: "XR-1 Defense",
								description: "See more, sooner.",
								href: "/xr-1",
								image: xr1,
								size: "large",
							},
							{
								title: "Accretion",
								description:
									"Everything you know, in one place.",
								href: "/accretion",
								image: accretion,
							},
							{
								title: "One",
								description: "One account for everything.",
								href: "/one",
								image: one,
							},
							{
								title: "ZeroTrust",
								description: "Nobody gets in without a check.",
								href: "/zerotrust",
								image: zerotrust,
							},
							{
								title: "Sky Camera",
								description: "Live picture from any place.",
								href: "/sky-camera",
								sketch: "camera",
								size: "wide",
							},
						]}
					/>
				</section>
				<FeatureSplit
					title="Drawn first, built second"
					description="Every device starts as a few dashed lines. We throw away ten sketches before we build one thing."
					points={[
						{
							title: "One team",
							description:
								"The people who draw it also build it.",
							icon: <Icon name="user" />,
						},
						{
							title: "Repair, not replace",
							description: "Every part can be bought separately.",
							icon: <Icon name="wrench" />,
						},
					]}
					media={<Sketch name="drone" />}
				/>
				<FeatureSplit
					reverse
					title="Private from the start"
					description="We cannot sell data that we do not have."
					points={[
						{
							title: "Your key",
							description: "Only you can open your recordings.",
							icon: <Icon name="check" />,
						},
						{
							title: "Your copy",
							description:
								"Take everything with you at any time.",
							icon: <Icon name="check" />,
						},
					]}
					media={<Sketch name="lock" />}
				/>
				<CallToAction
					title="Tell us what you are building"
					description="A person reads every message."
					actions={
						<a
							href="/contact"
							className={buttonVariants({ size: "lg" })}
						>
							Get in touch
						</a>
					}
				/>
			</div>
		</main>
	);
}

/** Strona jednego produktu: zdjęcie, liczby, funkcje i słowa klientów. */
export function ProductHome() {
	return (
		<main className="@container">
			<Hero
				layout="split"
				eyebrow="Sky Camera"
				title="See any place from here"
				description="A small camera that sends a live picture to your browser."
				background={
					// Linie tylko za rysunkiem, a nie pod tekstem.
					<Blueprint className="hidden mask-[radial-gradient(ellipse_at_75%_50%,#000_15%,transparent_45%)] @3xl:block" />
				}
				actions={
					<>
						<a
							href="/buy"
							className={buttonVariants({ size: "lg" })}
						>
							Buy now
						</a>
						<a
							href="#features"
							className={buttonVariants({
								variant: "secondary",
								size: "lg",
							})}
						>
							How it works
						</a>
					</>
				}
				media={<Sketch name="camera" guides={false} className="h-64" />}
			/>
			<div className="mx-auto max-w-page space-y-28 px-4 pb-24 @4xl:px-6">
				<NumberRow
					items={[
						{
							value: "24 h",
							label: "Battery",
							description: "On one charge.",
						},
						{
							value: "180 g",
							label: "Weight",
							description: "Less than a phone.",
						},
						{
							value: "4K",
							label: "Picture",
							description: "Day and night.",
						},
						{
							value: "2 min",
							label: "Setup",
							description: "Plug it in, scan the code.",
						},
					]}
				/>
				<section id="features" className="scroll-mt-24">
					<SectionHeader
						layout="center"
						title="Small outside, clever inside"
					/>
					<FeatureGrid
						className="mt-10"
						items={[
							{
								title: "It knows what matters",
								description:
									"A person, a car or just the wind. You hear only about the first two.",
								sketch: "bell",
								size: "wide",
							},
							{
								title: "Only for you",
								description:
									"Nobody else can open the picture.",
								sketch: "lock",
							},
							{
								title: "Finds the moment",
								description: "Search a whole day in seconds.",
								sketch: "search",
							},
							{
								title: "Plug and forget",
								description:
									"It updates by itself at night and comes back on after a power cut.",
								sketch: "plug",
								size: "wide",
							},
						]}
					/>
				</section>
				<Testimonials
					layout="single"
					items={[
						{
							quote: "We set it up during lunch and forgot about it.",
							name: "Alex Morgan",
							role: "Example customer",
						},
					]}
				/>
				<CallToAction
					title="Put it where you cannot be"
					actions={
						<a
							href="/buy"
							className={buttonVariants({ size: "lg" })}
						>
							Buy now
						</a>
					}
				/>
			</div>
		</main>
	);
}

const pages: {
	title: string;
	description: string;
	source: string;
	example: ReactNode;
}[] = [
	{
		title: "Company",
		description:
			"For a company with a few products. The first screen says what you do, the tiles lead further.",
		source: "CompanyHome",
		example: <CompanyHome />,
	},
	{
		title: "One product",
		description:
			"For a single product: what it is, the numbers, the details and one button to buy it.",
		source: "ProductHome",
		example: <ProductHome />,
	},
];

export function HomeBlocks() {
	return (
		<div className="space-y-16">
			{pages.map(({ title, description, source, example }) => (
				<Block
					key={title}
					title={title}
					description={description}
					source={source}
					devices
				>
					<SitePreview
						label={title}
						start={homePath}
						height={840}
						hasPage={(path) => path === homePath}
					>
						{() => example}
					</SitePreview>
				</Block>
			))}
		</div>
	);
}
