# cornUI

React components for admin panels. Dark, monochrome, built with Tailwind CSS 4.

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

- **Layout:** AppShell, Sidebar, Navbar, Footer, Card, Separator
- **Forms:** Input, PasswordInput, CodeInput, Textarea, Select, Combobox, Checkbox, RadioGroup, Switch, Slider, RangeSlider, DatePicker, DateRangePicker, FileUpload, SsoButton
- **Data:** Table, Pagination, Stat, Chart, Timeline, Badge, Avatar
- **Overlays:** Dialog, ConfirmDialog, Sheet, Popover, DropdownMenu, CommandMenu, Tooltip, Toaster
- **Feedback:** Alert, Progress, Skeleton, LoadingScreen, EmptyState
- **Navigation:** Button, Kbd, Tabs, Accordion, Stepper

To see them all with examples, open [cornui.dev](https://cornui.dev). To run that page on your computer, clone this repository:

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
```

The size comes from `className` and the color from the text color. All icons are in one file, [`src/components/Icon/icons.ts`](src/components/Icon/icons.ts), one line each. Change a line there and the icon changes everywhere.

## Good to know

- FileUpload only picks files. Your app sends them and passes the progress through `getStatus`.
- Some built-in texts are in English and cannot be changed yet.

## License

[MIT](LICENSE). Some icons come from [Lucide](https://lucide.dev), see [NOTICE](NOTICE).
