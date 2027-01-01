import { type ReactNode } from "react";
import { type IconName } from "../components/Icon";
import { BannerBlocks } from "./blocks/banners";
import { components } from "./demos";
import { BrandBlocks } from "./blocks/brandColors";
import { CookieBlocks } from "./blocks/cookies";
import { DocsBlocks } from "./blocks/docs";
import { ErrorBlocks } from "./blocks/errorPages";
import { HomeBlocks } from "./blocks/home";
import { HeadingBlocks } from "./blocks/headings";
import { LegalBlocks } from "./blocks/legal";
import { NewsroomBlocks } from "./blocks/newsroom";
import { FooterBlocks } from "./blocks/footers";
import { HeaderBlocks } from "./blocks/header";
import {
	ShopCartBlocks,
	ShopCheckoutBlocks,
	ShopListBlocks,
	ShopProductBlocks,
} from "./blocks/shop";
import { Installation, Theming } from "./Guides";
import { Readme } from "./Markdown";

export interface Page {
	id: string;
	name: string;
	description: string;
	/** Ścieżka nad nazwą, np. „Shops”, „Products”. */
	path: string[];
	icon: IconName;
	/** Wiersz importu. Strony, które nie są komponentem, go nie mają. */
	code?: string;
	/** Folder w `src/components`. */
	folder?: string;
	/** Nazwa przykładu do pokazania w „Code”. Bloki mają własny przełącznik przy każdym układzie. */
	source?: string;
	/** Początek nazwy krótkiego przykładu z usage.tsx, np. `Button` dla `ButtonExample`. */
	usage?: string;
	/** Część README do pokazania na tej stronie. */
	readme?: string;
	/** Foldery, których właściwości są na dole strony. */
	props: string[];
	/** Sam tekst, a nie żywy przykład. */
	isText?: boolean;
	render: () => ReactNode;
}

/** Strona bez `props` ma właściwości ze swojego folderu. */
type PageInput = Omit<Page, "props"> & { props?: string[] };

export interface Category {
	name: string;
	description: string;
	icon: IconName;
	pages: Page[];
}

/** Do czego służy grupa komponentów. */
export interface Area {
	name: string;
	description: string;
	categories: Category[];
	/** Gotowe układy z komponentów, do skopiowania. */
	blocks: Page[];
}

type AreaName = "Everywhere" | "Admin panels" | "Websites" | "Shops";

/** Kategorie od najczęściej używanych. W każdej komponenty są alfabetycznie. */
const groups: {
	area: AreaName;
	name: string;
	description: string;
	icon: IconName;
	ids: string[];
}[] = [
	{
		area: "Everywhere",
		name: "General",
		description: "Small pieces you use everywhere.",
		icon: "star",
		ids: [
			"avatar",
			"badge",
			"button",
			"card",
			"kbd",
			"separator",
			"sketch-frame",
			"sso-button",
		],
	},
	{
		area: "Admin panels",
		name: "Layout",
		description: "The frame of an admin panel.",
		icon: "dashboard",
		ids: ["app-shell", "footer", "navbar", "rail-sidebar", "sidebar"],
	},
	{
		area: "Everywhere",
		name: "Navigation",
		description: "Ways to move around.",
		icon: "arrow-up-right",
		ids: ["accordion", "command-menu", "pagination", "stepper", "tabs"],
	},
	{
		area: "Everywhere",
		name: "Inputs",
		description: "Fields people type or drop things into.",
		icon: "text",
		ids: [
			"code-input",
			"file-upload",
			"input",
			"number-input",
			"password-input",
			"tag-input",
			"textarea",
		],
	},
	{
		area: "Everywhere",
		name: "Choices",
		description: "Picking from what is there.",
		icon: "sliders",
		ids: [
			"checkbox",
			"color-picker",
			"color-swatches",
			"combobox",
			"date-picker",
			"radio",
			"select",
			"slider",
			"switch",
		],
	},
	{
		area: "Admin panels",
		name: "Data",
		description: "Tables, charts and numbers.",
		icon: "server",
		ids: [
			"animated-number",
			"chart",
			"code-block",
			"color-palette",
			"reveal",
			"stat",
			"state-dot",
			"status-label",
			"status-summary",
			"table",
			"server-table",
			"timeline",
			"trend",
			"uptime-bar",
		],
	},
	{
		area: "Everywhere",
		name: "Overlays",
		description: "Windows and menus above the page.",
		icon: "layers",
		ids: [
			"confirm-dialog",
			"dialog",
			"dropdown",
			"popover",
			"sheet",
			"tooltip",
			"hint",
		],
	},
	{
		area: "Everywhere",
		name: "Feedback",
		description: "What is happening right now.",
		icon: "info",
		ids: [
			"alert",
			"empty-state",
			"skeletons",
			"loading-screen",
			"offline-notice",
			"progress",
			"result-icon",
			"skeleton",
			"toast",
		],
	},
	{
		area: "Websites",
		name: "Sections",
		description: "Parts of a home page or a product page.",
		icon: "layers",
		ids: [
			"blueprint",
			"call-to-action",
			"feature-grid",
			"feature-split",
			"hero",
			"logo-row",
			"number-row",
			"testimonials",
		],
	},
	{
		area: "Websites",
		name: "Docs",
		description: "Pages that explain your product or API.",
		icon: "file",
		ids: ["api-endpoint", "ask-ai", "docs-layout", "table-of-contents"],
	},
	{
		area: "Websites",
		name: "News",
		description: "Posts for a blog or a newsroom.",
		icon: "recordings",
		ids: ["article-layout", "post-card", "post-list"],
	},
	{
		area: "Shops",
		name: "Products",
		description: "Showing what you sell and choosing the right version.",
		icon: "star",
		ids: [
			"buy-bar",
			"compare-table",
			"notify-me",
			"price",
			"product-card",
			"product-gallery",
			"product-grid",
			"rating",
			"reviews",
			"spec-table",
			"stock-status",
			"variant-picker",
		],
	},
	{
		area: "Shops",
		name: "Cart and orders",
		description: "From the cart to the package at the door.",
		icon: "cart",
		ids: [
			"cart-button",
			"cart-list",
			"cart-sheet",
			"delivery-picker",
			"order-summary",
			"order-tracker",
		],
	},
];

/** Tam, gdzie nazwa strony różni się od nazwy w bibliotece. */
const imports: Record<string, { names?: string; folder?: string }> = {
	radio: { names: "RadioGroup", folder: "Radio" },
	toast: { names: "Toaster, toast" },
	"server-table": { names: "Table, useServerTable", folder: "Table" },
	form: { names: "" },
	"post-card": { folder: "PostList" },
	"docs-layout": { names: "DocsHeading, DocsLayout" },
	"cart-sheet": { names: "CartSheet, useCart" },
	rating: { names: "Rating, RatingInput" },
};

/** Przykłady o innej nazwie niż komponent. */
const usages: Record<string, string> = {
	radio: "RadioGroup",
	dropdown: "DropdownMenu",
	skeletons: "Loading",
};

/** Części README na stronach komponentów. */
const guides: Record<string, string> = {
	"command-menu": "Command menu",
	"docs-layout": "Documentation pages",
	"cart-sheet": "Shop cart",
	"uptime-bar": "Service status",
	"server-table": "Table with data from a server",
	"offline-notice": "Offline notice",
	icon: "Icons",
	sketch: "Sketches",
	header: "Website header",
	footers: "Website footer",
	cookies: "Cookie consent",
	banners: "Announcement banner",
};

/** Strony gotowych układów, które opisują też komponenty bez własnej strony. */
const blockProps: Record<string, string[]> = {
	header: ["Header"],
	headings: ["PageHeader", "SectionHeader"],
	banners: ["Banner"],
	footers: ["SiteFooter"],
	cookies: ["CookieConsent"],
	legal: ["LegalPage"],
};

const toBlock = (page: PageInput): Page => ({
	...page,
	readme: guides[page.id],
	props: blockProps[page.id] ?? [],
});

function toPage(id: string, path: string[], icon: IconName): Page {
	const entry = components.find((component) => component.id === id);
	if (!entry) throw new Error(`Nie ma przykładu „${id}”.`);
	const names = imports[id]?.names ?? entry.name;
	const folder = names ? (imports[id]?.folder ?? entry.name) : undefined;
	return {
		...entry,
		source: `#${id}`,
		path,
		icon,
		code: names ? `import { ${names} } from "cornui";` : undefined,
		folder,
		usage:
			names && id !== "server-table"
				? (usages[id] ?? entry.name)
				: undefined,
		readme: guides[id],
		props: folder ? [folder] : [],
	};
}

export const INTRODUCTION =
	"React components for admin panels, websites and shops. Dark or light, monochrome and free for anyone to use.";

const START = ["Getting started"];

/** Początek, nad kategoriami w menu. */
export const basics: Page[] = [
	{
		id: "installation",
		name: "Installation",
		description: "Add cornUI to your app in two steps.",
		path: START,
		icon: "file",
		props: [],
		isText: true,
		render: () => <Installation />,
	},
	{
		id: "theming",
		name: "Theming",
		description: "Light and dark, your own colors and corners.",
		path: START,
		icon: "sun",
		props: [],
		isText: true,
		render: () => <Theming />,
	},
	{
		id: "shortcuts",
		name: "Keyboard shortcuts",
		description: "Keys for buttons, fields and anything else.",
		path: START,
		icon: "text",
		props: [],
		isText: true,
		render: () => <Readme name="Keyboard shortcuts" />,
	},
	{ ...toPage("icon", START, "star"), name: "Icons" },
	{ ...toPage("sketch", START, "scan"), name: "Sketches" },
];

const WEBSITE_BLOCKS = ["Websites", "Blocks"];
const SHOP_BLOCKS = ["Shops", "Blocks"];

const websiteBlocks: Page[] = (
	[
		{
			id: "home-page",
			name: "Home page",
			description:
				"A whole home page made of ready sections. The texts, numbers and quotes are examples to change.",
			path: WEBSITE_BLOCKS,
			icon: "home",
			code: 'import { CallToAction, FeatureGrid, FeatureSplit, Hero } from "cornui";',
			folder: "Hero",
			render: () => <HomeBlocks />,
		},
		{
			id: "header",
			name: "Header",
			description:
				"The top of a website with a menu that opens on hover. Main products sit on the left, other links on the side. On a phone it becomes a full menu.",
			path: WEBSITE_BLOCKS,
			icon: "menu",
			code: 'import { Header } from "cornui";',
			folder: "Header",
			render: () => <HeaderBlocks />,
		},
		{
			id: "headings",
			name: "Headings",
			description:
				"Titles for every place on a page. Each one says where to put it: the top of a page, a section in the middle, the end, or an admin panel.",
			path: WEBSITE_BLOCKS,
			icon: "text",
			code: 'import { Hero, PageHeader, SectionHeader } from "cornui";',
			folder: "Hero",
			render: () => <HeadingBlocks />,
		},
		{
			id: "banners",
			name: "Banners",
			description:
				"Announcement bars above the header. The header moves down to make room and goes back up when the bar is closed. Scroll inside a preview to see it.",
			path: WEBSITE_BLOCKS,
			icon: "asterisk",
			code: 'import { Banner } from "cornui";',
			folder: "Banner",
			render: () => <BannerBlocks />,
		},
		{
			id: "footers",
			name: "Footers",
			description:
				"The end of a page. Two for a website, one small for an admin panel. On a phone the columns move below each other.",
			path: WEBSITE_BLOCKS,
			icon: "layers",
			code: 'import { SiteFooter } from "cornui";',
			folder: "SiteFooter",
			render: () => <FooterBlocks />,
		},
		{
			id: "cookies",
			name: "Cookies",
			description:
				"Consent for cookies in five looks. Nothing optional is on until someone agrees, and rejecting is as easy as accepting.",
			path: WEBSITE_BLOCKS,
			icon: "check-circle",
			code: 'import { CookieConsent } from "cornui";',
			folder: "CookieConsent",
			render: () => <CookieBlocks />,
		},
		{
			id: "brand",
			name: "Brand colors",
			description:
				"The color page of brand guidelines. Change the list of colors, and the shades, codes and contrast follow.",
			path: WEBSITE_BLOCKS,
			icon: "pipette",
			code: 'import { ColorPalette, getShades } from "cornui";',
			folder: "ColorPalette",
			render: () => <BrandBlocks />,
		},
		{
			id: "docs",
			name: "Documentation",
			description:
				"A whole documentation: a menu, search, code to copy and a list of headings. Each page is one small function.",
			path: WEBSITE_BLOCKS,
			icon: "file",
			code: 'import { ApiEndpoint, DocsHeading, DocsLayout } from "cornui";',
			folder: "DocsLayout",
			render: () => <DocsBlocks />,
		},
		{
			id: "newsroom",
			name: "Newsroom",
			description:
				"News or a blog: a list with categories and search, the page of one post, and smaller parts for the home page.",
			path: WEBSITE_BLOCKS,
			icon: "recordings",
			code: 'import { ArticleLayout, PostCard, PostList } from "cornui";',
			folder: "PostList",
			render: () => <NewsroomBlocks />,
		},
		{
			id: "legal",
			name: "Legal",
			description:
				"Terms, privacy, cookies, data processing and GDPR in one look. The texts are examples to fill in, not legal advice.",
			path: WEBSITE_BLOCKS,
			icon: "text",
			code: 'import { LegalPage } from "cornui";',
			folder: "LegalPage",
			render: () => <LegalBlocks />,
		},
		{
			id: "error-pages",
			name: "Error pages",
			description:
				"Whole pages for when something is missing, closed or offline. Each one says what happened and offers a way out.",
			path: WEBSITE_BLOCKS,
			icon: "warning",
			code: 'import { EmptyState } from "cornui";',
			folder: "EmptyState",
			render: () => <ErrorBlocks />,
		},
	] satisfies PageInput[]
).map(toBlock);

const adminBlocks: Page[] = [
	{
		...toPage("form", ["Admin panels", "Blocks"], "sliders"),
		name: "Form",
	},
];

const shopBlocks: Page[] = (
	[
		{
			id: "shop-list",
			name: "Product list",
			description:
				"All products with filters and sorting. Add something and open the cart in the header.",
			path: SHOP_BLOCKS,
			icon: "dashboard",
			code: 'import { CartSheet, ProductGrid, useCart } from "cornui";',
			folder: "ProductGrid",
			render: () => <ShopListBlocks />,
		},
		{
			id: "shop-product",
			name: "Product page",
			description:
				"One product: pictures, versions, details and reviews. The price stays on the screen while you scroll.",
			path: SHOP_BLOCKS,
			icon: "camera",
			code: 'import { BuyBar, ProductGallery, VariantPicker } from "cornui";',
			folder: "ProductGallery",
			render: () => <ShopProductBlocks />,
		},
		{
			id: "shop-cart",
			name: "Cart",
			description:
				"The whole cart on one page, with a discount code and the total.",
			path: SHOP_BLOCKS,
			icon: "cart",
			code: 'import { CartList, OrderSummary, useCart } from "cornui";',
			folder: "CartList",
			render: () => <ShopCartBlocks />,
		},
		{
			id: "shop-checkout",
			name: "Checkout",
			description:
				"Contact, address and delivery next to the order. The last step before payment.",
			path: SHOP_BLOCKS,
			icon: "truck",
			code: 'import { DeliveryPicker, OrderSummary } from "cornui";',
			folder: "DeliveryPicker",
			render: () => <ShopCheckoutBlocks />,
		},
	] satisfies PageInput[]
).map(toBlock);

/** Obszary w menu i na stronie głównej. */
export const areas: Area[] = (
	[
		{
			name: "Everywhere",
			description: "Fits in a panel, on a website and in a shop.",
			blocks: [],
		},
		{
			name: "Admin panels",
			description: "Apps where people work with data.",
			blocks: adminBlocks,
		},
		{
			name: "Websites",
			description: "Pages that tell people about you.",
			blocks: websiteBlocks,
		},
		{
			name: "Shops",
			description: "From the first look at a product to the delivery.",
			blocks: shopBlocks,
		},
	] satisfies (Omit<Area, "categories"> & { name: AreaName })[]
).map((area) => ({
	...area,
	categories: groups
		.filter((group) => group.area === area.name)
		.map(({ name, description, icon, ids }) => ({
			name,
			description,
			icon,
			pages: ids.map((id) => toPage(id, [area.name, name], icon)),
		})),
}));

export const pages: Page[] = [
	...basics,
	...areas.flatMap(({ categories, blocks }) => [
		...categories.flatMap((category) => category.pages),
		...blocks,
	]),
];

// Nowy przykład bez kategorii byłby niewidoczny w menu.
for (const { id } of components) {
	if (!pages.some((page) => page.id === id))
		console.warn(`Przykład „${id}” nie ma kategorii w pages.tsx.`);
}
