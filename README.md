# cornUI

React components for admin panels. Dark, monochrome, built with Tailwind CSS 4.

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

- **Layout:** AppShell, Sidebar, Navbar, Footer, Card, Separator
- **Forms:** Input, PasswordInput, CodeInput, Textarea, Select, Combobox, Checkbox, RadioGroup, Switch, Slider, RangeSlider, DatePicker, DateRangePicker, FileUpload, SsoButton
- **Data:** Table, Pagination, Stat, Chart, Timeline, Badge, Avatar
- **Overlays:** Dialog, ConfirmDialog, Sheet, Popover, DropdownMenu, Tooltip, Toaster
- **Feedback:** Alert, Progress, Skeleton, LoadingScreen, EmptyState
- **Navigation:** Button, Tabs, Accordion, Stepper

To see them all with examples, clone this repository and start the showcase:

```bash
npm install
npm run dev
```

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

## Icon style

Icons inside the components are outlined by default. Wrap your app in `IconProvider` to change all of them:

```tsx
<IconProvider variant="solid">
	<App />
</IconProvider>
```

`variant` is `outline`, `solid` or `two-tone`. Arrows, check marks and close buttons are always lines.

Use `createIcon` for your own icons, so they follow the same setting. Each style is the content of a 24×24 SVG. A missing style falls back to `outline`.

```tsx
const FlagIcon = createIcon({
	outline: "<path d='M5 21V4h13l-3 4 3 4H5'/>",
	solid: "<path d='M4 3h16l-4 5 4 5H6v8H4Z'/>",
});
```

The text goes into the page as HTML, so never build it from user input.

## Good to know

- FileUpload only picks files. Your app sends them and passes the progress through `getStatus`.
- Some built-in texts are in English and cannot be changed yet.

## License

[MIT](LICENSE), except for the icons from [Lunicons](https://lunicons.app). See [NOTICE](NOTICE).
