import { useState } from "react";
import { Accordion } from "../components/Accordion";
import { Alert } from "../components/Alert";
import { AnimatedNumber } from "../components/AnimatedNumber";
import { ApiEndpoint } from "../components/ApiEndpoint";
import { AppShell } from "../components/AppShell";
import { ArticleLayout } from "../components/ArticleLayout";
import { AskAi } from "../components/AskAi";
import { Avatar, AvatarGroup } from "../components/Avatar";
import { Badge } from "../components/Badge";
import { Blueprint } from "../components/Blueprint";
import { Button } from "../components/Button";
import { BuyBar } from "../components/BuyBar";
import { CallToAction } from "../components/CallToAction";
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "../components/Card";
import { CartButton } from "../components/CartButton";
import { CartList } from "../components/CartList";
import { CartSheet } from "../components/CartSheet";
import { Chart } from "../components/Chart";
import { Checkbox } from "../components/Checkbox";
import { CodeBlock } from "../components/CodeBlock";
import { CodeInput } from "../components/CodeInput";
import { ColorPalette } from "../components/ColorPalette";
import { ColorPicker } from "../components/ColorPicker";
import { ColorSwatches } from "../components/ColorSwatches";
import { Combobox } from "../components/Combobox";
import { CommandMenu } from "../components/CommandMenu";
import { CompareTable } from "../components/CompareTable";
import { ConfirmDialog } from "../components/ConfirmDialog";
import { DatePicker } from "../components/DatePicker";
import { DeliveryPicker } from "../components/DeliveryPicker";
import {
	Dialog,
	DialogClose,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "../components/Dialog";
import { DocsHeading, DocsLayout } from "../components/DocsLayout";
import { DropdownMenu } from "../components/DropdownMenu";
import { EmptyState } from "../components/EmptyState";
import { FeatureGrid } from "../components/FeatureGrid";
import { FeatureSplit } from "../components/FeatureSplit";
import { FileUpload } from "../components/FileUpload";
import { Footer } from "../components/Footer";
import { Hero } from "../components/Hero";
import { Hint } from "../components/Hint";
import { Icon } from "../components/Icon";
import { Input } from "../components/Input";
import { Kbd } from "../components/Kbd";
import { Loading } from "../components/Loading";
import { LoadingScreen } from "../components/LoadingScreen";
import { LogoRow } from "../components/LogoRow";
import { Navbar } from "../components/Navbar";
import { NotifyMe } from "../components/NotifyMe";
import { NumberInput } from "../components/NumberInput";
import { NumberRow } from "../components/NumberRow";
import { OfflineNotice } from "../components/OfflineNotice";
import { OrderSummary } from "../components/OrderSummary";
import { OrderTracker } from "../components/OrderTracker";
import { PageHeader } from "../components/PageHeader";
import { Pagination } from "../components/Pagination";
import { PasswordInput } from "../components/PasswordInput";
import { Popover } from "../components/Popover";
import { PostCard, PostList } from "../components/PostList";
import { Price } from "../components/Price";
import { ProductCard } from "../components/ProductCard";
import { ProductGallery } from "../components/ProductGallery";
import { ProductGrid } from "../components/ProductGrid";
import { Progress } from "../components/Progress";
import { RadioGroup } from "../components/Radio";
import { RailSidebar } from "../components/RailSidebar";
import { Rating } from "../components/Rating";
import { ResultIcon } from "../components/ResultIcon";
import { Reveal } from "../components/Reveal";
import { Reviews } from "../components/Reviews";
import { Select } from "../components/Select";
import { Separator } from "../components/Separator";
import {
	Sheet,
	SheetBody,
	SheetClose,
	SheetFooter,
	SheetHeader,
	SheetTitle,
} from "../components/Sheet";
import { Sidebar } from "../components/Sidebar";
import { Skeleton } from "../components/Skeleton";
import { Sketch } from "../components/Sketch";
import { SketchFrame } from "../components/SketchFrame";
import { Slider } from "../components/Slider";
import { SpecTable } from "../components/SpecTable";
import { SsoButton } from "../components/SsoButton";
import { Stat } from "../components/Stat";
import { StateDot } from "../components/StateDot";
import { StatusLabel } from "../components/StatusLabel";
import { StatusSummary } from "../components/StatusSummary";
import { Stepper } from "../components/Stepper";
import { StockStatus } from "../components/StockStatus";
import { Switch } from "../components/Switch";
import { Table } from "../components/Table";
import { TableOfContents } from "../components/TableOfContents";
import { Tabs } from "../components/Tabs";
import { TagInput } from "../components/TagInput";
import { Testimonials } from "../components/Testimonials";
import { Textarea } from "../components/Textarea";
import { Timeline } from "../components/Timeline";
import { toast } from "../components/Toast";
import { Tooltip } from "../components/Tooltip";
import { Trend } from "../components/Trend";
import { UptimeBar } from "../components/UptimeBar";
import { VariantPicker } from "../components/VariantPicker";
import { useCart } from "../lib/useCart";

/* Krótkie przykłady do dokumentacji: po jednym na komponent. Nazwa to nazwa komponentu i „Example”. */

export function AvatarExample() {
	return (
		<AvatarGroup max={3}>
			<Avatar name="Anna Nowak" />
			<Avatar name="Jan Kowalski" />
			<Avatar name="Eva Smith" />
			<Avatar name="Tom Lee" />
		</AvatarGroup>
	);
}

export function BadgeExample() {
	return (
		<div className="flex flex-wrap gap-2">
			<Badge>New</Badge>
			<Badge variant="secondary" icon="success">
				Paid
			</Badge>
			<Badge variant="destructive" icon="error">
				Failed
			</Badge>
		</div>
	);
}

export function ButtonExample() {
	return (
		<div className="flex flex-wrap gap-3">
			<Button onClick={() => toast.success("Saved")}>Save</Button>
			<Button variant="secondary" leftIcon={<Icon name="copy" />}>
				Copy
			</Button>
			<Button variant="destructive">Delete</Button>
		</div>
	);
}

export function CardExample() {
	return (
		<Card className="w-full max-w-sm">
			<CardHeader>
				<CardTitle>Team plan</CardTitle>
				<CardDescription>Up to 10 people.</CardDescription>
			</CardHeader>
			<CardContent>Renews on 14 January.</CardContent>
			<CardFooter>
				<Button variant="secondary">Change plan</Button>
			</CardFooter>
		</Card>
	);
}

export function KbdExample() {
	return (
		<p>
			Press <Kbd keybind="mod+k" /> to search.
		</p>
	);
}

export function SeparatorExample() {
	return (
		<div className="w-full max-w-sm space-y-4">
			<p>Profile</p>
			<Separator />
			<p>Security</p>
		</div>
	);
}

export function SketchFrameExample() {
	return (
		<SketchFrame className="px-10 py-8">
			<p>Anything you want to point out</p>
		</SketchFrame>
	);
}

export function SsoButtonExample() {
	return (
		<div className="grid w-full max-w-xs gap-3">
			<SsoButton provider="google" fullWidth />
			<SsoButton provider="passkey" fullWidth />
		</div>
	);
}

export function AppShellExample() {
	return (
		<AppShell
			sidebar={
				<Sidebar
					brand="Acme"
					sections={[
						{
							items: [
								{
									label: "Orders",
									icon: <Icon name="cart" />,
									href: "/orders",
								},
							],
						},
					]}
				/>
			}
			navbar={<Navbar breadcrumbs={[{ label: "Orders" }]} />}
			footer={<Footer company="Acme" />}
		>
			<PageHeader title="Orders" />
		</AppShell>
	);
}

export function FooterExample() {
	return (
		<Footer
			company="Acme"
			links={[
				{ label: "Privacy Policy", href: "/privacy" },
				{ label: "Terms of Service", href: "/terms" },
			]}
		/>
	);
}

export function NavbarExample() {
	return (
		<Navbar
			breadcrumbs={[
				{ label: "Shop", href: "/shop" },
				{ label: "Orders" },
			]}
			actions={<Button size="sm">New order</Button>}
		/>
	);
}

export function RailSidebarExample() {
	return (
		<RailSidebar
			title="Shop"
			rail={[
				{
					label: "Shop",
					icon: <Icon name="cart" />,
					href: "/shop",
					active: true,
				},
				{ label: "Team", icon: <Icon name="user" />, href: "/team" },
			]}
			sections={[
				{
					items: [
						{
							label: "Orders",
							icon: <Icon name="file" />,
							href: "/orders",
							active: true,
						},
					],
				},
			]}
		/>
	);
}

export function SidebarExample() {
	return (
		<Sidebar
			brand="Acme"
			caption="Admin"
			sections={[
				{
					label: "Shop",
					items: [
						{
							label: "Orders",
							icon: <Icon name="cart" />,
							href: "/orders",
							active: true,
							count: 12,
						},
						{
							label: "Settings",
							icon: <Icon name="settings" />,
							href: "/settings",
						},
					],
				},
			]}
		/>
	);
}

export function AccordionExample() {
	return (
		<Accordion
			className="w-full"
			items={[
				{
					value: "delivery",
					title: "How long is delivery?",
					content: "Two working days.",
				},
				{
					value: "returns",
					title: "Can I return it?",
					content: "Yes, within 30 days.",
				},
			]}
		/>
	);
}

export function CommandMenuExample() {
	const [open, setOpen] = useState(false);
	return (
		<>
			<Button variant="secondary" onClick={() => setOpen(true)}>
				Search
			</Button>
			<CommandMenu
				open={open}
				onOpenChange={setOpen}
				keybind={null}
				items={[
					{
						id: "orders",
						label: "Orders",
						group: "Pages",
						onSelect: () => toast("Orders"),
					},
					{
						id: "team",
						label: "Team",
						group: "Pages",
						onSelect: () => toast("Team"),
					},
				]}
			/>
		</>
	);
}

export function PaginationExample() {
	const [page, setPage] = useState(1);
	return <Pagination page={page} pageCount={8} onPageChange={setPage} />;
}

export function StepperExample() {
	return (
		<Stepper
			className="w-full"
			current={1}
			steps={[
				{ label: "Cart" },
				{ label: "Delivery" },
				{ label: "Payment" },
			]}
		/>
	);
}

export function TabsExample() {
	return (
		<Tabs
			aria-label="Account"
			className="w-full"
			items={[
				{
					value: "profile",
					label: "Profile",
					content: "Your name and photo.",
				},
				{
					value: "security",
					label: "Security",
					content: "Password and passkeys.",
				},
			]}
		/>
	);
}

export function CodeInputExample() {
	return (
		<CodeInput
			label="Code from your email"
			onComplete={(code) => toast(`Checking ${code}`)}
		/>
	);
}

export function FileUploadExample() {
	const [files, setFiles] = useState<File[]>([]);
	return (
		<FileUpload
			className="w-full"
			label="Photos"
			description="PNG or JPG, up to 5 MB"
			accept="image/*"
			maxSize={5 * 1024 * 1024}
			multiple
			value={files}
			onValueChange={setFiles}
		/>
	);
}

export function InputExample() {
	return (
		<div className="w-full max-w-sm">
			<Input
				label="Email"
				type="email"
				placeholder="you@example.com"
				hint="We only write about your orders."
			/>
		</div>
	);
}

export function NumberInputExample() {
	return (
		<NumberInput
			label="Distance"
			defaultValue={10}
			min={0}
			max={100}
			unit="km"
		/>
	);
}

export function PasswordInputExample() {
	return (
		<div className="w-full max-w-sm">
			<PasswordInput
				label="New password"
				autoComplete="new-password"
				showStrength
			/>
		</div>
	);
}

export function TagInputExample() {
	return (
		<div className="w-full max-w-sm">
			<TagInput
				label="Tags"
				defaultValue={["react", "ui"]}
				placeholder="Add a tag"
			/>
		</div>
	);
}

export function TextareaExample() {
	return (
		<div className="w-full max-w-sm">
			<Textarea label="Message" placeholder="How can we help?" autoGrow />
		</div>
	);
}

export function CheckboxExample() {
	return (
		<Checkbox
			label="Send me updates"
			description="Once a month, no more."
			defaultChecked
		/>
	);
}

export function ColorPickerExample() {
	const [color, setColor] = useState("#3b82f6");
	return (
		<ColorPicker
			label="Brand color"
			value={color}
			onValueChange={setColor}
		/>
	);
}

export function ColorSwatchesExample() {
	return (
		<ColorSwatches
			label="Label color"
			colors={["#ef4444", "#f59e0b", "#22c55e", "#3b82f6"]}
			defaultValue="#22c55e"
		/>
	);
}

export function ComboboxExample() {
	return (
		<Combobox
			label="Country"
			placeholder="Search a country"
			options={[
				{ value: "de", label: "Germany" },
				{ value: "pl", label: "Poland" },
				{ value: "es", label: "Spain" },
			]}
		/>
	);
}

export function DatePickerExample() {
	const [date, setDate] = useState("");
	return (
		<DatePicker
			label="Delivery day"
			value={date}
			onValueChange={setDate}
			clearable
		/>
	);
}

export function RadioGroupExample() {
	return (
		<RadioGroup
			label="Plan"
			defaultValue="team"
			options={[
				{
					value: "solo",
					label: "Solo",
					description: "For one person.",
				},
				{
					value: "team",
					label: "Team",
					description: "Up to 10 people.",
				},
			]}
		/>
	);
}

export function SelectExample() {
	const [role, setRole] = useState("editor");
	return (
		<Select
			label="Role"
			value={role}
			onValueChange={setRole}
			options={[
				{ value: "viewer", label: "Viewer" },
				{ value: "editor", label: "Editor" },
				{ value: "admin", label: "Admin" },
			]}
		/>
	);
}

export function SliderExample() {
	return (
		<div className="w-full max-w-sm">
			<Slider
				label="Volume"
				defaultValue={40}
				showValue
				formatValue={(value) => `${value}%`}
			/>
		</div>
	);
}

export function SwitchExample() {
	const [on, setOn] = useState(true);
	return (
		<Switch
			label="Email notifications"
			checked={on}
			onChange={(event) => setOn(event.target.checked)}
		/>
	);
}

export function AnimatedNumberExample() {
	const [orders, setOrders] = useState(1204);
	return (
		<div className="flex items-center gap-6">
			<AnimatedNumber value={orders} className="text-3xl font-medium" />
			<Button
				variant="secondary"
				size="sm"
				onClick={() => setOrders(orders + 250)}
			>
				Add 250
			</Button>
		</div>
	);
}

export function ChartExample() {
	return (
		<Chart
			className="w-full"
			aria-label="Orders by month"
			x="month"
			height={200}
			series={[{ key: "orders", label: "Orders" }]}
			data={[
				{ month: "Jan", orders: 120 },
				{ month: "Feb", orders: 180 },
				{ month: "Mar", orders: 150 },
				{ month: "Apr", orders: 240 },
			]}
		/>
	);
}

export function CodeBlockExample() {
	return (
		<CodeBlock
			className="w-full"
			title="hello.ts"
			language="ts"
			code={'const name = "cornUI";\nconsole.log(name);'}
		/>
	);
}

export function ColorPaletteExample() {
	return (
		<ColorPalette
			className="w-full"
			colors={[
				{ name: "Ink", value: "#1c1917" },
				{ name: "Sand", value: "#e7e5e2" },
			]}
		/>
	);
}

export function RevealExample() {
	return <Reveal>This text fades in when it shows up on the screen.</Reveal>;
}

export function StatExample() {
	return (
		<Stat
			className="w-full max-w-xs"
			label="Revenue"
			value="$48,250"
			change={7}
			changeLabel="vs last month"
		/>
	);
}

export function StateDotExample() {
	return (
		<div className="flex gap-6">
			<StateDot tone="success">Online</StateDot>
			<StateDot tone="warning" live>
				Starting
			</StateDot>
			<StateDot tone="error">Offline</StateDot>
		</div>
	);
}

export function StatusLabelExample() {
	return <StatusLabel state="operational" />;
}

export function StatusSummaryExample() {
	return <StatusSummary states={["operational", "operational"]} />;
}

export function TableExample() {
	return (
		<Table
			aria-label="Orders"
			columns={[
				{ key: "customer", header: "Customer", sortable: true },
				{
					key: "total",
					header: "Total",
					align: "right",
					cell: (order) => `$${order.total}`,
				},
			]}
			data={[
				{ id: "1", customer: "Anna", total: 120 },
				{ id: "2", customer: "Jan", total: 80 },
			]}
			getRowId={(order) => order.id}
		/>
	);
}

export function TimelineExample() {
	return (
		<Timeline
			className="w-full max-w-sm"
			items={[
				{ id: "2", title: "Package sent", time: "Today, 10:20" },
				{ id: "1", title: "Order paid", time: "Yesterday, 18:05" },
			]}
		/>
	);
}

export function TrendExample() {
	return (
		<div className="flex gap-6">
			<Trend value={12} />
			<Trend value={-4} />
		</div>
	);
}

export function UptimeBarExample() {
	return (
		<UptimeBar
			className="w-full"
			aria-label="API"
			days={Array.from({ length: 30 }, (_, day) => ({
				date: `2026-12-${String(day + 1).padStart(2, "0")}`,
				state: day === 20 ? "outage" : "operational",
				downtime: day === 20 ? 42 : 0,
			}))}
		/>
	);
}

export function ConfirmDialogExample() {
	const [open, setOpen] = useState(false);
	return (
		<>
			<Button variant="destructive" onClick={() => setOpen(true)}>
				Delete order
			</Button>
			<ConfirmDialog
				open={open}
				onOpenChange={setOpen}
				title="Delete this order?"
				description="You cannot undo this."
				confirmLabel="Delete"
				destructive
				onConfirm={() => toast.success("Order deleted")}
			/>
		</>
	);
}

export function DialogExample() {
	const [open, setOpen] = useState(false);
	return (
		<>
			<Button onClick={() => setOpen(true)}>Invite</Button>
			<Dialog open={open} onOpenChange={setOpen}>
				<DialogHeader>
					<DialogTitle>Invite a person</DialogTitle>
					<DialogDescription>
						They will get an email with a link.
					</DialogDescription>
				</DialogHeader>
				<Input label="Email" type="email" />
				<DialogFooter>
					<Button onClick={() => setOpen(false)}>Send</Button>
				</DialogFooter>
				<DialogClose />
			</Dialog>
		</>
	);
}

export function DropdownMenuExample() {
	return (
		<DropdownMenu
			trigger={<Button variant="secondary">Actions</Button>}
			items={[
				{
					label: "Duplicate",
					icon: <Icon name="copy" />,
					onSelect: () => toast("Duplicated"),
				},
				{
					label: "Delete",
					icon: <Icon name="trash" />,
					variant: "destructive",
				},
			]}
		/>
	);
}

export function PopoverExample() {
	return (
		<Popover
			aria-label="Share"
			trigger={<Button variant="secondary">Share</Button>}
		>
			{(close) => (
				<div className="grid gap-3">
					<p>Anyone with the link can see it.</p>
					<Button size="sm" onClick={close}>
						Done
					</Button>
				</div>
			)}
		</Popover>
	);
}

export function SheetExample() {
	const [open, setOpen] = useState(false);
	return (
		<>
			<Button onClick={() => setOpen(true)}>Filters</Button>
			<Sheet open={open} onOpenChange={setOpen}>
				<SheetHeader>
					<SheetTitle>Filters</SheetTitle>
				</SheetHeader>
				<SheetBody>
					<Checkbox label="Only in stock" />
				</SheetBody>
				<SheetFooter>
					<Button onClick={() => setOpen(false)}>Show results</Button>
				</SheetFooter>
				<SheetClose />
			</Sheet>
		</>
	);
}

export function TooltipExample() {
	return (
		<Tooltip content="Copy link">
			<Button variant="secondary" size="icon" aria-label="Copy link">
				<Icon name="copy" />
			</Button>
		</Tooltip>
	);
}

export function HintExample() {
	return <Hint content="Orders paid in full, without returns.">Revenue</Hint>;
}

export function AlertExample() {
	return (
		<Alert
			icon="warning"
			className="w-full"
			action={
				<Button size="sm" variant="ghost">
					Update
				</Button>
			}
		>
			Your card expires this month.
		</Alert>
	);
}

export function EmptyStateExample() {
	return (
		<EmptyState
			sketch="folder"
			title="No files yet"
			description="Add your first file to share it with the team."
			actions={<Button>Add a file</Button>}
		/>
	);
}

export function LoadingExample() {
	const [loading, setLoading] = useState(true);
	return (
		<div className="flex items-center gap-6">
			<Loading loading={loading}>
				<Avatar name="Anna Nowak" size="lg" />
			</Loading>
			<Button
				variant="secondary"
				size="sm"
				onClick={() => setLoading(!loading)}
			>
				{loading ? "Show" : "Load again"}
			</Button>
		</div>
	);
}

export function LoadingScreenExample() {
	return (
		<div className="relative h-56 w-full">
			<LoadingScreen
				variant="line"
				fullScreen={false}
				label="Loading your orders"
			/>
		</div>
	);
}

export function OfflineNoticeExample() {
	return <OfflineNotice />;
}

export function ProgressExample() {
	return (
		<Progress aria-label="Upload" value={64} className="w-full max-w-sm" />
	);
}

export function ResultIconExample() {
	return (
		<div className="flex gap-6">
			<ResultIcon
				name="check-circle"
				variant="success"
				className="size-12"
			/>
			<ResultIcon name="clock" className="size-12" />
			<ResultIcon name="x-circle" variant="error" className="size-12" />
		</div>
	);
}

export function SkeletonExample() {
	return (
		<div className="flex w-full max-w-sm items-center gap-4">
			<Skeleton shape="circle" className="size-12" />
			<Skeleton className="flex-1" />
		</div>
	);
}

export function ToastExample() {
	return (
		<Button
			onClick={() =>
				toast("Order archived", {
					action: {
						label: "Undo",
						onClick: () => toast.success("Order is back"),
					},
				})
			}
		>
			Archive
		</Button>
	);
}

export function BlueprintExample() {
	return (
		<div className="relative grid h-56 w-full place-items-center overflow-hidden rounded-panel">
			<Blueprint />
			<p className="relative text-xl font-medium">Made for builders</p>
		</div>
	);
}

export function CallToActionExample() {
	return (
		<CallToAction
			title="Ready to start?"
			description="Set it up in five minutes."
			actions={<Button>Create an account</Button>}
		/>
	);
}

export function FeatureGridExample() {
	return (
		<FeatureGrid
			columns={2}
			items={[
				{
					title: "Fast",
					description: "Opens in a second.",
					sketch: "planet",
				},
				{
					title: "Private",
					description: "Your data stays yours.",
					sketch: "lock",
				},
			]}
		/>
	);
}

export function FeatureSplitExample() {
	return (
		<FeatureSplit
			title="See every camera"
			description="Live video from all your places on one screen."
			actions={<Button>Learn more</Button>}
			media={<Sketch name="camera" className="h-64" />}
		/>
	);
}

export function HeroExample() {
	return (
		<Hero
			title="Security for a small team"
			description="Everything you need in one place."
			actions={<Button size="lg">Get started</Button>}
		/>
	);
}

export function LogoRowExample() {
	return (
		<LogoRow
			title="Works with"
			items={[
				{
					name: "Acme",
					logo: <span className="text-xl font-medium">Acme</span>,
				},
				{
					name: "Orbit",
					logo: <span className="text-xl font-medium">Orbit</span>,
				},
			]}
		/>
	);
}

export function NumberRowExample() {
	return (
		<NumberRow
			items={[
				{ value: "99.9%", label: "Uptime" },
				{ value: "24/7", label: "Support" },
				{ value: "40", label: "Countries" },
			]}
		/>
	);
}

export function TestimonialsExample() {
	return (
		<Testimonials
			layout="single"
			items={[
				{
					quote: "We set it up in one afternoon.",
					name: "Anna Nowak",
					role: "Shop owner",
				},
			]}
		/>
	);
}

export function ApiEndpointExample() {
	return (
		<ApiEndpoint
			title="List devices"
			method="GET"
			path="/v1/devices"
			params={[
				{
					name: "limit",
					type: "number",
					description: "How many to return.",
				},
			]}
			request={[
				{
					name: "curl",
					language: "bash",
					code: "curl https://api.example.com/v1/devices",
				},
			]}
		/>
	);
}

export function AskAiExample() {
	return (
		<AskAi prompt="Read https://example.com/docs.md and help me with it." />
	);
}

export function DocsLayoutExample() {
	return (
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
	);
}

export function TableOfContentsExample() {
	return (
		<TableOfContents
			items={[
				{ id: "install", label: "Install" },
				{ id: "use-it", label: "Use it" },
				{ id: "options", label: "Options", level: 3 },
			]}
		/>
	);
}

export function ArticleLayoutExample() {
	return (
		<ArticleLayout
			title="Our new camera"
			date="2026-12-26"
			category="Products"
			back={{ label: "News", href: "/news" }}
		>
			<p>It sees in the dark and needs no cables.</p>
		</ArticleLayout>
	);
}

export function PostCardExample() {
	return (
		<div className="w-full max-w-sm">
			<PostCard
				title="Our new camera"
				description="It sees in the dark and needs no cables."
				href="/news/camera"
				date="2026-12-26"
				category="Products"
				sketch="camera"
			/>
		</div>
	);
}

export function PostListExample() {
	return (
		<PostList
			posts={[
				{
					title: "Our new camera",
					href: "/news/camera",
					date: "2026-12-26",
					sketch: "camera",
				},
				{
					title: "A bigger team",
					href: "/news/team",
					date: "2026-11-02",
				},
			]}
		/>
	);
}

export function BuyBarExample() {
	return (
		<BuyBar name="Sky Camera" price={<Price amount={249} size="sm" />}>
			<Button>Add to cart</Button>
		</BuyBar>
	);
}

export function CompareTableExample() {
	return (
		<CompareTable
			products={[
				{ id: "mini", name: "Mini" },
				{ id: "pro", name: "Pro" },
			]}
			rows={[
				{ label: "Resolution", values: ["2K", "4K"] },
				{ label: "Night vision", values: [false, true] },
			]}
		/>
	);
}

export function NotifyMeExample() {
	return <NotifyMe onSubmit={(email) => console.log(email)} />;
}

export function PriceExample() {
	return <Price amount={199} was={249} note="incl. VAT" />;
}

export function ProductCardExample() {
	return (
		<div className="w-full max-w-xs">
			<ProductCard
				name="Sky Camera"
				href="/shop/sky-camera"
				description="Sees in the dark."
				price={249}
				image={<Sketch name="camera" />}
				badge="New"
			/>
		</div>
	);
}

export function ProductGalleryExample() {
	return (
		<ProductGallery
			className="w-full max-w-md"
			images={[
				{
					alt: "Front of the camera",
					content: <Sketch name="camera" />,
				},
				{ alt: "The drone it fits", content: <Sketch name="drone" /> },
			]}
		/>
	);
}

export function ProductGridExample() {
	return (
		<ProductGrid
			filters={[{ id: "type", label: "Type" }]}
			products={[
				{
					id: "camera",
					name: "Sky Camera",
					href: "/shop/camera",
					price: 249,
					image: <Sketch name="camera" />,
					tags: { type: "Cameras" },
				},
				{
					id: "drone",
					name: "Sky Drone",
					href: "/shop/drone",
					price: 899,
					image: <Sketch name="drone" />,
					tags: { type: "Drones" },
				},
			]}
		/>
	);
}

export function RatingExample() {
	return <Rating value={4.6} count={128} />;
}

export function ReviewsExample() {
	return (
		<Reviews
			reviews={[
				{
					id: "1",
					author: "Anna",
					rating: 5,
					date: "2026-12-20",
					text: "Clear picture, even at night.",
					verified: true,
				},
			]}
		/>
	);
}

export function SpecTableExample() {
	return (
		<SpecTable
			groups={[
				{
					title: "Video",
					items: [
						{ label: "Resolution", value: "4K" },
						{ label: "Angle", value: "130°" },
					],
				},
			]}
		/>
	);
}

export function StockStatusExample() {
	return (
		<div className="flex gap-6">
			<StockStatus state="in-stock" />
			<StockStatus state="low" count={3} />
		</div>
	);
}

export function VariantPickerExample() {
	const [size, setSize] = useState("m");
	return (
		<VariantPicker
			label="Size"
			value={size}
			onValueChange={setSize}
			options={[
				{ value: "s", label: "S" },
				{ value: "m", label: "M" },
				{ value: "l", label: "L", soldOut: true },
			]}
		/>
	);
}

export function CartButtonExample() {
	return <CartButton count={2} onClick={() => toast("Open the cart")} />;
}

export function CartListExample() {
	const [quantity, setQuantity] = useState(1);
	return (
		<CartList
			className="w-full"
			items={[{ id: "camera", name: "Sky Camera", price: 249, quantity }]}
			onQuantityChange={(_, next) => setQuantity(next)}
		/>
	);
}

export function CartSheetExample() {
	const cart = useCart();
	const [open, setOpen] = useState(false);
	return (
		<div className="flex items-center gap-3">
			<Button
				onClick={() => {
					cart.add({ id: "camera", name: "Sky Camera", price: 249 });
					setOpen(true);
				}}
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
				checkout={<Button fullWidth>Checkout</Button>}
			/>
		</div>
	);
}

export function DeliveryPickerExample() {
	return (
		<DeliveryPicker
			className="w-full"
			defaultValue="courier"
			options={[
				{
					value: "courier",
					label: "Courier",
					arrives: "Tomorrow",
					price: 12,
				},
				{
					value: "locker",
					label: "Parcel locker",
					arrives: "In 2 days",
					price: 0,
				},
			]}
		/>
	);
}

export function OrderSummaryExample() {
	return (
		<OrderSummary
			className="w-full max-w-sm"
			items={[
				{ id: "camera", name: "Sky Camera", price: 249, quantity: 1 },
			]}
			delivery={0}
		>
			<Button fullWidth>Pay</Button>
		</OrderSummary>
	);
}

export function OrderTrackerExample() {
	return (
		<OrderTracker
			order="10482"
			title="Arrives Thursday, 14 January"
			current={2}
			steps={[
				{ label: "Ordered" },
				{ label: "Packed" },
				{ label: "On the way" },
				{ label: "Delivered" },
			]}
		/>
	);
}

export function IconExample() {
	return (
		<div className="flex gap-6">
			<Icon name="camera" className="size-6" />
			<Icon name="camera" variant="fill" className="size-6" />
		</div>
	);
}

export function SketchExample() {
	return <Sketch name="camera" className="h-40" />;
}
