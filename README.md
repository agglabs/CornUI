# cornUI

React components for admin panels, websites and shops. Dark or light, monochrome, built with Tailwind CSS 4.

See every component at [cornui.dev](https://cornui.dev).

Works with React 18 and 19, in Vite and Next.js, with or without Tailwind in your app.

## Install

```bash
npm install github:agglabs/CornUI
```

npm downloads the code and builds it, so the first install takes a moment.

If npm 12 or newer refuses with a message about `allow-git`, run it like this:

```bash
npm install github:agglabs/CornUI --allow-git=all
```

To update to the newest version, run the install command again.

## Add the styles

Pick **one** of these.

### Your app uses Tailwind CSS 4

In your main CSS file:

```css
@import "tailwindcss";
@import "cornui/theme.css";
```

You can then use the cornUI colors in your own classes, for example `bg-surface`, `text-muted-foreground` or `rounded-panel`.

In a new Next.js app, remove the sample `:root`, `@theme` and `body` rules from `globals.css`. They change the same colors.

### Your app does not use Tailwind

Import the ready stylesheet once, for example in `main.tsx` or `app/layout.tsx`:

```tsx
import "cornui/styles.css";
```

Both options reset the browser's default styles and give the whole page a dark background.

## Use it

```tsx
import { Button, Stat, Toaster, toast } from "cornui";

export function Dashboard() {
	return (
		<>
			<Stat label="Revenue" value="$48,250" change={7} />
			<Button onClick={() => toast("Saved")}>Save</Button>
			<Toaster />
		</>
	);
}
```

Put `<Toaster />` once in your app, near the root.

In the Next.js app router, a file that passes functions such as `onClick` needs `"use client"` at the top.

## Components

**Everywhere**

- **General:** Avatar, Badge, Button, Card, Icon, Kbd, Separator, Sketch, SketchFrame, SsoButton
- **Navigation:** Accordion, CommandMenu, Pagination, Stepper, Tabs
- **Inputs:** CodeInput, FileUpload, Input, NumberInput, PasswordInput, TagInput, Textarea
- **Choices:** Checkbox, ColorPicker, ColorSwatches, Combobox, DatePicker, DateRangePicker, RadioGroup, RangeSlider, Select, Slider, Switch
- **Overlays:** ConfirmDialog, Dialog, DropdownMenu, Hint, Popover, Sheet, Tooltip
- **Feedback:** Alert, EmptyState, LoadingScreen, OfflineNotice, Progress, ResultIcon, Skeleton, Toaster

**Admin panels**

- **Layout:** AppShell, Footer, Navbar, PageHeader, RailSidebar, Sidebar
- **Data:** AnimatedNumber, Chart, CodeBlock, ColorPalette, Reveal, Stat, StateDot, StatusLabel, StatusSummary, Table, Timeline, Trend, UptimeBar

**Websites**

- Banner, CookieConsent, Header, LegalPage, SectionHeader, SiteFooter
- **Sections:** Blueprint, CallToAction, FeatureGrid, FeatureSplit, Hero, LogoRow, NumberRow, Testimonials
- **Docs:** ApiEndpoint, AskAi, DocsHeading, DocsLayout, TableOfContents
- **News:** ArticleLayout, PostCard, PostList

**Shops**

- **Products:** BuyBar, CompareTable, NotifyMe, Price, ProductCard, ProductGallery, ProductGrid, Rating, Reviews, SpecTable, StockStatus, VariantPicker
- **Cart and orders:** CartButton, CartList, CartSheet, DeliveryPicker, OrderSummary, OrderTracker

To see them all, open [cornui.dev](https://cornui.dev). Every example has a preview and its code, in JSX and TypeScript. Under Blocks there are ready parts of a page to copy. To run that page on your computer, clone this repository:

```bash
npm install
npm run dev
```

## Command menu

One window to jump to any page or run an action. It opens with Cmd+K, or Ctrl+K outside of a Mac.

```tsx
const [open, setOpen] = useState(false);

<CommandMenu
	open={open}
	onOpenChange={setOpen}
	items={[
		{
			id: "orders",
			label: "Orders",
			group: "Pages",
			icon: <Icon name="file" />,
			keywords: ["sales"],
			onSelect: () => navigate("/orders"),
		},
	]}
/>;
```

Render it once in your app. Change the shortcut with `keybind`, or set it to `null` if you only want to open it with your own button. Items can have a `keybind` too. It also works when the menu is closed.

## Documentation pages

`DocsLayout` makes the menu, search, list of headings and links to the next page. You write only the text.

```tsx
<DocsLayout
	current="/docs"
	groups={[
		{
			title: "Start here",
			items: [
				{ label: "Quickstart", href: "/docs" },
				{ label: "API keys", href: "/docs/api-keys" },
			],
		},
	]}
>
	<DocsHeading>Install</DocsHeading>
	<p>Run this command in your project.</p>
	<CodeBlock language="bash" code="npm install your-package" />
</DocsLayout>
```

A big group can have categories that open on click. Put `{ label: "ESP32", items: [...] }` next to the links.

`AskAi` opens ChatGPT, Claude or Grok with your question. Pass it as `actions`, and it shows up under the title:

```tsx
<DocsLayout
	actions={
		<AskAi
			prompt="Read https://example.com/docs.md and help me with it."
			copyText={text}
		/>
	}
	…
/>
```

With a router, pass its link as `linkComponent`. It has to accept `href`. If there is no `Header` above, set `top="0px"`.

## Shop cart

`useCart` keeps what is in the cart, and `CartSheet` shows it. With a `storageKey` the cart stays after a refresh.

```tsx
const cart = useCart({ storageKey: "cart" });
const [open, setOpen] = useState(false);

<Button
	onClick={() =>
		cart.add({ id: "camera-black", name: "Camera", price: 249 })
	}
>
	Add to cart
</Button>
<CartButton count={cart.count} onClick={() => setOpen(true)} />
<CartSheet
	open={open}
	onOpenChange={setOpen}
	items={cart.items}
	onQuantityChange={cart.setQuantity}
	onRemove={cart.remove}
	checkout={<a href="/checkout">Checkout</a>}
/>
```

Call `useCart` once, near the root of your app, and pass it down. Prices in the browser can be changed by anyone, so your server has to count the total again before payment.

## Website header

A header with a menu that opens on hover, click or from the keyboard. When the items do not fit, they scroll sideways with arrows, like in `Tabs`. On a phone it turns into a full menu.

```tsx
<Header
	logo={<Logo />}
	items={[
		{
			label: "Products",
			cards: [
				{
					title: "One",
					image: <img src="/one.jpg" alt="" />,
					links: [{ label: "Learn more", href: "/one" }],
				},
			],
			groups: [
				{
					label: "Other products",
					links: [{ label: "Debugger", href: "/debugger" }],
				},
			],
		},
		{ label: "Newsroom", href: "/newsroom" },
	]}
	cta={<Button size="sm">Get in touch</Button>}
/>
```

The header stays at the top of the screen and leaves room for itself, so it never covers the start of the page. If you link to sections, add `html { scroll-padding-top: 5rem; }` so they do not stop under it.

`cards` are the main products, `groups` are the columns with links on the side. Use either one or both. The logo links to `logoHref`. Pass `logoItems` to open a menu from it instead, for example to copy the logo.

The content is at most `--container-page` wide, 72rem by default. Change it once in your CSS and use `max-w-page` for the rest of the page, so everything lines up:

```css
@theme {
	--container-page: 80rem;
}
```

## Website footer

`SiteFooter` is for websites. For an admin panel use the smaller `Footer`.

```tsx
<SiteFooter
	company="AGGL Europe Ltd."
	since={2023}
	logo={<Logo />}
	description="Building technology for a more secure future."
	columns={[
		{ label: "Company", links: [{ label: "About us", href: "/about" }] },
	]}
	socials={[
		{
			label: "GitHub",
			href: "https://github.com/agglabs",
			icon: <GitHub />,
		},
	]}
/>
```

Add `title` and `action` for a large heading with buttons above the links, and `wordmark` for a big logo that lies under the page and is uncovered at the end of scrolling. For that, no element around the footer may have `overflow: hidden`, unless it is the one that scrolls.

## Service status

Three separate parts. Use one or put them together.

```tsx
<StatusSummary states={["operational", "outage"]} />

<StatusLabel state="operational" />

<UptimeBar
	aria-label="API"
	days={[
		{ date: "2026-12-24", state: "operational" },
		{
			date: "2026-12-25",
			state: "outage",
			downtime: 42,
			incidents: ["The database stopped responding."],
		},
	]}
/>
```

`days` go from the oldest to today. `downtime` is in minutes and gives the uptime percentage. The components only draw the data, so load it from your own monitoring.

## Cookie consent

```tsx
<CookieConsent
	layout="card"
	policyHref="/cookies"
	categories={[
		{ id: "necessary", label: "Necessary", required: true },
		{ id: "analytics", label: "Analytics" },
	]}
	onConsent={(consent) => {
		if (consent.analytics) startAnalytics();
	}}
/>
```

`layout` is `card`, `bar`, `pill` or `modal`. `onConsent` runs after a choice and again on every visit, so start your scripts only there. The choice is saved in `localStorage`. To let people change it, for example from the footer, control the window with `open` and `onOpenChange`.

The component only asks and remembers. It does not block scripts you add elsewhere, and it is not legal advice.

## Announcement banner

A bar above your header. Put it right before `Header`, in the same parent:

```tsx
<Banner href="/plan" dismissible storageKey="plan-2027">
	See our plan.
</Banner>
<Header logo={<Logo />} />
```

`Header` always sits right below the banner and moves up when someone closes it. For your own header use `fixed top-(--banner-height,0px)`. `AppShell` makes room for it by itself. With `storageKey` a closed banner stays closed after a reload.

## Keyboard shortcuts

`keybind` puts the cursor in an `Input` or clicks a `Button`, and shows the keys on it:

```tsx
<Input aria-label="Search" keybind="/" />
<Button keybind="mod+s" onClick={save}>Save</Button>
```

`mod` is Cmd on a Mac and Ctrl everywhere else. You can also use `shift`, `alt`, `ctrl`, `enter`, `esc`, `space` and the arrows `up`, `down`, `left` and `right`.

Single keys do nothing while someone is typing. Shortcuts under an open window do nothing either. Browsers keep some shortcuts for themselves, such as `mod+t`, `mod+n` and `mod+w`.

For anything else, use `<Kbd keybind="mod+k" />` to show a shortcut and `useKeybind("mod+k", openSearch)` to run one.

## Table with data from a server

`useServerTable` asks your server for one page at a time and handles loading, errors and slow answers.

```tsx
const { tableProps, reload } = useServerTable({
	filters: { search },
	load: async ({ page, pageSize, sort, filters, signal }) => {
		const query = new URLSearchParams({
			page: String(page),
			pageSize: String(pageSize),
			search: filters.search,
			sort: sort ? `${sort.key}:${sort.direction}` : "",
		});
		const response = await fetch(`/api/orders?${query}`, { signal });
		if (!response.ok) throw new Error("Orders did not load");
		return response.json(); // { rows: Order[], total: number }
	},
});

<Table
	{...tableProps}
	aria-label="Orders"
	columns={columns}
	getRowId={(order) => order.id}
/>;
```

Call `reload()` after you add, change or delete something.

## Light and dark

The page is dark until you set `data-theme` on `<html>`. `useTheme` does it for you and remembers the choice in the browser, in a cookie named `theme`.

```tsx
import { Button, useTheme } from "cornui";

function ThemeButton() {
	const { theme, setChoice } = useTheme();
	return (
		<Button onClick={() => setChoice(theme === "dark" ? "light" : "dark")}>
			{theme}
		</Button>
	);
}
```

`setChoice("system")` follows the system setting. To keep one part dark on a light page, for example buttons on a photo, add `data-theme="dark"` to it.

## Change the look

Every color and radius is a CSS variable. Override the ones you want after the import.

With Tailwind:

```css
@theme {
	--color-primary: #ffd34d;
	--color-primary-foreground: #0a0a0a;
}
```

Without Tailwind, use `:root` instead of `@theme`. All variables are in [`src/theme.css`](src/theme.css).

## Icons

`Icon` draws every icon in the library. You can use it in your app too:

```tsx
<Icon name="camera" className="size-5" />
<Icon name="camera" variant="fill" className="size-5" />
```

`variant="fill"` draws the solid version, for example for the selected item in a menu.

The size comes from `className` and the color from the text color. All icons are drawn for cornUI and live in one file, [`src/components/Icon/icons.ts`](src/components/Icon/icons.ts). Change a drawing there and the icon changes everywhere.

## Sketches

`Sketch` draws larger pictures in a blueprint style, for empty places and error pages:

```tsx
<Sketch name="camera" className="h-40" />
<EmptyState sketch="folder" title="No files yet" />
```

Some components draw one on their own: FileUpload, and Table, Chart and CommandMenu when they are empty. In others you choose it:

```tsx
<ConfirmDialog sketch="trash" title="Delete this product?" … />
<Table emptySketch="drone" emptyMessage="No devices" … />
<Card>
	<CardSketch name="camera" />
	…
</Card>
```

`h-…` sets the height and the text color sets the color. Lines keep the same thickness at any size. To add your own, put its path in [`src/components/Sketch/sketches.ts`](src/components/Sketch/sketches.ts).

## Offline notice

Shows itself when the browser loses its connection and hides when it is back:

```tsx
<OfflineNotice />
<OfflineNotice layout="screen" />
```

`card` is a small window at the bottom, `screen` covers the whole page. When the connection is back you see a toast, so keep one `<Toaster />` in your app. The browser only knows if there is a network, not if the internet or your server works. For that, pass your own `online`. The `useOnline()` hook gives you the browser's state.

## Good to know

- FileUpload only picks files. Your app sends them and passes the progress through `getStatus`.
- Some built-in texts are in English and cannot be changed yet.

## License

[MIT](LICENSE).
