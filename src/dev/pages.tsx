import { type ReactNode } from "react";
import { type IconName } from "../components/Icon";
import { BannerTemplates } from "./bannerTemplates";
import { components } from "./demos";
import { CookieTemplates } from "./cookieTemplates";
import { ErrorTemplates } from "./errorTemplates";
import { FooterTemplates } from "./footerTemplates";
import { HeaderTemplates } from "./headerTemplates";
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
	render: () => ReactNode;
}

export interface Category {
	name: string;
	description: string;
	icon: IconName;
	pages: Page[];
}

const groups: {
	name: string;
	description: string;
	icon: IconName;
	ids: string[];
}[] = [
	{
		name: "Layout",
		description: "The frame of an admin panel.",
		icon: "dashboard",
		ids: ["app-shell", "sidebar", "navbar", "footer", "card", "separator"],
	},
	{
		name: "Forms",
		description: "Fields with labels, hints and errors.",
		icon: "sliders",
		ids: [
			"input",
			"password-input",
			"code-input",
			"number-input",
			"tag-input",
			"textarea",
			"select",
			"combobox",
			"checkbox",
			"radio",
			"switch",
			"slider",
			"date-picker",
			"file-upload",
			"sso-button",
			"form",
		],
	},
	{
		name: "Data",
		description: "Tables, charts and numbers.",
		icon: "server",
		ids: [
			"table",
			"server-table",
			"pagination",
			"stat",
			"chart",
			"uptime-bar",
			"status-label",
			"status-summary",
			"timeline",
			"code-block",
			"badge",
			"avatar",
		],
	},
	{
		name: "Overlays",
		description: "Windows and menus above the page.",
		icon: "layers",
		ids: [
			"dialog",
			"confirm-dialog",
			"sheet",
			"popover",
			"dropdown",
			"command-menu",
			"tooltip",
		],
	},
	{
		name: "Feedback",
		description: "What is happening right now.",
		icon: "info",
		ids: [
			"alert",
			"toast",
			"progress",
			"skeleton",
			"loading-screen",
			"empty-state",
			"offline-notice",
		],
	},
	{
		name: "Navigation",
		description: "Actions and moving around.",
		icon: "arrow-up-right",
		ids: ["button", "kbd", "tabs", "accordion", "stepper"],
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
export const templates: Page[] = [
	{
		id: "banners",
		name: "Banners",
		description:
			"Announcement bars above the header. The header moves down to make room and goes back up when the bar is closed. Scroll inside a preview to see it.",
		category: "Templates",
		icon: "asterisk",
		code: 'import { Banner } from "cornui";',
		folder: "Banner",
		render: () => <BannerTemplates />,
	},
	{
		id: "header",
		name: "Header",
		description:
			"The top of a website with a menu that opens on hover. Main products sit on the left, other links on the side. On a phone it becomes a full menu.",
		category: "Templates",
		icon: "menu",
		code: 'import { Header } from "cornui";',
		folder: "Header",
		render: () => <HeaderTemplates />,
	},
	{
		id: "footers",
		name: "Footers",
		description:
			"The end of a page. Two for a website, one small for an admin panel. On a phone the columns move below each other.",
		category: "Templates",
		icon: "text",
		code: 'import { SiteFooter } from "cornui";',
		folder: "SiteFooter",
		render: () => <FooterTemplates />,
	},
	{
		id: "cookies",
		name: "Cookies",
		description:
			"Consent for cookies in five looks. Nothing optional is on until someone agrees, and rejecting is as easy as accepting.",
		category: "Templates",
		icon: "check-circle",
		code: 'import { CookieConsent } from "cornui";',
		folder: "CookieConsent",
		render: () => <CookieTemplates />,
	},
	{
		id: "error-pages",
		name: "Error pages",
		description:
			"Whole pages for when something is missing, closed or offline. Each one says what happened and offers a way out.",
		category: "Templates",
		icon: "warning",
		code: 'import { EmptyState } from "cornui";',
		folder: "EmptyState",
		render: () => <ErrorTemplates />,
	},
];

export const pages: Page[] = [
	...basics,
	...categories.flatMap((category) => category.pages),
	...templates,
];

// Nowy przykład bez kategorii byłby niewidoczny w menu.
for (const { id } of components) {
	if (!pages.some((page) => page.id === id))
		console.warn(`Przykład „${id}” nie ma kategorii w pages.tsx.`);
}
