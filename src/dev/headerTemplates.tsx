import { Fragment, useState, type ReactNode } from "react";
import { Button } from "../components/Button";
import {
	DropdownMenu,
	type DropdownMenuItem,
} from "../components/DropdownMenu";
import { Header, type HeaderItem } from "../components/Header";
import { Icon } from "../components/Icon";
import { Select } from "../components/Select";
import { toast } from "../components/Toast";
import { cn } from "../lib/cn";
import { banners } from "./banners";
import { DeviceSwitch } from "./DeviceSwitch";
import { PreviewFrame } from "./PreviewFrame";
import accretion from "./images/accretion.webp";
import agglabs from "./images/agglabs.png";
import one from "./images/one.webp";
import xr1 from "./images/xr-1.webp";
import zerotrust from "./images/zerotrust.webp";

const HEIGHT = 840;
const NO_BANNER = "none";

/** Strona w prawdziwym rozmiarze, na komputerze albo telefonie. */
function DevicePreview({ children }: { children: ReactNode }) {
	const [phone, setPhone] = useState(false);
	const [selected, setSelected] = useState(NO_BANNER);
	const banner = banners.find(({ value }) => value === selected);

	// Lista wraca na „No banner” dopiero, gdy pasek skończy się zwijać.
	const onDismiss = () =>
		setTimeout(
			() =>
				setSelected((current) =>
					current === selected ? NO_BANNER : current,
				),
			300,
		);

	return (
		<section>
			<div className="flex flex-wrap items-center justify-between gap-3">
				<DeviceSwitch phone={phone} onChange={setPhone} />
				<div className="w-60">
					<Select
						size="sm"
						fullWidth
						aria-label="Banner"
						value={selected}
						onValueChange={setSelected}
						options={[
							{ value: NO_BANNER, label: "No banner" },
							...banners.map(({ value, title }) => ({
								value,
								label: title,
								group: "Banners",
							})),
						]}
					/>
				</div>
			</div>
			<PreviewFrame
				key={String(phone)}
				label="Header preview"
				height={HEIGHT}
				className={cn("mt-4", phone && "max-w-[390px]")}
			>
				{banner && (
					<Fragment key={banner.value}>
						{banner.render({ href: here, onDismiss })}
					</Fragment>
				)}
				{children}
			</PreviewFrame>
		</section>
	);
}

export function PageBody() {
	return (
		<div className="mx-auto max-w-page px-4 pb-24 @4xl:px-6 pt-20">
			<p className="max-w-xl text-5xl font-medium tracking-tighter">
				Built in Europe
			</p>
			<p className="mt-5 max-w-md text-muted-foreground">
				Hardware and software made by one team.
			</p>
			<div className="mt-16 grid grid-cols-2 gap-4">
				{[0, 1, 2, 3, 4, 5].map((tile) => (
					<div
						key={tile}
						className="h-56 rounded-panel border border-border bg-surface"
					/>
				))}
			</div>
		</div>
	);
}

const picture = (src: string) => <img src={src} alt="" />;

const here = "#header";

const items: HeaderItem[] = [
	{
		label: "Products",
		cards: [
			{
				title: "Accretion",
				image: picture(accretion),
				href: here,
				links: [
					{ label: "Learn more", href: here },
					{ label: "Documentation", href: here },
				],
			},
			{
				title: "XR-1 Defense",
				image: picture(xr1),
				href: here,
				links: [
					{ label: "Learn more", href: here },
					{ label: "Preorder", href: here },
				],
			},
			{
				title: "One",
				image: picture(one),
				href: here,
				links: [
					{ label: "Benefits of One", href: here },
					{
						label: "Sign up",
						href: "https://one.agglabs.com/register",
					},
				],
			},
			{
				title: "ZeroTrust",
				image: picture(zerotrust),
				href: here,
				links: [
					{ label: "See in action", href: here },
					{
						label: "Download",
						href: "https://github.com/agglabs/ZeroTrust-Public",
					},
				],
			},
		],
		groups: [
			{
				label: "Other products",
				links: [
					{ label: "MCU Debugger PCB", href: here },
					{ label: "Contractso", href: "https://www.contractso.com" },
				],
			},
		],
	},
	{
		label: "SDKs",
		groups: [
			{
				label: "Developers",
				links: [
					{ label: "Documentation", href: here },
					{ label: "Integrations", href: here },
				],
			},
		],
	},
	{
		label: "Resources",
		groups: [
			{
				label: "Legal",
				links: [
					{ label: "Terms of Service", href: here },
					{ label: "Privacy Policy", href: here },
					{ label: "Cookie Policy", href: here },
				],
			},
			{
				label: "Resources",
				links: [
					{ label: "FAQ", href: here },
					{ label: "Trust Center", href: here },
					{ label: "Downloads", href: here },
				],
			},
			{
				label: "Help",
				links: [
					{ label: "Help Center", href: here },
					{ label: "Data Processing Agreement", href: here },
				],
			},
		],
	},
	{ label: "Newsroom", href: here },
	{
		label: "Company",
		groups: [
			{
				label: "Company",
				links: [
					{ label: "About us", href: here },
					{ label: "Contact", href: here },
					{ label: "Investor Relations", href: here },
					{ label: "Careers", href: here },
				],
			},
			{
				label: "Brand",
				links: [
					{ label: "Brand Guidelines", href: here },
					{ label: "Press Kit", href: here },
				],
			},
		],
	},
];

export const agglabsLogo = (
	<img
		src={agglabs}
		alt=""
		width={1549}
		height={340}
		className="h-6 w-auto"
	/>
);

const logoPng = async () => (await fetch(agglabs)).blob();

const copy = (run: () => Promise<void>, message: string) => () => {
	// Funkcja async, bo bez https `navigator.clipboard` nie istnieje i rzuca błąd.
	(async () => run())().then(
		() => toast.success(message),
		() => toast.error("Could not copy"),
	);
};

const logoItems: DropdownMenuItem[] = [
	{
		label: "Copy logo",
		icon: <Icon name="copy" />,
		onSelect: copy(
			() =>
				navigator.clipboard.write([
					new ClipboardItem({ "image/png": logoPng() }),
				]),
			"Logo copied",
		),
	},
	{
		label: "Copy brand name",
		icon: <Icon name="text" />,
		onSelect: copy(
			() => navigator.clipboard.writeText("agglabs"),
			"Name copied",
		),
	},
	{
		label: "Brand guidelines",
		icon: <Icon name="file" />,
		onSelect: () => {},
	},
	{
		label: "I got lost…",
		icon: <Icon name="home" />,
		separated: true,
		onSelect: () => {
			window.location.hash = "home";
		},
	},
];

const actions = (
	<>
		<Button
			variant="ghost"
			size="icon"
			aria-label="Search"
			className="size-9 text-muted-foreground"
		>
			<Icon name="search" />
		</Button>
		<DropdownMenu
			align="end"
			size="sm"
			trigger={
				<Button
					variant="ghost"
					size="icon"
					aria-label="Language"
					className="size-9 text-muted-foreground"
				>
					<Icon name="globe" />
				</Button>
			}
			items={[
				{ label: "English", onSelect: () => {} },
				{ label: "Polski", onSelect: () => {} },
			]}
		/>
	</>
);

export const agglabsHeader = (
	<Header
		logo={agglabsLogo}
		logoLabel="agglabs menu"
		logoItems={logoItems}
		items={items}
		actions={actions}
		cta={<Button size="sm">Get in touch</Button>}
	/>
);

export function HeaderTemplates() {
	return (
		<DevicePreview>
			{agglabsHeader}
			<PageBody />
		</DevicePreview>
	);
}
