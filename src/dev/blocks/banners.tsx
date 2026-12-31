import { useState, type ComponentType } from "react";
import { Badge } from "../../components/Badge";
import { Banner } from "../../components/Banner";
import { Button } from "../../components/Button";
import { Header } from "../../components/Header";
import { Icon } from "../../components/Icon";
import { Block } from "./Block";
import { agglabsLogo } from "./header";
import { PreviewFrame } from "./PreviewFrame";

interface BannerProps {
	href?: string;
	onDismiss?: () => void;
}

const news = [
	"cornUI 0.1 is out.",
	"The command menu now opens with Cmd+K.",
	"Icons live in one component, so you can swap them.",
];

export function NewsBanner() {
	const [index, setIndex] = useState(0);
	const move = (step: number) =>
		setIndex((index + step + news.length) % news.length);
	return (
		<Banner
			variant="secondary"
			align="center"
			action={
				<div className="flex items-center gap-1">
					<Button
						variant="ghost"
						size="sm"
						aria-label="Previous announcement"
						onClick={() => move(-1)}
					>
						<Icon name="chevron-left" />
					</Button>
					<span className="text-xs tabular-nums text-muted-foreground">
						{index + 1} / {news.length}
					</span>
					<Button
						variant="ghost"
						size="sm"
						aria-label="Next announcement"
						onClick={() => move(1)}
					>
						<Icon name="chevron-right" />
					</Button>
				</div>
			}
		>
			<span aria-live="polite">{news[index]}</span>
		</Banner>
	);
}

export function WhiteBanner({ href }: BannerProps) {
	return (
		<Banner icon={<Icon name="asterisk" />} href={href}>
			We’re building Europe’s independent aerospace and security company.
			See our plan.
		</Banner>
	);
}

export function CenteredBanner({ href, onDismiss }: BannerProps) {
	return (
		<Banner align="center" href={href} dismissible onDismiss={onDismiss}>
			Accretion is now open for everyone. Learn more.
		</Banner>
	);
}

export function OutlineBanner({ href, onDismiss }: BannerProps) {
	return (
		<Banner
			variant="outline"
			align="center"
			href={href}
			dismissible
			onDismiss={onDismiss}
		>
			XR-1 Defense is ready to preorder.
		</Banner>
	);
}

export function BadgeBanner({ href, onDismiss }: BannerProps) {
	return (
		<Banner
			variant="secondary"
			icon={<Badge variant="primary">New</Badge>}
			href={href}
			dismissible
			onDismiss={onDismiss}
		>
			One accounts now support passkeys.
		</Banner>
	);
}

export function ButtonBanner({ onDismiss }: BannerProps) {
	return (
		<Banner
			variant="secondary"
			align="center"
			action={<Button size="sm">Sign up</Button>}
			dismissible
			onDismiss={onDismiss}
		>
			Create a One account and get early access.
		</Banner>
	);
}

export function FloatingBanner({ href, onDismiss }: BannerProps) {
	return (
		<Banner
			variant="secondary"
			floating
			icon={<Icon name="asterisk" />}
			href={href}
			dismissible
			onDismiss={onDismiss}
		>
			ZeroTrust is available to download.
		</Banner>
	);
}

export function OutageBanner({ href }: BannerProps) {
	return (
		<Banner
			variant="destructive"
			icon={<Icon name="warning" />}
			href={href}
		>
			Sign-in is not working right now. Check the status page.
		</Banner>
	);
}

/** Przykładowe paski, w blokach Banners i Header. */
export const banners: {
	value: string;
	title: string;
	description: string;
	Banner: ComponentType<BannerProps>;
	source: string;
}[] = [
	{
		value: "white",
		title: "White",
		description: "Strong, with one link. For the most important news.",
		Banner: WhiteBanner,
		source: "WhiteBanner",
	},
	{
		value: "white-centered",
		title: "White, centered",
		description: "The same bar with a close button.",
		Banner: CenteredBanner,
		source: "CenteredBanner",
	},
	{
		value: "outline",
		title: "Outline",
		description: "The color of the page, only a thin line below.",
		Banner: OutlineBanner,
		source: "OutlineBanner",
	},
	{
		value: "dark-with-a-badge",
		title: "Dark with a badge",
		description: "Quiet. For small updates.",
		Banner: BadgeBanner,
		source: "BadgeBanner",
	},
	{
		value: "with-a-button",
		title: "With a button",
		description: "When people should do something right away.",
		Banner: ButtonBanner,
		source: "ButtonBanner",
	},
	{
		value: "floating",
		title: "Floating",
		description: "Rounded, with space around it.",
		Banner: FloatingBanner,
		source: "FloatingBanner",
	},
	{
		value: "several-announcements",
		title: "Several announcements",
		description: "Arrows switch between them.",
		Banner: NewsBanner,
		source: "NewsBanner",
	},
	{
		value: "outage",
		title: "Outage",
		description: "Red, only when something is broken.",
		Banner: OutageBanner,
		source: "OutageBanner",
	},
];

const links = ["Products", "Resources", "Company"].map((label) => ({
	label,
	href: "#banners",
}));

/** Pasek nad małą stroną do przewijania. */
function BannerBlock({
	title,
	description,
	Banner: Example,
	source,
}: (typeof banners)[number]) {
	const [round, setRound] = useState(0);
	const [dismissed, setDismissed] = useState(false);
	return (
		<Block
			title={title}
			description={description}
			source={source}
			actions={
				dismissed && (
					<Button
						variant="secondary"
						size="sm"
						onClick={() => {
							setRound(round + 1);
							setDismissed(false);
						}}
					>
						Show again
					</Button>
				)
			}
		>
			<PreviewFrame label={`${title} preview`} height={300}>
				{/* Klucz na całości: po „Show again” pasek zaczyna od nowa. */}
				<div key={round}>
					<Example
						href="#banners"
						onDismiss={() => setDismissed(true)}
					/>
					<Header
						logo={agglabsLogo}
						logoHref="#banners"
						logoLabel="agglabs"
						items={links}
						cta={<Button size="sm">Get in touch</Button>}
					/>
					<div aria-hidden="true" className="space-y-3 p-4 @3xl:p-6">
						{[
							"w-1/3",
							"w-2/3",
							"w-1/2",
							"w-3/5",
							"w-2/5",
							"w-3/4",
						].map((width) => (
							<div
								key={width}
								className={`${width} h-10 rounded-control bg-surface`}
							/>
						))}
					</div>
				</div>
			</PreviewFrame>
		</Block>
	);
}

export function BannerBlocks() {
	return (
		<div className="space-y-14">
			{banners.map((banner) => (
				<BannerBlock key={banner.value} {...banner} />
			))}
		</div>
	);
}
