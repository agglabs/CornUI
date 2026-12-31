import { type ReactNode } from "react";
import { Blueprint } from "../components/Blueprint";
import { Button } from "../components/Button";
import { CallToAction } from "../components/CallToAction";
import { FeatureGrid } from "../components/FeatureGrid";
import { FeatureSplit } from "../components/FeatureSplit";
import { Hero } from "../components/Hero";
import { Icon } from "../components/Icon";
import { LogoRow } from "../components/LogoRow";
import { NumberRow } from "../components/NumberRow";
import { Sketch } from "../components/Sketch";
import { Testimonials } from "../components/Testimonials";
import { PreviewFrame } from "./blocks/PreviewFrame";

function BlueprintDemo() {
	return (
		<div className="relative flex h-80 w-full items-center justify-center overflow-hidden rounded-panel border border-border">
			<Blueprint size={80} />
			<p className="relative text-2xl font-medium tracking-tight">
				Anything on top
			</p>
		</div>
	);
}

function CallToActionDemo() {
	return (
		<CallToAction
			title="Ready to start?"
			description="It takes two minutes, and you can leave whenever you want."
			actions={
				<>
					<Button size="lg">Create an account</Button>
					<Button size="lg" variant="secondary">
						Talk to us
					</Button>
				</>
			}
		/>
	);
}

function FeatureGridDemo() {
	return (
		<FeatureGrid
			items={[
				{
					title: "Live picture",
					description: "Open it in a browser. No app to install.",
					sketch: "camera",
					size: "large",
					href: "#feature-grid",
				},
				{
					title: "Alerts",
					description: "Only when something really happens.",
					sketch: "bell",
				},
				{
					title: "Private",
					description: "Only you can open your recordings.",
					sketch: "lock",
				},
				{
					title: "Fast setup",
					description: "Plug it in and scan the code.",
					icon: <Icon name="zap" />,
				},
				{
					title: "Works with others",
					description: "Connect it to the tools you already use.",
					icon: <Icon name="layers" />,
				},
				{
					title: "Help from people",
					description: "A person answers, not a machine.",
					icon: <Icon name="user" />,
				},
			]}
		/>
	);
}

function FeatureSplitDemo() {
	return (
		<FeatureSplit
			eyebrow="Privacy"
			title="Your data stays yours"
			description="We made the safe choice the easy one."
			points={[
				{
					title: "Encrypted",
					description: "On the way and on the disk.",
					icon: <Icon name="check" />,
				},
				{
					title: "Yours to take",
					description: "Download everything with one click.",
					icon: <Icon name="check" />,
				},
			]}
			actions={<Button variant="secondary">Read more</Button>}
			media={<Sketch name="lock" />}
		/>
	);
}

function HeroDemo() {
	return (
		<PreviewFrame label="Hero preview" height={560}>
			<Hero
				fullHeight
				background={<Blueprint />}
				title="Made to be used every day"
				description="One sentence that says what you do."
				actions={<Button size="lg">Get started</Button>}
			/>
		</PreviewFrame>
	);
}

function LogoRowDemo() {
	return (
		<LogoRow
			title="Works with"
			items={[
				{
					name: "Orbit",
					logo: (
						<>
							<Icon name="globe" /> Orbit
						</>
					),
				},
				{
					name: "Stackline",
					logo: (
						<>
							<Icon name="layers" /> Stackline
						</>
					),
				},
				{
					name: "Fieldwork",
					logo: (
						<>
							<Icon name="target" /> Fieldwork
						</>
					),
				},
				{
					name: "Voltage",
					logo: (
						<>
							<Icon name="zap" /> Voltage
						</>
					),
				},
			]}
		/>
	);
}

function NumberRowDemo() {
	return (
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
			]}
		/>
	);
}

function TestimonialsDemo() {
	return (
		<Testimonials
			items={[
				{
					quote: "We set it up during lunch and forgot about it. That is the best thing I can say.",
					name: "Alex Morgan",
					role: "Example customer",
				},
				{
					quote: "The first tool my whole team uses without being asked.",
					name: "Sam Rivera",
					role: "Example customer",
				},
				{
					quote: "It does one thing and does it well.",
					name: "Kim Lee",
					role: "Example customer",
				},
			]}
		/>
	);
}

export const sectionComponents: {
	id: string;
	name: string;
	description: string;
	render: () => ReactNode;
}[] = [
	{
		id: "blueprint",
		name: "Blueprint",
		description:
			"A background of dashed lines, like technical paper. It is quieter in the middle, where the text is.",
		render: () => <BlueprintDemo />,
	},
	{
		id: "call-to-action",
		name: "CallToAction",
		description:
			"The last thing on a page: one sentence and one button. Put it right above the footer.",
		render: () => <CallToActionDemo />,
	},
	{
		id: "feature-grid",
		name: "FeatureGrid",
		description:
			"Tiles in three sizes, with a sketch, an icon or a photo. For features, or for the products themselves.",
		render: () => <FeatureGridDemo />,
	},
	{
		id: "feature-split",
		name: "FeatureSplit",
		description:
			"One thing explained better: text and a short list next to a big picture.",
		render: () => <FeatureSplitDemo />,
	},
	{
		id: "hero",
		name: "Hero",
		description:
			"The big title at the very top. In the middle, on the left, next to a picture or on a photo. More looks are in Blocks, under Headings.",
		render: () => <HeroDemo />,
	},
	{
		id: "logo-row",
		name: "LogoRow",
		description:
			"Logos of partners or customers. Files in color turn white by themselves.",
		render: () => <LogoRowDemo />,
	},
	{
		id: "number-row",
		name: "NumberRow",
		description: "A few big numbers that say it faster than text.",
		render: () => <NumberRowDemo />,
	},
	{
		id: "testimonials",
		name: "Testimonials",
		description:
			"What customers say, as cards or as one big quote. Use only real words from real people.",
		render: () => <TestimonialsDemo />,
	},
];
