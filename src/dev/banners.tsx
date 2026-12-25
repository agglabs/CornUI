import { useState, type ReactNode } from "react";
import { Badge } from "../components/Badge";
import { Banner } from "../components/Banner";
import { Button } from "../components/Button";
import { Icon } from "../components/Icon";

interface BannerExample {
	value: string;
	title: string;
	description: string;
	render: (props: { href: string; onDismiss: () => void }) => ReactNode;
}

const news = [
	"cornUI 0.1 is out with 46 components.",
	"The command menu now opens with Cmd+K.",
	"Icons live in one component, so you can swap them.",
];

function NewsBanner() {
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

/** Przykładowe paski, na stronach Banners i Header. */
export const banners: BannerExample[] = [
	{
		value: "white",
		title: "White",
		description: "Strong, with one link. For the most important news.",
		render: ({ href }) => (
			<Banner icon={<Icon name="asterisk" />} href={href}>
				We’re building Europe’s independent aerospace and security
				company. See our plan.
			</Banner>
		),
	},
	{
		value: "white-centered",
		title: "White, centered",
		description: "The same bar with a close button.",
		render: ({ href, onDismiss }) => (
			<Banner
				align="center"
				href={href}
				dismissible
				onDismiss={onDismiss}
			>
				Accretion is now open for everyone. Learn more.
			</Banner>
		),
	},
	{
		value: "outline",
		title: "Outline",
		description: "The color of the page, only a thin line below.",
		render: ({ href, onDismiss }) => (
			<Banner
				variant="outline"
				align="center"
				href={href}
				dismissible
				onDismiss={onDismiss}
			>
				XR-1 Defense is ready to preorder.
			</Banner>
		),
	},
	{
		value: "dark-with-a-badge",
		title: "Dark with a badge",
		description: "Quiet. For small updates.",
		render: ({ href, onDismiss }) => (
			<Banner
				variant="secondary"
				icon={<Badge variant="primary">New</Badge>}
				href={href}
				dismissible
				onDismiss={onDismiss}
			>
				One accounts now support passkeys.
			</Banner>
		),
	},
	{
		value: "with-a-button",
		title: "With a button",
		description: "When people should do something right away.",
		render: ({ onDismiss }) => (
			<Banner
				variant="secondary"
				align="center"
				action={<Button size="sm">Sign up</Button>}
				dismissible
				onDismiss={onDismiss}
			>
				Create a One account and get early access.
			</Banner>
		),
	},
	{
		value: "floating",
		title: "Floating",
		description: "Rounded, with space around it.",
		render: ({ href, onDismiss }) => (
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
		),
	},
	{
		value: "several-announcements",
		title: "Several announcements",
		description: "Arrows switch between them.",
		render: () => <NewsBanner />,
	},
	{
		value: "outage",
		title: "Outage",
		description: "Red, only when something is broken.",
		render: ({ href }) => (
			<Banner
				variant="destructive"
				icon={<Icon name="warning" />}
				href={href}
			>
				Sign-in is not working right now. Check the status page.
			</Banner>
		),
	},
];
