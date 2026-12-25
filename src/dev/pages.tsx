import { type ReactNode } from "react";
import { type IconName } from "../components/Icon";
import { BannerBlocks } from "./blocks/banners";
import { components } from "./demos";
import { BrandBlocks } from "./blocks/brandColors";
import { CookieBlocks } from "./blocks/cookies";
import { ErrorBlocks } from "./blocks/errorPages";
import { HeadingBlocks } from "./blocks/headings";
import { FooterBlocks } from "./blocks/footers";
import { HeaderBlocks } from "./blocks/header";
import { Tokens } from "./tokens";

export interface Page {
	id: string;
	name: string;
	description: string;
	category: string;
	icon: IconName;
	/** Wiersz importu. Strony, które nie są komponentem, go nie mają. */
	code?: string;
	/** Folder w `src/components`. */
	folder?: string;
	/** Nazwa przykładu do pokazania w „Code”. Bloki mają własny przełącznik przy każdym układzie. */
	source?: string;
	render: () => ReactNode;
}

export interface Category {
	name: string;
	description: string;
	icon: IconName;
	pages: Page[];
}

/** Kategorie od najczęściej używanych. W każdej komponenty są alfabetycznie. */
const groups: {
	name: string;
	description: string;
	icon: IconName;
	ids: string[];
}[] = [
	{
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
			"sso-button",
		],
	},
	{
		name: "Layout",
		description: "The frame of an admin panel.",
		icon: "dashboard",
		ids: ["app-shell", "footer", "navbar", "sidebar"],
	},
	{
		name: "Navigation",
		description: "Ways to move around.",
		icon: "arrow-up-right",
		ids: ["accordion", "command-menu", "pagination", "stepper", "tabs"],
	},
	{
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
		name: "Data",
		description: "Tables, charts and numbers.",
		icon: "server",
		ids: [
			"chart",
			"code-block",
			"color-palette",
			"stat",
			"status-label",
			"status-summary",
			"table",
			"server-table",
			"timeline",
			"uptime-bar",
		],
	},
	{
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
		],
	},
	{
		name: "Feedback",
		description: "What is happening right now.",
		icon: "info",
		ids: [
			"alert",
			"empty-state",
			"loading-screen",
			"offline-notice",
			"progress",
			"skeleton",
			"toast",
		],
	},
];

/** Tam, gdzie nazwa strony różni się od nazwy w bibliotece. */
const imports: Record<string, { names?: string; folder?: string }> = {
	radio: { names: "RadioGroup", folder: "Radio" },
	toast: { names: "Toaster, toast" },
	"server-table": { names: "Table, useServerTable", folder: "Table" },
	form: { names: "" },
};

function toPage(id: string, category: string, icon: IconName): Page {
	const entry = components.find((component) => component.id === id);
	if (!entry) throw new Error(`Nie ma przykładu „${id}”.`);
	const names = imports[id]?.names ?? entry.name;
	return {
		...entry,
		source: `#${id}`,
		category,
		icon,
		code: names ? `import { ${names} } from "cornui";` : undefined,
		folder: names ? (imports[id]?.folder ?? entry.name) : undefined,
	};
}

export const categories: Category[] = groups.map(({ ids, ...group }) => ({
	...group,
	pages: ids.map((id) => toPage(id, group.name, group.icon)),
}));

/** Podstawy, nad kategoriami w menu. */
export const basics: Page[] = [
	{
		id: "tokens",
		name: "Tokens",
		description: "CSS variables from @theme in src/theme.css.",
		category: "Basics",
		icon: "sun",
		render: () => <Tokens />,
	},
	toPage("icon", "Basics", "star"),
	toPage("sketch", "Basics", "scan"),
];

/** Gotowe układy z komponentów, do skopiowania. */
export const blocks: Page[] = [
	{
		id: "header",
		name: "Header",
		description:
			"The top of a website with a menu that opens on hover. Main products sit on the left, other links on the side. On a phone it becomes a full menu.",
		category: "Blocks",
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
		category: "Blocks",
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
		category: "Blocks",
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
		category: "Blocks",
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
		category: "Blocks",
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
		category: "Blocks",
		icon: "pipette",
		code: 'import { ColorPalette, getShades } from "cornui";',
		folder: "ColorPalette",
		render: () => <BrandBlocks />,
	},
	{
		id: "error-pages",
		name: "Error pages",
		description:
			"Whole pages for when something is missing, closed or offline. Each one says what happened and offers a way out.",
		category: "Blocks",
		icon: "warning",
		code: 'import { EmptyState } from "cornui";',
		folder: "EmptyState",
		render: () => <ErrorBlocks />,
	},
	{ ...toPage("form", "Blocks", "sliders"), name: "Form" },
];

export const pages: Page[] = [
	...basics,
	...categories.flatMap((category) => category.pages),
	...blocks,
];

// Nowy przykład bez kategorii byłby niewidoczny w menu.
for (const { id } of components) {
	if (!pages.some((page) => page.id === id))
		console.warn(`Przykład „${id}” nie ma kategorii w pages.tsx.`);
}
