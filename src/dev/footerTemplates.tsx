import { useState, type ReactNode } from "react";
import { Button } from "../components/Button";
import { Footer } from "../components/Footer";
import {
	SiteFooter,
	type SiteFooterColumn,
	type SiteFooterSocial,
} from "../components/SiteFooter";
import { StatusLabel } from "../components/StatusLabel";
import { Tooltip } from "../components/Tooltip";
import { cn } from "../lib/cn";
import { AgglabsSketch } from "./AgglabsSketch";
import { DeviceSwitch } from "./DeviceSwitch";
import { agglabsHeader, agglabsLogo, PageBody } from "./headerTemplates";
import { PreviewFrame } from "./PreviewFrame";

const here = "#footers";
const company = "AGGL Europe Ltd.";
const links = (...labels: string[]) =>
	labels.map((label) => ({ label, href: here }));

const brand = (path: string) => (
	<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
		<path d={path} />
	</svg>
);

const socials: SiteFooterSocial[] = [
	{
		label: "X",
		href: "https://x.com/agglabs",
		icon: brand(
			"M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.78L17.75 3Zm-1.08 16.2h1.7L7.4 4.72H5.57L16.67 19.2Z",
		),
	},
	{
		label: "GitHub",
		href: "https://github.com/agglabs",
		icon: brand(
			"M12 2C6.48 2 2 6.58 2 12.21c0 4.47 2.87 8.27 6.84 9.6.5.1.68-.22.68-.49 0-.24-.01-1.06-.01-1.93-2.78.62-3.37-1.21-3.37-1.21-.46-1.18-1.11-1.5-1.11-1.5-.91-.63.07-.62.07-.62 1 .07 1.53 1.04 1.53 1.04.89 1.54 2.34 1.1 2.91.84.09-.65.34-1.1.62-1.35-2.22-.26-4.56-1.13-4.56-5.02 0-1.11.39-2.02 1.03-2.73-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.04a9.4 9.4 0 0 1 5 0c1.91-1.31 2.75-1.04 2.75-1.04.55 1.41.2 2.45.1 2.71.64.71 1.03 1.62 1.03 2.73 0 3.9-2.34 4.76-4.57 5.01.35.31.66.92.66 1.86 0 1.34-.01 2.42-.01 2.75 0 .27.18.6.69.49A10.02 10.02 0 0 0 22 12.21C22 6.58 17.52 2 12 2Z",
		),
	},
	{
		label: "Instagram",
		href: "https://www.instagram.com/agglabs",
		icon: brand(
			"M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7Zm0 2h10c1.66 0 3 1.34 3 3v10c0 1.66-1.34 3-3 3H7c-1.66 0-3-1.34-3-3V7c0-1.66 1.34-3 3-3Zm10.5 1.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3ZM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z",
		),
	},
	{
		label: "TikTok",
		href: "https://www.tiktok.com/@agglabs",
		icon: brand(
			"M16.7 2h-3.3v13.1a3.1 3.1 0 1 1-2.6-3.1V8.6a6.5 6.5 0 1 0 6 6.5V8.4a8.2 8.2 0 0 0 4.8 1.5V6.6A4.9 4.9 0 0 1 16.7 2Z",
		),
	},
];

const products = [
	...links("Accretion", "XR-1 Defense", "One", "ZeroTrust"),
	{ label: "Contractso", href: "https://www.contractso.com" },
];

const columns: SiteFooterColumn[] = [
	{ label: "Products", links: products },
	{ label: "SDKs", links: links("Documentation", "Integrations") },
	{
		label: "Resources",
		links: links(
			"Terms of Service",
			"Privacy Policy",
			"Cookie Policy",
			"FAQ",
			"Trust Center",
			"Help Center",
		),
	},
	{
		label: "Company",
		links: links("About us", "Contact", "Careers", "Press Kit"),
	},
	{
		label: "Newsroom",
		href: here,
		links: [
			{
				note: "Nov 20, 2026",
				label: "Introducing Accretion, our space launch program",
				href: here,
			},
			{
				note: "Oct 28, 2026",
				label: "AGG Labs acquires Aeolink Group",
				href: here,
			},
			{
				note: "Oct 14, 2026",
				label: "Meet XR-1 FALCON, a new era of UAV",
				href: here,
			},
		],
	},
];

const status = (
	<Tooltip content="99.98% uptime in the last 90 days">
		<a
			href="https://watch.one.agglabs.com/pages/one"
			target="_blank"
			rel="noreferrer"
			className="rounded-sm transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
		>
			<StatusLabel state="operational">
				All systems operational
			</StatusLabel>
		</a>
	</Tooltip>
);

function Preview({
	title,
	description,
	page = false,
	children,
}: {
	title: string;
	description: string;
	/** Cała strona do przewijania zamiast samej stopki. */
	page?: boolean;
	children: ReactNode;
}) {
	const [phone, setPhone] = useState(false);
	return (
		<section aria-label={title}>
			<div className="flex flex-wrap items-end justify-between gap-3">
				<div>
					<h2 className="font-medium">{title}</h2>
					<p className="mt-1 text-sm text-muted-foreground">
						{description}
					</p>
				</div>
				<DeviceSwitch phone={phone} onChange={setPhone} />
			</div>
			{page ? (
				<PreviewFrame
					key={String(phone)}
					label={`${title} preview`}
					height={760}
					className={cn("mt-4", phone && "max-w-[390px]")}
				>
					{agglabsHeader}
					<PageBody />
					{children}
				</PreviewFrame>
			) : (
				<div
					className={cn(
						"mt-4 overflow-hidden rounded-panel border border-border *:border-t-0",
						phone && "max-w-[390px]",
					)}
				>
					{children}
				</div>
			)}
		</section>
	);
}

export function FooterTemplates() {
	return (
		<div className="space-y-14">
			<Preview
				title="Website"
				description="All links in columns, with the latest news. Scroll to the end to uncover the logo."
				page
			>
				<SiteFooter
					company={company}
					logo={agglabsLogo}
					logoHref={here}
					logoLabel="agglabs"
					description="Building technology for a more secure future."
					columns={columns}
					status={status}
					socials={socials}
					since={2023}
					wordmark={<AgglabsSketch company={company} />}
				/>
			</Preview>
			<Preview
				title="Website, large"
				description="The same, with a large heading and buttons above the links."
				page
			>
				<SiteFooter
					company={company}
					title="Technology for a more secure future."
					action={
						<>
							<Button>Get in touch</Button>
							<Button variant="outline">See products</Button>
						</>
					}
					columns={[
						{ label: "Products", links: products },
						{
							label: "Company",
							links: links("About us", "Newsroom", "Careers"),
						},
						{
							label: "Developers",
							links: links("Documentation", "Integrations"),
						},
						{
							label: "Legal",
							links: links("Terms of Service", "Privacy Policy"),
						},
					]}
					status={status}
					socials={socials}
					since={2023}
					wordmark={<AgglabsSketch company={company} />}
				/>
			</Preview>
			<Preview
				title="Admin panel"
				description="Small, for the bottom of an app."
			>
				<Footer
					company={company}
					description="Building technology for a more secure future."
					links={links("Privacy Policy", "Terms of Service")}
				/>
			</Preview>
		</div>
	);
}
