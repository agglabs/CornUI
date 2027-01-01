import { useState, type MouseEvent, type ReactNode } from "react";
import { Button, type ButtonProps } from "../components/Button";
import { Badge, type BadgeProps } from "../components/Badge";
import { Alert, type AlertProps } from "../components/Alert";
import { Hint } from "../components/Hint";
import { Tooltip } from "../components/Tooltip";
import { Skeleton } from "../components/Skeleton";
import { SkeletonGallery } from "./skeletonGallery";
import { Progress } from "../components/Progress";
import { Separator } from "../components/Separator";
import { DropdownMenu } from "../components/DropdownMenu";
import { Avatar, AvatarGroup } from "../components/Avatar";
import { Select } from "../components/Select";
import { Input } from "../components/Input";
import { Tabs } from "../components/Tabs";
import { Combobox } from "../components/Combobox";
import { Navbar } from "../components/Navbar";
import { DocsHeading } from "../components/DocsLayout";
import { AppShell } from "../components/AppShell";
import {
	Sidebar,
	type SidebarItem,
	type SidebarAccount,
	type SidebarSection,
} from "../components/Sidebar";
import { RailSidebar } from "../components/RailSidebar";
import { Footer } from "../components/Footer";
import { ConfirmDialogDemo, ServerTableDemo } from "./tableDemos";
import { CodeInputDemo, PasswordInputDemo, SsoButtonDemo } from "./authDemos";
import {
	ChartDemo,
	DashboardSummary,
	EmptyStateDemo,
	FileUploadDemo,
	StatDemo,
	AnimatedNumberDemo,
	ResultIconDemo,
	SketchFrameDemo,
	RevealDemo,
	StateDotDemo,
	TrendDemo,
} from "./dashboardDemos";
import {
	StatusLabelDemo,
	StatusSummaryDemo,
	UptimeBarDemo,
} from "./statusDemos";
import {
	ColorPaletteDemo,
	ColorPickerDemo,
	ColorSwatchesDemo,
} from "./colorDemos";
import { CodeBlockDemo, NumberInputDemo, TagInputDemo } from "./inputDemos";
import { docsComponents } from "./docsDemos";
import { newsComponents } from "./newsDemos";
import { sectionComponents } from "./sectionDemos";
import { shopComponents } from "./shopDemos";
import { OfflineNoticeDemo } from "./offlineDemo";
import { SketchDemo } from "./sketchDemos";
import { LoadingScreenDemo } from "./loadingDemos";
import {
	AccordionDemo,
	NotificationsPopover,
	PopoverDemo,
	StepperDemo,
	TimelineDemo,
} from "./processDemos";
import {
	Sheet,
	SheetHeader,
	SheetTitle,
	SheetDescription,
	SheetBody,
	SheetFooter,
	SheetClose,
} from "../components/Sheet";
import { Slider, RangeSlider } from "../components/Slider";
import {
	DatePicker,
	DateRangePicker,
	type DateRange,
} from "../components/DatePicker";
import { toast } from "../components/Toast";
import { Pagination } from "../components/Pagination";
import { Table, type TableColumn } from "../components/Table";
import { Textarea } from "../components/Textarea";
import { Checkbox } from "../components/Checkbox";
import { RadioGroup } from "../components/Radio";
import { Switch, type SwitchProps } from "../components/Switch";
import {
	Dialog,
	DialogHeader,
	DialogTitle,
	DialogDescription,
	DialogFooter,
	DialogClose,
} from "../components/Dialog";
import {
	Card,
	CardSketch,
	CardHeader,
	CardTitle,
	CardDescription,
	CardContent,
	CardFooter,
} from "../components/Card";
import { Icon, iconNames, type IconName } from "../components/Icon";
import { Kbd } from "../components/Kbd";
import { CommandMenu, type CommandMenuItem } from "../components/CommandMenu";

/* ---------- Registry: every component and every version of it ---------- */

type Variant = NonNullable<ButtonProps["variant"]>;
type Size = NonNullable<ButtonProps["size"]>;

const buttonVariants: Variant[] = [
	"primary",
	"secondary",
	"ghost",
	"destructive",
];
const buttonSizes: Size[] = ["sm", "md", "lg"];

interface ComponentEntry {
	id: string;
	name: string;
	description: string;
	render: () => ReactNode;
}

function ButtonMatrix() {
	return (
		<div className="overflow-x-auto">
			<table className="w-full border-separate border-spacing-y-3 text-left text-sm">
				<thead>
					<tr className="text-muted-foreground">
						<th className="pr-4 font-medium">variant \ size</th>
						{buttonSizes.map((size) => (
							<th key={size} className="font-medium">
								{size}
							</th>
						))}
						<th className="font-medium">disabled</th>
						<th className="font-medium">focus (preview)</th>
					</tr>
				</thead>
				<tbody>
					{buttonVariants.map((variant) => (
						<tr key={variant}>
							<th className="pr-4 font-mono font-normal text-muted-foreground">
								{variant}
							</th>
							{buttonSizes.map((size) => (
								<td key={size}>
									<Button variant={variant} size={size}>
										Button
									</Button>
								</td>
							))}
							<td>
								<Button variant={variant} disabled>
									Button
								</Button>
							</td>
							<td>
								{/* Static preview of the focus-visible outline (color from the primary token). */}
								<Button
									variant={variant}
									className="outline-2 outline-offset-2 outline-primary"
								>
									Button
								</Button>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}

function PlusIcon() {
	return (
		<Icon name="plus" strokeWidth={2} />
	);
}

function ArrowRightIcon() {
	return (
		<Icon name="arrow-right" strokeWidth={2} />
	);
}

function ButtonIconMatrix() {
	return (
		<div className="mt-10 overflow-x-auto">
			<DocsHeading level={3} className="mb-2">Icons and loading</DocsHeading>
			<table className="w-full border-separate border-spacing-y-3 text-left text-sm">
				<thead>
					<tr className="text-muted-foreground">
						<th className="pr-4 font-medium">variant</th>
						<th className="font-medium">leftIcon</th>
						<th className="font-medium">rightIcon</th>
						<th className="font-medium">loading</th>
						<th className="font-medium">icon only (size="icon")</th>
					</tr>
				</thead>
				<tbody>
					{buttonVariants.map((variant) => (
						<tr key={variant}>
							<th className="pr-4 font-mono font-normal text-muted-foreground">
								{variant}
							</th>
							<td>
								<Button
									variant={variant}
									leftIcon={<PlusIcon />}
								>
									Add
								</Button>
							</td>
							<td>
								<Button
									variant={variant}
									rightIcon={<ArrowRightIcon />}
								>
									Next
								</Button>
							</td>
							<td>
								<Button variant={variant} loading>
									Saving
								</Button>
							</td>
							<td>
								<Button
									variant={variant}
									size="icon"
									aria-label="Add"
								>
									<PlusIcon />
								</Button>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}

type BadgeVariant = NonNullable<BadgeProps["variant"]>;
type BadgeIconName = NonNullable<BadgeProps["icon"]>;
type BadgeSize = NonNullable<BadgeProps["size"]>;

const badgeVariantsList: BadgeVariant[] = [
	"primary",
	"secondary",
	"ghost",
	"destructive",
];
const badgeIcons: BadgeIconName[] = [
	"info",
	"success",
	"warning",
	"error",
	"loading",
];
const badgeIconLabels: Record<BadgeIconName, string> = {
	info: "Info",
	success: "Success",
	warning: "Warning",
	error: "Error",
	loading: "Loading",
};
const badgeSizes: BadgeSize[] = ["sm", "md", "lg"];

function BadgeMatrix() {
	return (
		<div className="overflow-x-auto">
			<table className="w-full border-separate border-spacing-y-3 text-left text-sm">
				<thead>
					<tr className="text-muted-foreground">
						<th className="pr-4 font-medium">variant \ icon</th>
						<th className="font-medium">no icon</th>
						{badgeIcons.map((icon) => (
							<th key={icon} className="font-mono font-normal">
								{icon}
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{badgeVariantsList.map((variant) => (
						<tr key={variant}>
							<th className="pr-4 font-mono font-normal text-muted-foreground">
								{variant}
							</th>
							<td>
								<Badge variant={variant}>New</Badge>
							</td>
							{badgeIcons.map((icon) => (
								<td key={icon}>
									<Badge variant={variant} icon={icon}>
										{badgeIconLabels[icon]}
									</Badge>
								</td>
							))}
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}

function BadgeSizeMatrix() {
	return (
		<div className="mt-10 overflow-x-auto">
			<DocsHeading level={3} className="mb-2">
				Sizes and icon position
			</DocsHeading>
			<table className="w-full border-separate border-spacing-y-3 text-left text-sm">
				<thead>
					<tr className="text-muted-foreground">
						<th className="pr-4 font-medium">size</th>
						<th className="font-medium">icon left</th>
						<th className="font-medium">icon right</th>
						<th className="font-medium">loading</th>
					</tr>
				</thead>
				<tbody>
					{badgeSizes.map((size) => (
						<tr key={size}>
							<th className="pr-4 font-mono font-normal text-muted-foreground">
								{size}
							</th>
							<td>
								<Badge size={size} icon="success">
									Done
								</Badge>
							</td>
							<td>
								<Badge
									size={size}
									icon="warning"
									iconPosition="right"
								>
									Warning
								</Badge>
							</td>
							<td>
								<Badge size={size} icon="loading">
									Loading
								</Badge>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}

function BadgeInteractive() {
	const [lastAction, setLastAction] = useState<string | null>(null);
	return (
		<div className="mt-10">
			<DocsHeading level={3} className="mb-2">Clickable badges</DocsHeading>
			<div className="flex flex-wrap items-center gap-3">
				<Badge
					variant="ghost"
					icon="info"
					onClick={() => setLastAction("clicked Info")}
				>
					Click me
				</Badge>
				<Badge
					variant="destructive"
					icon="error"
					iconPosition="right"
					onClick={() => setLastAction("reported error")}
				>
					Report error
				</Badge>
				<Badge variant="secondary" icon="success" href="#button">
					Go to buttons
				</Badge>
			</div>
			<p className="mt-4 text-sm text-muted-foreground">
				Last click:{" "}
				<span className="font-mono">{lastAction ?? "—"}</span>
			</p>
		</div>
	);
}

type AlertVariant = NonNullable<AlertProps["variant"]>;
const alertVariantsList: AlertVariant[] = [
	"primary",
	"secondary",
	"destructive",
];
const alertIcons: Exclude<NonNullable<AlertProps["icon"]>, never>[] = [
	"info",
	"success",
	"warning",
	"error",
];

function AlertDemo() {
	return (
		<div className="overflow-x-auto">
			<table className="w-full border-separate border-spacing-y-3 text-left text-sm">
				<thead>
					<tr className="text-muted-foreground">
						<th className="pr-4 font-medium">variant</th>
						<th className="font-medium">no icon</th>
						{alertIcons.map((icon) => (
							<th key={icon} className="font-mono font-normal">
								{icon}
							</th>
						))}
						<th className="font-medium">loading</th>
					</tr>
				</thead>
				<tbody>
					{alertVariantsList.map((variant) => (
						<tr key={variant} className="align-top">
							<th className="pr-4 font-mono font-normal text-muted-foreground">
								{variant}
							</th>
							<td className="w-44 pr-3">
								<Alert variant={variant}>
									Message without icon
								</Alert>
							</td>
							{alertIcons.map((icon) => (
								<td key={icon} className="w-44 pr-3">
									<Alert variant={variant} icon={icon}>
										Message content
									</Alert>
								</td>
							))}
							<td className="w-44">
								<Alert variant={variant} loading>
									Saving changes
								</Alert>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}

function ToastDemo() {
	const save = () => {
		const id = toast.loading("Saving changes");
		window.setTimeout(() => toast.success("Changes saved", { id }), 1800);
	};
	return (
		<div className="space-y-8">
			<div>
				<DocsHeading level={3} className="mb-4">Variants</DocsHeading>
				<div className="flex flex-wrap gap-2">
					<Button
						variant="primary"
						onClick={() =>
							toast("New message", {
								variant: "primary",
								icon: "info",
							})
						}
					>
						Primary
					</Button>
					<Button
						variant="secondary"
						onClick={() => toast("Link copied")}
					>
						Secondary
					</Button>
					<Button
						variant="destructive"
						onClick={() => toast.error("Connection lost")}
					>
						Destructive
					</Button>
				</div>
			</div>
			<div>
				<DocsHeading level={3} className="mb-4">
					With a state or an action
				</DocsHeading>
				<div className="flex flex-wrap gap-2">
					<Button
						variant="secondary"
						onClick={() => toast.success("Changes saved")}
					>
						Success
					</Button>
					<Button
						variant="secondary"
						onClick={() => toast.warning("Storage almost full")}
					>
						Warning
					</Button>
					<Button variant="secondary" onClick={save}>
						Loading, then success
					</Button>
					<Button
						variant="secondary"
						onClick={() =>
							toast("Project archived", {
								action: {
									label: "Undo",
									onClick: () =>
										toast.success("Project restored"),
								},
							})
						}
					>
						With Undo
					</Button>
					<Button
						variant="secondary"
						onClick={() =>
							toast("Stays until you close it", {
								duration: Infinity,
							})
						}
					>
						No time limit
					</Button>
					<Button variant="ghost" onClick={() => toast.dismiss()}>
						Close all
					</Button>
				</div>
			</div>
		</div>
	);
}

const tooltipSides = ["top", "bottom", "left", "right"] as const;

/* No table here, because overflow-x-auto would clip the tooltips. */
function TooltipDemo() {
	return (
		<div className="space-y-12 py-10">
			<div>
				<DocsHeading level={3} className="mb-6">Positions</DocsHeading>
				<div className="flex flex-wrap items-center gap-x-16 gap-y-20 pl-24">
					{tooltipSides.map((side) => (
						<Tooltip
							key={side}
							side={side}
							content={`Tooltip: ${side}`}
						>
							<Button variant="secondary">{side}</Button>
						</Tooltip>
					))}
				</div>
			</div>
			<div>
				<DocsHeading level={3} className="mb-6">
					On different elements
				</DocsHeading>
				<div className="flex flex-wrap items-center gap-6">
					<Tooltip content="Add a new item">
						<Button variant="primary" size="icon" aria-label="Add">
							<PlusIcon />
						</Button>
					</Tooltip>
					<Tooltip content="Last change: today, 14:20">
						<Badge variant="ghost" icon="info">
							Changed
						</Badge>
					</Tooltip>
					<Tooltip content="The text also appears on keyboard focus">
						<Button variant="secondary">Tab and Enter</Button>
					</Tooltip>
					<Tooltip
						content="Assistant"
						description="Ask questions about your servers and logs"
					>
						<Button variant="secondary">With a description</Button>
					</Tooltip>
					<Tooltip
						content="This action cannot be undone"
						side="bottom"
					>
						<Button variant="destructive">Delete</Button>
					</Tooltip>
				</div>
			</div>
		</div>
	);
}

const hintSizes = ["sm", "md", "lg"] as const;

function HintDemo() {
	return (
		<div className="space-y-12 py-10">
			<div>
				<DocsHeading level={3} className="mb-6">Sizes</DocsHeading>
				<div className="flex flex-wrap items-center gap-10">
					<Hint size="sm" content="Next to small text">
						<span className="text-xs">Small</span>
					</Hint>
					<Hint size="md" content="Next to normal text">
						<span className="text-sm">Medium</span>
					</Hint>
					<Hint size="lg" content="Next to a heading">
						<span className="text-lg font-medium">Large</span>
					</Hint>
				</div>
			</div>
			<div>
				<DocsHeading level={3} className="mb-6">
					With a description
				</DocsHeading>
				<Hint
					content="Only open ports can be reached"
					description="All the others are closed to the internet."
				>
					<span className="text-sm">Firewall</span>
				</Hint>
			</div>
			<div>
				<DocsHeading level={3} className="mb-6">
					Only the question mark
				</DocsHeading>
				<div className="flex items-center gap-10">
					{hintSizes.map((size) => (
						<Hint
							key={size}
							size={size}
							side="bottom"
							content="More about this"
						/>
					))}
				</div>
			</div>
		</div>
	);
}

function SkeletonDemo() {
	const [loaded, setLoaded] = useState(false);
	return (
		<div className="space-y-10">
			<div className="flex flex-wrap items-center gap-3">
				<Button onClick={() => setLoaded((value) => !value)}>
					{loaded ? "Show loading" : "Show content"}
				</Button>
			</div>

			<div>
				<DocsHeading level={3} className="mb-4">Shapes</DocsHeading>
				<div className="grid max-w-xl gap-4">
					<Skeleton shape="text" className="w-full" />
					<Skeleton shape="text" className="w-3/4" />
					<Skeleton shape="text" className="w-1/2" />
					<div className="flex items-center gap-4">
						<Skeleton shape="circle" />
						<Skeleton shape="rect" className="h-12 flex-1" />
					</div>
					<Skeleton shape="rect" />
				</div>
			</div>

			<div>
				<DocsHeading level={3} className="mb-4">
					Example: card with content
				</DocsHeading>
				<div
					aria-busy={!loaded || undefined}
					className="max-w-md rounded-panel border border-border p-4"
				>
					{loaded ? (
						<div className="flex items-center gap-4">
							<div className="flex size-10 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
								AK
							</div>
							<div>
								<p className="font-semibold">Anna Kowalska</p>
								<p className="text-sm text-muted-foreground">
									Designer, today 14:20
								</p>
							</div>
						</div>
					) : (
						<>
							<span className="sr-only">Loading…</span>
							<div className="flex items-center gap-4">
								<Skeleton shape="circle" />
								<div className="grid flex-1 gap-2">
									<Skeleton shape="text" className="w-2/3" />
									<Skeleton shape="text" className="w-1/3" />
								</div>
							</div>
						</>
					)}
				</div>
			</div>
		</div>
	);
}

function ProgressDemo() {
	const [value, setValue] = useState(40);
	return (
		<div className="space-y-10">
			<div className="flex flex-wrap items-center gap-3">
				<Button
					variant="secondary"
					size="sm"
					onClick={() => setValue((v) => Math.max(0, v - 10))}
				>
					−10
				</Button>
				<Button
					variant="secondary"
					size="sm"
					onClick={() => setValue((v) => Math.min(100, v + 10))}
				>
					+10
				</Button>
				<span className="text-sm text-muted-foreground">
					Value: {value}%
				</span>
			</div>

			<div>
				<DocsHeading level={3} className="mb-4">Variants</DocsHeading>
				<div className="grid max-w-xl gap-4">
					<Progress
						aria-label="Progress: primary"
						value={value}
						variant="primary"
					/>
				</div>
			</div>

			<div>
				<DocsHeading level={3} className="mb-4">Sizes</DocsHeading>
				<div className="grid max-w-xl gap-4">
					<Progress
						aria-label="Progress: sm"
						value={value}
						size="sm"
					/>
					<Progress
						aria-label="Progress: md"
						value={value}
						size="md"
					/>
					<Progress
						aria-label="Progress: lg"
						value={value}
						size="lg"
					/>
				</div>
			</div>

			<div>
				<DocsHeading level={3} className="mb-4">Bars</DocsHeading>
				<div className="max-w-xl">
					<Progress aria-label="Used space" value={value} bars={90} />
				</div>
			</div>

			<div>
				<DocsHeading level={3} className="mb-4">
					Indeterminate mode
				</DocsHeading>
				<div className="max-w-xl">
					<Progress aria-label="Loading data" />
				</div>
			</div>
		</div>
	);
}

function SeparatorDemo() {
	return (
		<div className="max-w-xl space-y-10">
			<div>
				<DocsHeading level={3} className="mb-4">Horizontal</DocsHeading>
				<p className="text-sm text-muted-foreground">
					Content above the line.
				</p>
				<Separator className="my-4" />
				<p className="text-sm text-muted-foreground">
					Content below the line.
				</p>
			</div>

			<div>
				<DocsHeading level={3} className="mb-4">With text</DocsHeading>
				<Separator>or</Separator>
			</div>

			<div>
				<DocsHeading level={3} className="mb-4">Vertical</DocsHeading>
				<div className="flex h-10 items-stretch gap-4 text-sm">
					<span>Left</span>
					<Separator orientation="vertical" />
					<span>Right</span>
				</div>
			</div>

			<div>
				<DocsHeading level={3} className="mb-4">
					Semantic (for screen readers)
				</DocsHeading>
				<p className="text-sm text-muted-foreground">
					With <code>decorative=false</code> screen readers announce
					the section boundary.
				</p>
				<Separator decorative={false} className="my-4" />
			</div>
		</div>
	);
}

const EditIcon = () => <Icon name="edit" />;
const CopyIcon = () => <Icon name="copy" />;
const ArchiveIcon = () => <Icon name="folder" />;
const TrashIcon = () => <Icon name="trash" />;

function DropdownDemo() {
	const [last, setLast] = useState<string>("—");
	const pick = (label: string) => () => setLast(label);
	return (
		<div className="space-y-6">
			<div className="flex flex-wrap items-start gap-8">
				<DropdownMenu
					align="start"
					trigger={<Button variant="secondary">Actions</Button>}
					items={[
						{
							label: "Edit",
							icon: <EditIcon />,
							onSelect: pick("Edit"),
						},
						{
							label: "Duplicate",
							icon: <CopyIcon />,
							onSelect: pick("Duplicate"),
						},
						{
							label: "Archive",
							icon: <ArchiveIcon />,
							onSelect: pick("Archive"),
							disabled: true,
						},
						{
							label: "Delete",
							icon: <TrashIcon />,
							onSelect: pick("Delete"),
							variant: "destructive",
						},
					]}
				/>
				<DropdownMenu
					align="end"
					trigger={<Button variant="secondary">Aligned right</Button>}
					items={[
						{ label: "Profile", onSelect: pick("Profile") },
						{ label: "Settings", onSelect: pick("Settings") },
						{
							label: "Log out",
							onSelect: pick("Log out"),
							variant: "destructive",
						},
					]}
				/>
			</div>
			<div>
				<DocsHeading level={3} className="mb-4">
					Sizes and elevation
				</DocsHeading>
				<div className="flex flex-wrap items-start gap-8">
					{(["sm", "md", "lg"] as const).map((size) => (
						<DropdownMenu
							key={size}
							size={size}
							elevation="elevated"
							trigger={
								<Button variant="secondary">Size {size}</Button>
							}
							items={[
								{
									label: "Edit",
									icon: <EditIcon />,
									onSelect: pick(`Edit ${size}`),
								},
								{
									label: "Duplicate",
									icon: <CopyIcon />,
									onSelect: pick(`Duplicate ${size}`),
								},
								{
									label: "Delete",
									icon: <TrashIcon />,
									onSelect: pick(`Delete ${size}`),
									variant: "destructive",
								},
							]}
						/>
					))}
				</div>
			</div>
			<p className="text-sm text-muted-foreground">Last choice: {last}</p>
		</div>
	);
}

const avatarPeople = [
	{ name: "Anna Kowalska", src: "https://i.pravatar.cc/150?img=47" },
	{ name: "Jan Nowak", src: "https://i.pravatar.cc/150?img=12" },
	{ name: "Maria Wiśniewska" },
	{ name: "Piotr Zieliński", src: "https://broken.invalid/x.png" },
	{ name: "Ewa Lewandowska" },
	{ name: "Tomasz Wójcik" },
];

function AvatarDemo() {
	return (
		<div className="space-y-10">
			<div>
				<DocsHeading level={3} className="mb-4">Sizes</DocsHeading>
				<div className="flex items-center gap-4">
					<Avatar
						name="Anna Kowalska"
						size="xs"
						src={avatarPeople[0].src}
					/>
					<Avatar
						name="Anna Kowalska"
						size="sm"
						src={avatarPeople[0].src}
					/>
					<Avatar
						name="Anna Kowalska"
						size="md"
						src={avatarPeople[0].src}
					/>
					<Avatar
						name="Anna Kowalska"
						size="lg"
						src={avatarPeople[0].src}
					/>
					<Avatar
						name="Anna Kowalska"
						size="xl"
						src={avatarPeople[0].src}
					/>
				</div>
			</div>

			<div>
				<DocsHeading level={3} className="mb-4">
					With photo, without photo and with a broken URL
				</DocsHeading>
				<div className="flex items-center gap-4">
					<Avatar name="Jan Nowak" src={avatarPeople[1].src} />
					<Avatar name="Maria Wiśniewska" />
					<Avatar name="Piotr Zieliński" src={avatarPeople[3].src} />
				</div>
			</div>

			<div>
				<DocsHeading level={3} className="mb-4">
					Group (max 4, the rest in “+N”)
				</DocsHeading>
				<AvatarGroup max={4} size="md">
					{avatarPeople.map((person) => (
						<Avatar
							key={person.name}
							name={person.name}
							src={person.src}
							size="md"
						/>
					))}
				</AvatarGroup>
			</div>

			<div>
				<DocsHeading level={3} className="mb-4">
					Groups in all sizes
				</DocsHeading>
				<div className="flex flex-col items-start gap-4">
					{(["xs", "sm", "md", "lg", "xl"] as const).map((size) => (
						<AvatarGroup key={size} max={3} size={size}>
							{avatarPeople.map((person) => (
								<Avatar
									key={person.name}
									name={person.name}
									src={person.src}
									size={size}
								/>
							))}
						</AvatarGroup>
					))}
				</div>
			</div>

			<div>
				<DocsHeading level={3} className="mb-4">
					Small group (no counter)
				</DocsHeading>
				<AvatarGroup max={4} size="sm">
					{avatarPeople.slice(0, 3).map((person) => (
						<Avatar
							key={person.name}
							name={person.name}
							src={person.src}
							size="sm"
						/>
					))}
				</AvatarGroup>
			</div>
		</div>
	);
}

function CardDemo() {
	return (
		<div className="grid max-w-3xl gap-6 md:grid-cols-2">
			<Card>
				<CardSketch name="camera" />
				<CardHeader className="pb-6">
					<CardTitle>Sky Camera</CardTitle>
					<CardDescription>Live picture from above.</CardDescription>
				</CardHeader>
			</Card>
			<Card>
				<CardSketch name="planet" />
				<CardHeader className="pb-6">
					<CardTitle>One account for everything</CardTitle>
					<CardDescription>
						What changes for you this month.
					</CardDescription>
				</CardHeader>
			</Card>
			<Card>
				<CardHeader>
					<CardTitle>New project</CardTitle>
					<CardDescription>
						Create a project and invite your team.
					</CardDescription>
				</CardHeader>
				<CardContent>
					<p>
						The project will be visible to all organization members.
					</p>
				</CardContent>
				<CardFooter>
					<Button variant="secondary">Cancel</Button>
					<Button>Create</Button>
				</CardFooter>
			</Card>

			<Card>
				<CardHeader>
					<CardTitle>Team</CardTitle>
					<CardDescription>
						People with access to the project.
					</CardDescription>
				</CardHeader>
				<CardContent className="flex items-center justify-between gap-4">
					<AvatarGroup max={3} size="md">
						{[
							"Anna Kowalska",
							"Jan Nowak",
							"Maria Wiśniewska",
							"Tomasz Wójcik",
						].map((name) => (
							<Avatar key={name} name={name} size="md" />
						))}
					</AvatarGroup>
					<Badge variant="secondary">Active</Badge>
				</CardContent>
			</Card>

			<Card>
				<CardHeader>
					<CardTitle>Payment failed</CardTitle>
					<CardDescription>
						Update your card details within 3 days.
					</CardDescription>
				</CardHeader>
				<CardFooter>
					<Button variant="destructive">Update</Button>
				</CardFooter>
			</Card>

			<Card>
				<CardContent className="pt-6">
					<p className="text-sm text-muted-foreground">
						Card without a header, content only.
					</p>
				</CardContent>
			</Card>
		</div>
	);
}

function DialogDemo() {
	const [open, setOpen] = useState<Record<string, boolean>>({});
	const setDialog = (key: string) => (value: boolean) =>
		setOpen((prev) => ({ ...prev, [key]: value }));
	const isOpen = (key: string) => Boolean(open[key]);

	const [result, setResult] = useState("—");
	const [projectName, setProjectName] = useState("");
	const [uploadProgress, setUploadProgress] = useState(30);

	const sizes = ["sm", "md", "lg"] as const;

	return (
		<div className="space-y-8">
			<div>
				<DocsHeading level={3} className="mb-4">Basic</DocsHeading>
				<div className="flex flex-wrap items-center gap-3">
					<Button
						variant="destructive"
						onClick={() => setDialog("confirm")(true)}
					>
						Delete project
					</Button>
					<Button
						variant="secondary"
						onClick={() => setDialog("info")(true)}
					>
						Info
					</Button>
					<span className="text-sm text-muted-foreground">
						Last decision: {result}
					</span>
				</div>
			</div>

			<div>
				<DocsHeading level={3} className="mb-4">Sizes</DocsHeading>
				<div className="flex flex-wrap items-center gap-3">
					{sizes.map((size) => (
						<Button
							key={size}
							variant="secondary"
							onClick={() => setDialog(`size-${size}`)(true)}
						>
							Size {size}
						</Button>
					))}
				</div>
			</div>

			<div>
				<DocsHeading level={3} className="mb-4">Content</DocsHeading>
				<div className="flex flex-wrap items-center gap-3">
					<Button
						variant="secondary"
						onClick={() => setDialog("form")(true)}
					>
						Form
					</Button>
					<Button
						variant="secondary"
						onClick={() => setDialog("alert")(true)}
					>
						Alert inside
					</Button>
					<Button
						variant="secondary"
						onClick={() => setDialog("progress")(true)}
					>
						Progress inside
					</Button>
					<Button
						variant="secondary"
						onClick={() => setDialog("list")(true)}
					>
						Scrollable list
					</Button>
					<Button
						variant="secondary"
						onClick={() => setDialog("sticky")(true)}
					>
						Not closable by backdrop
					</Button>
				</div>
			</div>

			<Dialog
				open={isOpen("confirm")}
				onOpenChange={setDialog("confirm")}
			>
				<DialogHeader>
					<DialogTitle>Delete project?</DialogTitle>
					<DialogDescription>
						This cannot be undone. All files will be deleted.
					</DialogDescription>
				</DialogHeader>
				<DialogClose />
				<DialogFooter>
					<Button
						variant="secondary"
						onClick={() => {
							setResult("cancelled");
							setDialog("confirm")(false);
						}}
					>
						Cancel
					</Button>
					<Button
						variant="destructive"
						onClick={() => {
							setResult("deleted");
							setDialog("confirm")(false);
						}}
					>
						Delete
					</Button>
				</DialogFooter>
			</Dialog>

			<Dialog open={isOpen("info")} onOpenChange={setDialog("info")}>
				<DialogHeader>
					<DialogTitle>New version</DialogTitle>
					<DialogDescription>
						Version 0.2 is available. Click the backdrop or press
						Escape to close.
					</DialogDescription>
				</DialogHeader>
				<DialogClose />
				<DialogFooter>
					<Button onClick={() => setDialog("info")(false)}>
						Got it
					</Button>
				</DialogFooter>
			</Dialog>

			{sizes.map((size) => (
				<Dialog
					key={size}
					size={size}
					open={isOpen(`size-${size}`)}
					onOpenChange={setDialog(`size-${size}`)}
				>
					<DialogHeader>
						<DialogTitle>Size {size}</DialogTitle>
						<DialogDescription>
							The window width is set with the size prop:{" "}
							<code>{size}</code>.
						</DialogDescription>
					</DialogHeader>
					<DialogClose />
					<DialogFooter>
						<Button
							onClick={() => setDialog(`size-${size}`)(false)}
						>
							Close
						</Button>
					</DialogFooter>
				</Dialog>
			))}

			<Dialog open={isOpen("form")} onOpenChange={setDialog("form")}>
				<DialogHeader>
					<DialogTitle>New project</DialogTitle>
					<DialogDescription>
						Give the project a name.
					</DialogDescription>
				</DialogHeader>
				<DialogClose />
				<Input
					label="Project name"
					hint="You can change it later."
					value={projectName}
					onChange={(event) => setProjectName(event.target.value)}
					placeholder="e.g. Website redesign"
				/>
				<Select
					label="Visibility"
					fullWidth
					defaultValue="team"
					options={[
						{ value: "team", label: "Team" },
						{ value: "private", label: "Private" },
						{ value: "public", label: "Public" },
					]}
				/>
				<DialogFooter>
					<Button
						variant="secondary"
						onClick={() => setDialog("form")(false)}
					>
						Cancel
					</Button>
					<Button
						disabled={!projectName.trim()}
						onClick={() => {
							setResult(`saved "${projectName.trim()}"`);
							setProjectName("");
							setDialog("form")(false);
						}}
					>
						Save
					</Button>
				</DialogFooter>
			</Dialog>

			<Dialog
				sketch="plug"
				open={isOpen("alert")}
				onOpenChange={setDialog("alert")}
			>
				<DialogHeader>
					<DialogTitle>Connection lost</DialogTitle>
					<DialogDescription>
						Your changes are not saved yet.
					</DialogDescription>
				</DialogHeader>
				<DialogClose />
				<Alert variant="destructive" icon="error">
					Check your connection and try again.
				</Alert>
				<DialogFooter>
					<Button
						variant="secondary"
						onClick={() => setDialog("alert")(false)}
					>
						Close
					</Button>
					<Button onClick={() => setDialog("alert")(false)}>
						Retry
					</Button>
				</DialogFooter>
			</Dialog>

			<Dialog
				open={isOpen("progress")}
				onOpenChange={setDialog("progress")}
			>
				<DialogHeader>
					<DialogTitle>Uploading file</DialogTitle>
					<DialogDescription>
						Keep this window open until the upload finishes.
					</DialogDescription>
				</DialogHeader>
				<DialogClose />
				<div className="grid gap-2">
					<Progress
						aria-label="Upload progress"
						value={uploadProgress}
					/>
					<p className="text-sm text-muted-foreground">
						{uploadProgress}%
					</p>
				</div>
				<DialogFooter>
					<Button
						variant="secondary"
						onClick={() =>
							setUploadProgress((v) => Math.min(100, v + 20))
						}
					>
						Advance +20
					</Button>
					<Button
						disabled={uploadProgress < 100}
						onClick={() => setDialog("progress")(false)}
					>
						Done
					</Button>
				</DialogFooter>
			</Dialog>

			<Dialog open={isOpen("list")} onOpenChange={setDialog("list")}>
				<DialogHeader>
					<DialogTitle>Team members</DialogTitle>
					<DialogDescription>
						Scroll to see all members.
					</DialogDescription>
				</DialogHeader>
				<DialogClose />
				<ul className="-mx-2 max-h-64 overflow-y-auto">
					{Array.from({ length: 12 }, (_, index) => {
						const person =
							avatarPeople[index % avatarPeople.length];
						return (
							<li
								key={index}
								className="flex items-center gap-3 rounded-control px-2 py-2 hover:bg-accent"
							>
								<Avatar
									name={person.name}
									src={person.src}
									size="sm"
								/>
								<span className="flex-1 text-sm">
									{person.name} #{index + 1}
								</span>
								{index === 0 && (
									<Badge variant="secondary">Owner</Badge>
								)}
							</li>
						);
					})}
				</ul>
				<DialogFooter>
					<Button onClick={() => setDialog("list")(false)}>
						Close
					</Button>
				</DialogFooter>
			</Dialog>

			<Dialog
				open={isOpen("sticky")}
				onOpenChange={setDialog("sticky")}
				closeOnOverlayClick={false}
			>
				<DialogHeader>
					<DialogTitle>Action required</DialogTitle>
					<DialogDescription>
						A click outside does nothing here. Use a button or
						Escape.
					</DialogDescription>
				</DialogHeader>
				<DialogFooter>
					<Button onClick={() => setDialog("sticky")(false)}>
						Understood
					</Button>
				</DialogFooter>
			</Dialog>
		</div>
	);
}

const countryOptions = [
	{ value: "pl", label: "Polish", icon: "🇵🇱", description: "Polska" },
	{ value: "de", label: "German", icon: "🇩🇪", description: "Deutschland" },
	{ value: "fr", label: "French", icon: "🇫🇷", description: "France" },
	{
		value: "gb",
		label: "English (UK)",
		icon: "🇬🇧",
		description: "United Kingdom",
	},
	{
		value: "us",
		label: "English (US)",
		icon: "🇺🇸",
		description: "United States",
	},
	{ value: "es", label: "Spanish", icon: "🇪🇸", description: "España" },
	{
		value: "it",
		label: "Italian",
		icon: "🇮🇹",
		description: "Italia",
		disabled: true,
	},
];

const languageNames = [
	"Arabic",
	"Bulgarian",
	"Catalan",
	"Czech",
	"Danish",
	"Dutch",
	"Estonian",
	"Finnish",
	"Greek",
	"Hebrew",
	"Hindi",
	"Hungarian",
	"Icelandic",
	"Indonesian",
	"Japanese",
	"Korean",
	"Latvian",
	"Lithuanian",
	"Norwegian",
	"Portuguese",
	"Romanian",
	"Russian",
	"Serbian",
	"Slovak",
	"Slovenian",
	"Swedish",
	"Thai",
	"Turkish",
	"Ukrainian",
	"Vietnamese",
];

const planIcon = (
	<Icon name="layers" />
);
const boltIcon = (
	<Icon name="zap" />
);
const starIcon = (
	<Icon name="star" />
);

function SelectDemo() {
	const [country, setCountry] = useState("pl");
	const [language, setLanguage] = useState("");
	const [plan, setPlan] = useState("");
	return (
		<div className="space-y-8">
			<div>
				<DocsHeading level={3} className="mb-4">Sizes</DocsHeading>
				<div className="flex flex-wrap items-center gap-4">
					<Select
						aria-label="Small"
						size="sm"
						defaultValue="a"
						options={[
							{ value: "a", label: "Small" },
							{ value: "b", label: "Option B" },
						]}
					/>
					<Select
						aria-label="Medium"
						size="md"
						defaultValue="a"
						options={[
							{ value: "a", label: "Medium" },
							{ value: "b", label: "Option B" },
						]}
					/>
					<Select
						aria-label="Large"
						size="lg"
						defaultValue="a"
						options={[
							{ value: "a", label: "Large" },
							{ value: "b", label: "Option B" },
						]}
					/>
				</div>
			</div>

			<div>
				<DocsHeading level={3} className="mb-4">Group headings</DocsHeading>
				<Select
					aria-label="Region"
					placeholder="Choose a region"
					options={[
						{ value: "pl", label: "Poland", group: "Europe" },
						{ value: "de", label: "Germany", group: "Europe" },
						{
							value: "us",
							label: "United States",
							group: "Americas",
						},
						{ value: "ca", label: "Canada", group: "Americas" },
						{ value: "jp", label: "Japan", group: "Asia" },
					]}
				/>
			</div>

			<div>
				<DocsHeading level={3} className="mb-4">
					Loading and no options
				</DocsHeading>
				<div className="flex flex-wrap items-center gap-4">
					<Select
						aria-label="Loading"
						loading
						placeholder="Loading options…"
						options={[]}
					/>
					<Select
						aria-label="No results"
						placeholder="Nothing here"
						options={[]}
						emptyMessage="No results found"
					/>
				</div>
			</div>

			<div>
				<DocsHeading level={3} className="mb-4">
					Flags and descriptions
				</DocsHeading>
				<div className="flex flex-wrap items-center gap-4">
					<Select
						aria-label="Language"
						options={countryOptions}
						value={country}
						onValueChange={setCountry}
					/>
					<span className="text-sm text-muted-foreground">
						Selected: {country}
					</span>
				</div>
			</div>

			<div>
				<DocsHeading level={3} className="mb-4">Icons</DocsHeading>
				<div className="flex flex-wrap items-center gap-4">
					<Select
						aria-label="Plan"
						placeholder="Choose a plan"
						value={plan}
						onValueChange={setPlan}
						options={[
							{
								value: "starter",
								label: "Starter",
								icon: planIcon,
								description: "For small teams",
							},
							{
								value: "pro",
								label: "Pro",
								icon: boltIcon,
								description: "Unlimited projects",
							},
							{
								value: "team",
								label: "Team",
								icon: starIcon,
								description: "Admin controls",
							},
						]}
					/>
				</div>
			</div>

			<div>
				<DocsHeading level={3} className="mb-4">
					Many options (scrolls, type a letter to jump)
				</DocsHeading>
				<Select
					aria-label="Translation language"
					placeholder="Choose a language"
					value={language}
					onValueChange={setLanguage}
					options={languageNames.map((name) => ({
						value: name.toLowerCase(),
						label: name,
					}))}
				/>
			</div>

			<div>
				<DocsHeading level={3} className="mb-4">
					Full width and disabled
				</DocsHeading>
				<div className="grid max-w-md gap-4">
					<Select
						aria-label="Billing period"
						fullWidth
						disabled
						options={[
							{ value: "monthly", label: "Monthly billing" },
						]}
						defaultValue="monthly"
					/>
				</div>
			</div>
		</div>
	);
}

const searchIcon = (
	<Icon name="search" />
);

function InputDemo() {
	const [email, setEmail] = useState("anna@");
	const valid = /^\S+@\S+\.\S+$/.test(email);
	return (
		<div className="space-y-8">
			<div>
				<DocsHeading level={3} className="mb-4">Sizes</DocsHeading>
				<div className="grid items-center gap-4 md:grid-cols-3">
					<Input aria-label="Small" size="sm" placeholder="Small" />
					<Input aria-label="Medium" size="md" placeholder="Medium" />
					<Input aria-label="Large" size="lg" placeholder="Large" />
				</div>
			</div>
			<div>
				<DocsHeading level={3} className="mb-4">
					Label, hint and error
				</DocsHeading>
				<div className="grid items-start gap-6 md:grid-cols-2">
					<Input
						label="Mission name"
						hint="Visible to the whole team."
						placeholder="e.g. Starlink 12"
					/>
					<Input
						label="Email"
						type="email"
						value={email}
						onChange={(event) => setEmail(event.target.value)}
						error={
							valid ? undefined : "Enter a full email address."
						}
					/>
				</div>
			</div>
			<div>
				<DocsHeading level={3} className="mb-4">
					Icon, unit and disabled
				</DocsHeading>
				<div className="grid gap-4 md:grid-cols-3">
					<Input
						aria-label="Search"
						type="search"
						leftIcon={searchIcon}
						placeholder="Search"
					/>
					<Input
						aria-label="Altitude"
						inputMode="numeric"
						defaultValue="550"
						rightSlot={
							<span className="font-mono text-xs">km</span>
						}
					/>
					<Input
						aria-label="Locked"
						disabled
						defaultValue="Locked value"
					/>
				</div>
			</div>
		</div>
	);
}

const choiceSizeList = ["sm", "md", "lg"] as const;

function TextareaDemo() {
	return (
		<div className="grid items-start gap-6 md:grid-cols-2">
			<Textarea
				label="Notes"
				hint="Drag the corner to resize."
				placeholder="Write something…"
			/>
			<Textarea
				label="Grows with the text"
				autoGrow
				defaultValue={
					"Stage separation confirmed.\nLanding burn started."
				}
			/>
			<Textarea
				label="Reason"
				error="Write at least 10 characters."
				defaultValue="Late"
			/>
			<Textarea
				label="Locked"
				disabled
				defaultValue="This report is closed."
			/>
		</div>
	);
}

const checklist = ["Engines", "Navigation", "Telemetry"];

function CheckboxDemo() {
	const [done, setDone] = useState<string[]>(["Engines"]);
	const all = done.length === checklist.length;
	return (
		<div className="space-y-8">
			<div>
				<DocsHeading level={3} className="mb-4">Sizes</DocsHeading>
				<div className="flex flex-wrap items-center gap-8">
					{choiceSizeList.map((size) => (
						<Checkbox
							key={size}
							size={size}
							label={size}
							defaultChecked
						/>
					))}
				</div>
			</div>
			<div>
				<DocsHeading level={3} className="mb-4">Select all</DocsHeading>
				<div className="grid gap-3">
					<Checkbox
						label="All systems"
						checked={all}
						indeterminate={done.length > 0 && !all}
						onChange={() => setDone(all ? [] : checklist)}
					/>
					<div className="grid gap-3 pl-8">
						{checklist.map((item) => (
							<Checkbox
								key={item}
								label={item}
								checked={done.includes(item)}
								onChange={(event) =>
									setDone(
										event.target.checked
											? [...done, item]
											: done.filter((d) => d !== item),
									)
								}
							/>
						))}
					</div>
				</div>
			</div>
			<div>
				<DocsHeading level={3} className="mb-4">
					Description, error and disabled
				</DocsHeading>
				<div className="grid gap-5">
					<Checkbox
						label="Weekly report"
						description="One email every Monday."
					/>
					<Checkbox
						label="I accept the terms"
						error="Accept the terms to continue."
					/>
					<Checkbox label="Locked" disabled defaultChecked />
				</div>
			</div>
		</div>
	);
}

const planOptions = [
	{ value: "basic", label: "Basic", description: "1 project" },
	{ value: "pro", label: "Pro", description: "Unlimited projects" },
	{ value: "team", label: "Team", description: "Shared access" },
];

function RadioDemo() {
	return (
		<div className="space-y-10">
			<RadioGroup
				label="Cards"
				variant="card"
				orientation="horizontal"
				defaultValue="pro"
				options={planOptions}
			/>
			<div className="grid items-start gap-10 md:grid-cols-2">
				<RadioGroup
					label="Vertical"
					defaultValue="email"
					hint="Arrow keys change the choice."
					options={[
						{ value: "email", label: "Email" },
						{ value: "sms", label: "Text message" },
						{ value: "phone", label: "Phone", disabled: true },
					]}
				/>
				<RadioGroup
					label="Error"
					orientation="horizontal"
					error="Choose one option."
					options={[
						{ value: "yes", label: "Yes" },
						{ value: "no", label: "No" },
					]}
				/>
			</div>
			<div className="flex flex-wrap items-center gap-8">
				{choiceSizeList.map((size) => (
					<RadioGroup
						key={size}
						aria-label={`Size ${size}`}
						className="w-auto"
						size={size}
						defaultValue="a"
						options={[{ value: "a", label: size }]}
					/>
				))}
			</div>
		</div>
	);
}

/** Zmiana, która czeka na odpowiedź. Przy `fails` przełącznik wraca. */
function SavingSwitch({
	fails = false,
	...props
}: SwitchProps & { fails?: boolean }) {
	const [checked, setChecked] = useState(false);
	const [loading, setLoading] = useState(false);
	return (
		<Switch
			reverse
			{...props}
			checked={checked}
			loading={loading}
			onChange={({ target }) => {
				const next = target.checked;
				setChecked(next);
				setLoading(true);
				setTimeout(() => {
					setLoading(false);
					if (!fails) return;
					setChecked(!next);
					toast.error("It was not saved. Try again.");
				}, 1500);
			}}
		/>
	);
}

function SwitchDemo() {
	return (
		<div className="space-y-8">
			<div className="flex flex-wrap items-center gap-8">
				{choiceSizeList.map((size) => (
					<Switch
						key={size}
						size={size}
						label={size}
						defaultChecked
					/>
				))}
				<Switch label="Off" />
				<Switch label="Disabled" disabled defaultChecked />
				<Switch label="Loading" loading defaultChecked />
			</div>
			<div>
				<DocsHeading level={3} className="mb-4">Settings list</DocsHeading>
				<Card className="max-w-lg gap-5 p-6">
					<Switch
						reverse
						label="Launch alerts"
						description="Get a message 10 minutes before launch."
						defaultChecked
					/>
					<Separator />
					<Switch
						reverse
						label="Autoplay video"
						description="Play the stream without a click."
					/>
				</Card>
			</div>
			<div>
				<DocsHeading level={3} className="mb-4">Waits for an answer</DocsHeading>
				<Card className="max-w-lg gap-5 p-6">
					<SavingSwitch
						label="Network drive"
						description="It is locked until the change is saved."
					/>
					<Separator />
					<SavingSwitch
						fails
						label="Offline device"
						description="It goes back when the change fails."
					/>
				</Card>
			</div>
		</div>
	);
}

function FormDemo() {
	const [errors, setErrors] = useState<Record<string, string>>({});
	const [sent, setSent] = useState<string | null>(null);
	const clear = (key: string) => () =>
		setErrors(({ [key]: _removed, ...rest }) => rest);
	return (
		<Card className="max-w-xl p-6 sm:p-8">
			<form
				noValidate
				className="grid gap-6"
				onSubmit={(event) => {
					event.preventDefault();
					const data = Object.fromEntries(
						new FormData(event.currentTarget),
					) as Record<string, string>;
					const next: Record<string, string> = {};
					if (!data.fullName.trim())
						next.fullName = "Enter your name.";
					if (!data.role) next.role = "Choose a role.";
					if (!data.plan) next.plan = "Choose a plan.";
					if (!data.terms)
						next.terms = "Accept the terms to continue.";
					setErrors(next);
					setSent(
						Object.keys(next).length
							? null
							: JSON.stringify(data, null, 2),
					);
				}}
			>
				<div className="grid items-start gap-6 sm:grid-cols-2">
					<Input
						label="Full name"
						name="fullName"
						autoComplete="name"
						placeholder="Anna Kowalska"
						error={errors.fullName}
						onChange={clear("fullName")}
					/>
					<Select
						label="Role"
						name="role"
						fullWidth
						placeholder="Choose a role"
						error={errors.role}
						onValueChange={clear("role")}
						options={[
							{ value: "engineer", label: "Engineer" },
							{ value: "designer", label: "Designer" },
							{ value: "pilot", label: "Pilot" },
						]}
					/>
				</div>
				<RadioGroup
					label="Plan"
					name="plan"
					variant="card"
					orientation="horizontal"
					options={planOptions}
					error={errors.plan}
					onValueChange={clear("plan")}
				/>
				<Textarea
					label="Message"
					name="message"
					hint="Optional."
					placeholder="What are you building?"
				/>
				<Switch
					reverse
					name="updates"
					label="Product updates"
					description="At most one email a month."
				/>
				<Checkbox
					name="terms"
					label="I accept the terms"
					error={errors.terms}
					onChange={clear("terms")}
				/>
				<Button type="submit" fullWidth>
					Create account
				</Button>
				{sent && (
					<div role="status" className="grid gap-2 text-sm">
						<span className="font-medium">
							Form is valid. Data sent:
						</span>
						<pre className="overflow-x-auto rounded-panel border border-border bg-field p-4 font-mono text-xs text-muted-foreground">
							{sent}
						</pre>
					</div>
				)}
			</form>
		</Card>
	);
}

const rockets = [
	{
		value: "falcon9",
		label: "Falcon 9",
		height: "70 m",
		engines: "9",
		payload: "22.8 t",
	},
	{
		value: "heavy",
		label: "Falcon Heavy",
		height: "70 m",
		engines: "27",
		payload: "63.8 t",
	},
	{
		value: "dragon",
		label: "Dragon",
		height: "8.1 m",
		engines: "16",
		payload: "6 t",
	},
];

const manyTabs = [
	"Overview",
	"Wi-Fi",
	"Bluetooth",
	"433 MHz",
	"Infrared",
	"nRF24",
	"Settings",
].map((label) => ({ value: label, label }));

function TabsDemo() {
	const [range, setRange] = useState("week");
	return (
		<div className="space-y-14">
			<div>
				<DocsHeading level={3} className="mb-4">Underline</DocsHeading>
				<Tabs
					aria-label="Vehicles"
					items={rockets.map((rocket) => ({
						value: rocket.value,
						label: rocket.label,
						content: (
							<dl className="grid grid-cols-3 gap-4">
								{[
									["Height", rocket.height],
									["Engines", rocket.engines],
									["Payload to orbit", rocket.payload],
								].map(([term, detail]) => (
									<div
										key={term}
										className="flex flex-col-reverse justify-end gap-1"
									>
										<dt className="text-sm text-muted-foreground">
											{term}
										</dt>
										<dd className="text-2xl font-medium tracking-tight sm:text-4xl">
											{detail}
										</dd>
									</div>
								))}
							</dl>
						),
					}))}
				/>
			</div>
			<div>
				<DocsHeading level={3} className="mb-4">
					Pill, without content
				</DocsHeading>
				<div className="flex flex-wrap items-center gap-4">
					<Tabs
						aria-label="Time range"
						variant="pill"
						value={range}
						onValueChange={setRange}
						items={[
							{ value: "day", label: "Day" },
							{ value: "week", label: "Week" },
							{ value: "month", label: "Month" },
							{ value: "year", label: "Year", disabled: true },
						]}
					/>
					<span className="text-sm text-muted-foreground">
						Selected: {range}
					</span>
				</div>
			</div>
			<div>
				<DocsHeading level={3} className="mb-4">
					More tabs than space
				</DocsHeading>
				<div className="grid max-w-sm gap-6">
					<Tabs
						aria-label="Radio device"
						variant="pill"
						items={manyTabs}
					/>
					<Tabs aria-label="Radio device, line" items={manyTabs} />
				</div>
			</div>
			<div>
				<DocsHeading level={3} className="mb-4">
					Icons, counter and kept text
				</DocsHeading>
				<Tabs
					aria-label="Project"
					keepMounted
					items={[
						{
							value: "edit",
							label: "Draft",
							icon: <EditIcon />,
							content: (
								<Textarea
									aria-label="Draft"
									className="max-w-lg"
									placeholder="Write here, switch tabs and come back."
								/>
							),
						},
						{
							value: "archive",
							label: "Archive",
							icon: <ArchiveIcon />,
							count: 12,
							content: (
								<p className="text-muted-foreground">
									12 archived drafts.
								</p>
							),
						},
						{
							value: "trash",
							label: "Trash",
							icon: <TrashIcon />,
							count: 0,
							content: (
								<p className="text-muted-foreground">
									Trash is empty.
								</p>
							),
						},
					]}
				/>
			</div>
			<div>
				<DocsHeading level={3} className="mb-4">
					Sizes and full width
				</DocsHeading>
				<div className="grid gap-4">
					{choiceSizeList.map((size) => (
						<Tabs
							key={size}
							aria-label={`Size ${size}`}
							variant="pill"
							size={size}
							items={[
								{ value: "a", label: `Size ${size}` },
								{ value: "b", label: "Second" },
							]}
						/>
					))}
					<Tabs
						aria-label="Full width"
						variant="pill"
						fullWidth
						className="max-w-lg"
						items={[
							{ value: "a", label: "Sign in" },
							{ value: "b", label: "Sign up" },
						]}
					/>
				</div>
			</div>
		</div>
	);
}

function PaginationDemo() {
	const [page, setPage] = useState(5);
	const [short, setShort] = useState(1);
	return (
		<div className="space-y-8">
			<div>
				<DocsHeading level={3} className="mb-4">Many pages</DocsHeading>
				<Pagination page={page} pageCount={20} onPageChange={setPage} />
			</div>
			<div>
				<DocsHeading level={3} className="mb-4">Few pages</DocsHeading>
				<Pagination
					aria-label="Few pages"
					page={short}
					pageCount={4}
					onPageChange={setShort}
				/>
			</div>
			<div>
				<DocsHeading level={3} className="mb-4">Sizes</DocsHeading>
				<div className="grid gap-4">
					{choiceSizeList.map((size) => (
						<Pagination
							key={size}
							aria-label={`Size ${size}`}
							size={size}
							page={page}
							pageCount={20}
							onPageChange={setPage}
						/>
					))}
				</div>
			</div>
		</div>
	);
}

type Mission = {
	id: string;
	name: string;
	site: string;
	date: string;
	payload: number | null;
	status: "Scheduled" | "Completed" | "Aborted";
};

/* Made-up data. */
const missions: Mission[] = Array.from({ length: 42 }, (_, i) => ({
	id: `m${i + 1}`,
	name: `${["Aurora", "Borealis", "Comet", "Drift", "Ember"][i % 5]} ${i + 1}`,
	site: ["North pad", "South pad", "Sea platform"][(i * 2) % 3],
	date: new Date(Date.UTC(2026, 0, 5 + i * 9)).toISOString(),
	payload: i % 11 === 6 ? null : 1200 + ((i * 7919) % 15000),
	status: i > 36 ? "Scheduled" : i % 9 === 4 ? "Aborted" : "Completed",
}));

const missionDate = new Intl.DateTimeFormat("en", {
	dateStyle: "medium",
	timeZone: "UTC",
});
const missionIcons = {
	Scheduled: "info",
	Completed: "success",
	Aborted: "error",
} as const;

const missionColumns: TableColumn<Mission>[] = [
	{
		key: "name",
		header: "Mission",
		sortable: true,
		cell: (m) => <span className="font-medium">{m.name}</span>,
	},
	{
		key: "site",
		header: "Site",
		sortable: true,
		cell: (m) => <span className="text-muted-foreground">{m.site}</span>,
	},
	{
		key: "date",
		header: "Date",
		sortable: true,
		cell: (m) => missionDate.format(new Date(m.date)),
	},
	{
		key: "payload",
		header: "Payload (kg)",
		sortable: true,
		align: "right",
		cell: (m) => m.payload?.toLocaleString("en") ?? "—",
	},
	{
		key: "status",
		header: "Status",
		hint: {
			content: "It may take a moment for the status to update.",
		},
		phone: "value",
		sortable: true,
		cell: (m) => (
			<Badge
				size="sm"
				variant={m.status === "Aborted" ? "destructive" : "secondary"}
				icon={missionIcons[m.status]}
			>
				{m.status}
			</Badge>
		),
	},
	{
		key: "actions",
		header: <span className="sr-only">Actions</span>,
		align: "right",
		className: "w-px",
		phone: "actions",
		phoneCell: (m) => (
			<div className="flex gap-2">
				<Button
					size="sm"
					variant="secondary"
					className="flex-1"
					onClick={() => toast(`Editing ${m.name}`)}
				>
					Edit
				</Button>
				<Button
					size="sm"
					variant="secondary"
					className="flex-1"
					onClick={() => toast.success(`${m.name} duplicated`)}
				>
					Duplicate
				</Button>
			</div>
		),
		cell: (m) => (
			<DropdownMenu
				align="end"
				trigger={
					<Button
						variant="ghost"
						size="icon"
						className="size-8"
						aria-label={`Actions for ${m.name}`}
					>
						<svg
							viewBox="0 0 24 24"
							fill="currentColor"
							aria-hidden="true"
						>
							<circle cx="5" cy="12" r="2" />
							<circle cx="12" cy="12" r="2" />
							<circle cx="19" cy="12" r="2" />
						</svg>
					</Button>
				}
				items={[
					{
						label: "Edit",
						icon: <EditIcon />,
						onSelect: () => toast(`Editing ${m.name}`),
					},
					{
						label: "Duplicate",
						icon: <CopyIcon />,
						onSelect: () => toast.success(`${m.name} duplicated`),
					},
					{
						label: "Delete",
						icon: <TrashIcon />,
						onSelect: () => toast.error(`${m.name} deleted`),
						variant: "destructive",
					},
				]}
			/>
		),
	},
];

function TableDemo() {
	const [query, setQuery] = useState("");
	const [selected, setSelected] = useState<string[]>([]);
	const [loading, setLoading] = useState(false);
	const found = missions.filter((m) =>
		m.name.toLowerCase().includes(query.trim().toLowerCase()),
	);
	return (
		<div className="space-y-12">
			<div>
				<DocsHeading level={3} className="mb-4">
					Sorting, selection, search and pages
				</DocsHeading>
				<div className="mb-4 flex flex-wrap items-center justify-between gap-4">
					<Input
						aria-label="Search missions"
						type="search"
						className="max-w-xs"
						leftIcon={searchIcon}
						placeholder="Search missions"
						value={query}
						onChange={(event) => setQuery(event.target.value)}
					/>
					<Switch
						label="Loading"
						checked={loading}
						onChange={(event) => setLoading(event.target.checked)}
					/>
				</div>
				<Table
					aria-label="Missions"
					columns={missionColumns}
					data={found}
					getRowId={(m) => m.id}
					defaultSort={{ key: "date", direction: "desc" }}
					pageSize={8}
					selectedIds={selected}
					onSelectionChange={setSelected}
					loading={loading}
					emptyMessage={`No missions match “${query}”.`}
				/>
			</div>
			<div>
				<DocsHeading level={3}>On a phone</DocsHeading>
				<p className="mb-4 mt-1 text-sm text-muted-foreground">
					The same table with less space. Tap a row to see the rest.
				</p>
				<Table
					aria-label="Missions on a phone"
					className="max-w-94"
					columns={missionColumns}
					data={missions.slice(0, 4)}
					getRowId={(m) => m.id}
				/>
			</div>
			<div>
				<DocsHeading level={3} className="mb-4">Simple, small</DocsHeading>
				<Table
					aria-label="Vehicles"
					size="sm"
					className="max-w-lg"
					data={rockets}
					getRowId={(rocket) => rocket.value}
					columns={[
						{ key: "label", header: "Vehicle" },
						{ key: "height", header: "Height", align: "right" },
						{ key: "engines", header: "Engines", align: "right" },
					]}
				/>
			</div>
		</div>
	);
}

const cityOptions = [
	{ value: "lodz", label: "Łódź", group: "Poland" },
	{ value: "krakow", label: "Kraków", group: "Poland" },
	{ value: "warszawa", label: "Warszawa", group: "Poland" },
	{ value: "berlin", label: "Berlin", group: "Germany" },
	{ value: "koeln", label: "Köln", group: "Germany" },
	{ value: "muenchen", label: "München", group: "Germany", disabled: true },
];

const command = (
	group: string,
	label: string,
	icon: IconName,
	extra?: Partial<CommandMenuItem>,
): CommandMenuItem => ({
	id: label,
	group,
	label,
	icon: <Icon name={icon} />,
	onSelect: () => toast(label),
	...extra,
});

const commands = [
	command("Pages", "Overview", "dashboard", { keywords: ["home", "start"] }),
	command("Pages", "Recordings", "recordings", {
		keywords: ["video", "photos"],
	}),
	command("Pages", "Activity", "clock", { keywords: ["history", "log"] }),
	command("Devices", "Sky", "camera", { description: "Camera, online" }),
	command("Devices", "Falcon", "plane", { description: "Drone, flying" }),
	command("Devices", "Łódź", "server", {
		description: "Offline",
		disabled: true,
	}),
	command("Actions", "Add device", "plus", {
		keywords: ["new", "connect"],
		keybind: "mod+j",
	}),
	command("Actions", "Take a photo", "camera", { keybind: "mod+e" }),
	command("Actions", "Sign out", "log-out", { keywords: ["log out"] }),
];

function KbdDemo() {
	return (
		<div className="space-y-10">
			<div className="flex flex-wrap items-center gap-6">
				{["mod+k", "shift+n", "alt+up", "mod+enter", "esc", "/"].map(
					(keybind) => (
						<Kbd key={keybind} keybind={keybind} />
					),
				)}
			</div>
			<div>
				<DocsHeading level={3} className="mb-4">
					Input: the key puts the cursor in the field
				</DocsHeading>
				<div className="grid gap-4 md:grid-cols-3">
					<Input
						aria-label="Search orders"
						leftIcon={<Icon name="search" />}
						placeholder="Search orders"
						keybind="/"
					/>
					<Input
						aria-label="Go to order"
						placeholder="Go to order"
						keybind="mod+shift+o"
					/>
				</div>
			</div>
			<div>
				<DocsHeading level={3} className="mb-4">
					Button: the key clicks it
				</DocsHeading>
				<div className="flex flex-wrap items-center gap-3">
					<Button keybind="n" onClick={() => toast("New order")}>
						New order
					</Button>
					<Button
						variant="secondary"
						keybind="mod+s"
						onClick={() => toast("Saved")}
					>
						Save
					</Button>
					<Button
						variant="secondary"
						size="sm"
						keybind="e"
						onClick={() => toast("Edit")}
					>
						Edit
					</Button>
					<Button
						variant="destructive"
						keybind="shift+d"
						onClick={() => toast("Deleted")}
					>
						Delete
					</Button>
					<Button variant="secondary" keybind="x" disabled>
						Disabled
					</Button>
				</div>
			</div>
		</div>
	);
}

function CommandMenuDemo() {
	const [open, setOpen] = useState(false);
	return (
		<>
			<Button
				variant="secondary"
				leftIcon={<Icon name="search" />}
				onClick={() => setOpen(true)}
			>
				Open menu
			</Button>
			<p className="mt-4 text-sm text-muted-foreground">
				Press <Kbd keybind="mod+k" className="mx-1" /> to search all
				pages.
			</p>
			<CommandMenu
				open={open}
				onOpenChange={setOpen}
				items={commands}
				keybind={null}
				placeholder="Search pages, devices and actions…"
			/>
		</>
	);
}

function ComboboxDemo() {
	const [country, setCountry] = useState("pl");
	return (
		<div className="grid items-start gap-x-6 gap-y-8 md:grid-cols-2">
			<Combobox
				label="Language"
				hint={`Selected: ${country || "nothing"}`}
				fullWidth
				clearable
				options={countryOptions}
				value={country}
				onValueChange={setCountry}
			/>
			<Combobox
				label="Long list"
				fullWidth
				placeholder="Search 30 languages"
				options={languageNames.map((name) => ({
					value: name.toLowerCase(),
					label: name,
				}))}
			/>
			<Combobox
				label="Groups"
				hint="Typing “lodz” finds Łódź."
				fullWidth
				placeholder="Search cities"
				options={cityOptions}
			/>
			<Combobox
				label="Error"
				fullWidth
				error="Choose a city."
				options={cityOptions}
			/>
			<div className="flex flex-wrap items-center gap-4 md:col-span-2">
				{choiceSizeList.map((size) => (
					<Combobox
						key={size}
						aria-label={`Size ${size}`}
						size={size}
						placeholder={`Size ${size}`}
						options={cityOptions}
					/>
				))}
				<Combobox
					aria-label="Disabled"
					disabled
					defaultValue="berlin"
					options={cityOptions}
				/>
			</div>
		</div>
	);
}

function SliderDemo() {
	const [volume, setVolume] = useState(40);
	const [price, setPrice] = useState<[number, number]>([200, 650]);
	return (
		<div className="grid items-start gap-x-12 gap-y-10 md:grid-cols-2">
			<Slider
				label="Volume"
				showValue
				value={volume}
				onValueChange={setVolume}
				formatValue={(v) => `${v}%`}
			/>
			<RangeSlider
				label="Price"
				showValue
				min={0}
				max={1000}
				step={10}
				value={price}
				onValueChange={setPrice}
				formatValue={(v) => `$${v}`}
			/>
			<Slider
				label="Thrust"
				hint="Moves in steps of 0.1."
				showValue
				min={0}
				max={1}
				step={0.1}
				defaultValue={0.7}
			/>
			<Slider label="Disabled" disabled defaultValue={30} />
			{choiceSizeList.map((size) => (
				<Slider
					key={size}
					label={`Size ${size}`}
					size={size}
					defaultValue={50}
				/>
			))}
		</div>
	);
}

const isWeekend = (date: string) =>
	[0, 6].includes(new Date(`${date}T00:00:00Z`).getUTCDay());

function DatePickerDemo() {
	const [day, setDay] = useState("2027-01-15");
	const [range, setRange] = useState<DateRange | null>({
		start: "2027-02-08",
		end: "2027-02-19",
	});
	return (
		<div className="grid items-start gap-x-6 gap-y-8 md:grid-cols-2">
			<DatePicker
				label="Launch date"
				hint={`Value: ${day || "none"}`}
				fullWidth
				clearable
				value={day}
				onValueChange={setDay}
			/>
			<DateRangePicker
				label="Mission window"
				hint={
					range
						? `Value: ${range.start} to ${range.end}`
						: "Value: none"
				}
				fullWidth
				clearable
				value={range}
				onValueChange={setRange}
			/>
			<DatePicker
				label="Workdays in 2027 only"
				fullWidth
				min="2027-01-01"
				max="2027-12-31"
				isDateDisabled={isWeekend}
			/>
			<DatePicker
				label="Po polsku"
				fullWidth
				locale="pl"
				defaultValue="2027-05-03"
			/>
			<div className="flex flex-wrap items-center gap-4 md:col-span-2">
				{choiceSizeList.map((size) => (
					<DatePicker
						key={size}
						aria-label={`Size ${size}`}
						size={size}
						placeholder={`Size ${size}`}
					/>
				))}
			</div>
		</div>
	);
}

const launchLog = Array.from({ length: 24 }, (_, i) => ({
	name: `Flight ${124 - i}`,
	detail: i % 5 === 3 ? "Scrubbed, weather" : "Landed on the drone ship",
}));

function SheetDemo() {
	const [openSheet, setOpenSheet] = useState<string>();
	const [confirm, setConfirm] = useState(false);
	const bind = (key: string) => ({
		open: openSheet === key,
		onOpenChange: (open: boolean) => setOpenSheet(open ? key : undefined),
	});
	const close = () => setOpenSheet(undefined);
	return (
		<div className="flex flex-wrap gap-3">
			<Button onClick={() => setOpenSheet("filters")}>Right</Button>
			<Button onClick={() => setOpenSheet("menu")}>Left</Button>
			<Button onClick={() => setOpenSheet("top")}>Top</Button>
			<Button onClick={() => setOpenSheet("bottom")}>Bottom</Button>
			<Button variant="secondary" onClick={() => setOpenSheet("log")}>
				Long content
			</Button>
			{choiceSizeList.map((size) => (
				<Button
					key={size}
					variant="secondary"
					onClick={() => setOpenSheet(size)}
				>
					Size {size}
				</Button>
			))}

			<Sheet {...bind("top")} side="top">
				<SheetHeader>
					<SheetTitle>Search</SheetTitle>
					<SheetDescription>
						Find an order, a customer or a product.
					</SheetDescription>
				</SheetHeader>
				<SheetClose />
				<SheetBody>
					<Input
						size="lg"
						aria-label="Search"
						placeholder="Type to search"
						leftIcon={searchIcon}
					/>
				</SheetBody>
			</Sheet>

			<Sheet {...bind("bottom")} side="bottom">
				<SheetHeader>
					<SheetTitle>Export orders</SheetTitle>
					<SheetDescription>
						Choose the dates and the city to include in the file.
					</SheetDescription>
				</SheetHeader>
				<SheetClose />
				<SheetBody className="grid content-start gap-6 sm:grid-cols-3">
					<DateRangePicker
						label="Dates"
						fullWidth
						clearable
						placeholder="Any time"
					/>
					<Combobox
						label="City"
						fullWidth
						clearable
						placeholder="Any city"
						options={cityOptions}
					/>
					<RangeSlider
						label="Order total"
						showValue
						min={0}
						max={1000}
						step={50}
						formatValue={(v) => `$${v}`}
					/>
				</SheetBody>
				<SheetFooter>
					<Button variant="secondary" onClick={close}>
						Cancel
					</Button>
					<Button onClick={close}>Export</Button>
				</SheetFooter>
			</Sheet>

			<Sheet {...bind("filters")}>
				<SheetHeader>
					<SheetTitle>Filter launches</SheetTitle>
					<SheetDescription>
						Narrow the list to the missions you need.
					</SheetDescription>
				</SheetHeader>
				<SheetClose />
				<SheetBody className="grid content-start gap-6">
					<Combobox
						label="Launch city"
						fullWidth
						clearable
						placeholder="Any city"
						options={cityOptions}
					/>
					<DateRangePicker
						label="Launch window"
						fullWidth
						clearable
						placeholder="Any time"
					/>
					<RangeSlider
						label="Payload"
						showValue
						min={0}
						max={100}
						step={5}
						formatValue={(v) => `${v} t`}
					/>
					<Switch
						label="Only reusable boosters"
						defaultChecked
						reverse
					/>
				</SheetBody>
				<SheetFooter>
					<Button variant="secondary" onClick={close}>
						Cancel
					</Button>
					<Button onClick={close}>Show results</Button>
				</SheetFooter>
			</Sheet>

			<Sheet {...bind("menu")} side="left" size="sm">
				<SheetHeader>
					<SheetTitle>Mission control</SheetTitle>
					<SheetDescription>Choose a section.</SheetDescription>
				</SheetHeader>
				<SheetClose />
				<SheetBody className="grid content-start gap-1 px-3">
					{[
						"Overview",
						"Launches",
						"Vehicles",
						"Crew",
						"Settings",
					].map((item) => (
						<Button
							key={item}
							variant="ghost"
							className="justify-start"
							onClick={close}
						>
							{item}
						</Button>
					))}
				</SheetBody>
			</Sheet>

			<Sheet {...bind("log")}>
				<SheetHeader>
					<SheetTitle>Flight log</SheetTitle>
					<SheetDescription>
						The header and footer stay in place while the list
						scrolls.
					</SheetDescription>
				</SheetHeader>
				<SheetClose />
				<SheetBody>
					<ul className="divide-y divide-border">
						{launchLog.map((flight) => (
							<li
								key={flight.name}
								className="flex justify-between gap-4 py-3 text-sm"
							>
								<span>{flight.name}</span>
								<span className="text-muted-foreground">
									{flight.detail}
								</span>
							</li>
						))}
					</ul>
				</SheetBody>
				<SheetFooter>
					<Button
						variant="destructive"
						onClick={() => setConfirm(true)}
					>
						Clear log
					</Button>
				</SheetFooter>
				<Dialog open={confirm} onOpenChange={setConfirm} size="sm">
					<DialogHeader>
						<DialogTitle>Clear the flight log?</DialogTitle>
						<DialogDescription>
							Escape closes this dialog first, then the sheet.
						</DialogDescription>
					</DialogHeader>
					<DialogFooter>
						<Button
							variant="secondary"
							onClick={() => setConfirm(false)}
						>
							Cancel
						</Button>
						<Button
							variant="destructive"
							onClick={() => setConfirm(false)}
						>
							Clear
						</Button>
					</DialogFooter>
				</Dialog>
			</Sheet>

			{choiceSizeList.map((size) => (
				<Sheet key={size} {...bind(size)} size={size}>
					<SheetHeader>
						<SheetTitle>Size {size}</SheetTitle>
						<SheetDescription>
							On a phone every size takes the full width.
						</SheetDescription>
					</SheetHeader>
					<SheetClose />
					<SheetBody className="text-sm text-muted-foreground">
						Any content goes here.
					</SheetBody>
				</Sheet>
			))}
		</div>
	);
}

/** Znak One, ten sam co w SsoButton. */
const panelLogo = (
	<svg
		viewBox="0 0 24 24"
		fill="currentColor"
		aria-hidden="true"
		className="size-5.5"
	>
		<path
			fillRule="evenodd"
			d="M12 0H20V7H24V14H20V21H12V24H4V17H0V10H4V3H12ZM12 7H16V14H12V17H8V10H12Z"
		/>
	</svg>
);

/** Znak z napisem, do rozwiniętego sidebara. */
const panelFullLogo = (
	<svg
		viewBox="0 0 66 24"
		fill="currentColor"
		role="img"
		aria-label="One"
		className="h-5.5 w-auto"
	>
		<path
			fillRule="evenodd"
			d="M12 0H20V7H24V14H20V21H12V24H4V17H0V10H4V3H12ZM12 7H16V14H12V17H8V10H12Z"
		/>
		<text x="30" y="18.5" fontSize="18" fontWeight="600">
			One
		</text>
	</svg>
);

const panelAccount: SidebarAccount = {
	name: "Anna Kowalska",
	caption: "anna.kowalska@example.com",
	items: [
		{
			label: "Profile",
			icon: <Icon name="user" />,
			onSelect: () => {},
		},
		{
			label: "Billing",
			icon: <Icon name="file" />,
			onSelect: () => {},
		},
		{
			label: "Sign out",
			icon: <Icon name="log-out" />,
			variant: "destructive",
			onSelect: () => {},
		},
	],
};

const panelSections: SidebarSection[] = [
	{
		items: [
			{
				label: "Dashboard",
				href: "#dashboard",
				icon: <Icon name="dashboard" />,
			},
			{
				label: "Orders",
				href: "#orders",
				count: 12,
				icon: <Icon name="cart" />,
			},
			{
				label: "Customers",
				href: "#customers",
				icon: <Icon name="users" />,
			},
		],
	},
	{
		label: "Management",
		items: [
			{
				label: "Products",
				icon: <Icon name="cluster" />,
				items: [
					{
						label: "All products",
						href: "#products",
						icon: <Icon name="menu" />,
					},
					{
						label: "Categories",
						href: "#categories",
						icon: <Icon name="integrations" />,
					},
					{
						label: "Inventory",
						href: "#inventory",
						icon: <Icon name="folder" />,
						badge: "Low",
					},
				],
			},
			{
				label: "Reports",
				href: "#reports",
				badge: "New",
				icon: <Icon name="activity" />,
			},
		],
	},
];

const panelFooterItems: SidebarItem[] = [
	{
		label: "Settings",
		href: "#settings",
		icon: <Icon name="settings" />,
	},
];

const footerProps = {
	company: "cornUI Inc.",
	description:
		"We build simple tools for running an online business, from the first order to the yearly report.",
	links: [
		{ label: "Privacy Policy", href: "#privacy" },
		{ label: "Terms of Service", href: "#terms" },
	],
};

const orders = [
	{ id: "1042", customer: "Anna Kowalska", total: 248 },
	{ id: "1041", customer: "Jan Nowak", total: 96 },
	{ id: "1040", customer: "Maria Silva", total: 512 },
	{ id: "1039", customer: "Tom Becker", total: 74 },
];

/** Zaznacza bieżącą stronę w menu. */
const withActive = (items: SidebarItem[], current: string) =>
	items.map((item) => ({
		...item,
		active: item.href === current,
		items: item.items?.map((sub) => ({
			...sub,
			active: sub.href === current,
		})),
	}));

/** W przykładach linki zmieniają tylko bieżącą stronę, a nie adres. */
const demoLinks =
	(onNavigate?: (href: string) => void) =>
	(event: MouseEvent<HTMLElement>) => {
		const href = (event.target as HTMLElement)
			.closest("a")
			?.getAttribute("href");
		if (!href) return;
		event.preventDefault();
		onNavigate?.(href);
	};

function PanelActions() {
	return (
		<>
			<NotificationsPopover />
			<DropdownMenu
				align="end"
				trigger={
					<button
						type="button"
						aria-label="Account"
						className="flex cursor-pointer rounded-full p-1 focus-visible:outline-2 focus-visible:outline-primary"
					>
						<Avatar name="Anna Kowalska" size="xs" />
					</button>
				}
				items={[
					{ label: "Profile", onSelect: () => {} },
					{ label: "Billing", onSelect: () => {} },
					{
						label: "Sign out",
						variant: "destructive",
						onSelect: () => {},
					},
				]}
			/>
		</>
	);
}

function PanelExample({
	title,
	navbar = false,
	className,
}: {
	title: string;
	navbar?: boolean;
	className?: string;
}) {
	const [current, setCurrent] = useState("#dashboard");
	const pages = [
		...panelSections.flatMap((section) => section.items),
		...panelFooterItems,
	].flatMap(
		(item): { label: string; href?: string }[] => item.items ?? [item],
	);
	const page =
		pages.find((item) => item.href === current)?.label ?? "Dashboard";
	return (
		<div className={className}>
			<p className="mb-3 text-sm text-muted-foreground">{title}</p>
			<div
				onClick={demoLinks(
					(href) =>
						pages.some((item) => item.href === href) &&
						setCurrent(href),
				)}
			>
				<AppShell
					className="h-180 rounded-panel border border-border"
					sidebar={
						<Sidebar
							brand="One"
							logo={panelLogo}
							fullLogo={navbar ? panelFullLogo : undefined}
							sections={panelSections.map((section) => ({
								...section,
								items: withActive(section.items, current),
							}))}
							footerItems={withActive(panelFooterItems, current)}
							account={panelAccount}
						/>
					}
					navbar={
						navbar && (
							<Navbar
								breadcrumbs={[
									{ label: "Admin", href: "#dashboard" },
									{ label: page },
								]}
								search={
									<Input
										size="sm"
										aria-label="Search"
										placeholder="Search"
										leftIcon={searchIcon}
									/>
								}
								actions={<NotificationsPopover />}
							/>
						)
					}
					footer={<Footer {...footerProps} />}
				>
					<div className="text-2xl font-medium tracking-tight">
						{page}
					</div>
					<DashboardSummary />
					<Table
						className="mt-3"
						size="sm"
						aria-label="Latest orders"
						data={orders}
						getRowId={(order) => order.id}
						columns={[
							{
								key: "id",
								header: "Order",
								cell: (order) => `#${order.id}`,
							},
							{ key: "customer", header: "Customer" },
							{
								key: "total",
								header: "Total",
								align: "right",
								cell: (order) => `$${order.total}`,
							},
						]}
					/>
				</AppShell>
			</div>
		</div>
	);
}

function AppShellDemo() {
	return (
		<div className="grid grid-cols-1 gap-10">
			<PanelExample title="Sidebar only" />
			<PanelExample title="With the top bar" navbar />
			<PanelExample title="Phone" className="w-full max-w-sm" />
		</div>
	);
}

/** Menu każdej części panelu. Pierwsza pozycja otwiera się po wybraniu części. */
const railAreas: Record<
	string,
	{ icon: IconName; description: string; sections: SidebarSection[] }
> = {
	Devices: {
		icon: "devices",
		description: "Cameras, drones and other hardware",
		sections: [
			{
				items: [
					{
						label: "Overview",
						href: "#overview",
						icon: <Icon name="dashboard" />,
					},
					{
						label: "Recordings",
						href: "#recordings",
						icon: <Icon name="recordings" />,
					},
				],
			},
			{
				label: "Devices",
				items: [
					{
						label: "Sky Camera",
						href: "#camera",
						icon: <Icon name="camera" />,
						badge: "Live",
					},
					{
						label: "XR-1 Defense",
						href: "#drone",
						icon: <Icon name="drone" />,
					},
				],
			},
		],
	},
	Assistant: {
		icon: "sparkle",
		description: "Ask questions about your servers and logs",
		sections: [
			{
				items: [
					{ label: "Chats", href: "#chats", icon: <Icon name="chat" /> },
					{ label: "Files", href: "#files", icon: <Icon name="folder" /> },
				],
			},
		],
	},
	Cloud: {
		icon: "cloud",
		description: "Servers, storage and networks",
		sections: [
			{
				items: [
					{
						label: "Servers",
						icon: <Icon name="server" />,
						items: [
							{ label: "All servers", href: "#servers" },
							{ label: "Snapshots", href: "#snapshots" },
							{ label: "Placement groups", href: "#groups" },
						],
					},
					{
						label: "Volumes",
						icon: <Icon name="drive" />,
						items: [
							{ label: "All volumes", href: "#volumes" },
							{ label: "Backups", href: "#backups" },
						],
					},
					{
						label: "Networks",
						icon: <Icon name="network" />,
						items: [
							{ label: "Private networks", href: "#networks" },
							{ label: "Floating IPs", href: "#ips" },
						],
					},
					{
						label: "Databases",
						href: "#databases",
						icon: <Icon name="database" />,
					},
					{
						label: "Load balancers",
						href: "#balancers",
						icon: <Icon name="load-balancer" />,
					},
					{
						label: "Clusters",
						href: "#clusters",
						icon: <Icon name="cluster" />,
					},
					{ label: "Map", href: "#map", icon: <Icon name="map" /> },
					{
						label: "Security",
						href: "#security",
						icon: <Icon name="shield" />,
					},
					{
						label: "Integrations",
						href: "#integrations",
						icon: <Icon name="integrations" />,
					},
					{
						label: "Documentation",
						href: "https://cornui.dev",
						external: true,
						icon: <Icon name="file" />,
					},
				],
			},
		],
	},
	Monitoring: {
		icon: "activity",
		description: "Uptime and response times",
		sections: [
			{
				items: [
					{
						label: "Uptime",
						href: "#uptime",
						icon: <Icon name="check-circle" />,
					},
					{
						label: "Response times",
						href: "#times",
						icon: <Icon name="clock" />,
					},
				],
			},
		],
	},
	Logs: {
		icon: "logs",
		description: "Everything your apps write, in one place",
		sections: [
			{
				items: [
					{ label: "Live", href: "#live", icon: <Icon name="play" /> },
					{ label: "Search", href: "#search", icon: <Icon name="search" /> },
				],
			},
		],
	},
	Incidents: {
		icon: "alert",
		description: "Open problems and who is on call",
		sections: [
			{
				items: [
					{
						label: "Open",
						href: "#open",
						icon: <Icon name="warning" />,
						badge: 2,
					},
					{
						label: "On call",
						href: "#on-call",
						icon: <Icon name="users" />,
					},
				],
			},
		],
	},
};

const firstPage = (area: string) => {
	const [item] = railAreas[area].sections[0].items;
	return item.items?.[0].href ?? item.href ?? "";
};

function RailSidebarExample({ className }: { className?: string }) {
	const [area, setArea] = useState("Cloud");
	const [current, setCurrent] = useState("#servers");
	const { sections } = railAreas[area];
	const page = sections
		.flatMap((section) => section.items)
		.flatMap((item) =>
			(item.items ?? [item]).map(({ label, href }) => ({ label, href })),
		)
		.find((item) => item.href === current);
	return (
		<div
			className={className}
			onClick={demoLinks((href) => href.startsWith("#") && setCurrent(href))}
		>
			<AppShell
				className="h-180 rounded-panel border border-border"
				sidebar={
					<RailSidebar
						logo={panelLogo}
						title={area}
						rail={Object.entries(railAreas).map(([label, { icon, description }]) => ({
							label,
							description,
							icon: <Icon name={icon} />,
							active: label === area,
							onSelect: () => {
								setArea(label);
								setCurrent(firstPage(label));
							},
						}))}
						railFooter={[
							{
								label: "Notifications",
								icon: <Icon name="bell" />,
								dot: true,
							},
							{ label: "Messages", icon: <Icon name="chat" /> },
							{ label: "Calendar", icon: <Icon name="calendar" /> },
							{ label: "Shortcuts", icon: <Icon name="command" /> },
							{ label: "Settings", icon: <Icon name="settings" /> },
						]}
						account={panelAccount}
						sections={sections.map((section) => ({
							...section,
							items: withActive(section.items, current),
						}))}
					/>
				}
			>
				<div className="text-2xl font-medium tracking-tight">
					{page?.label}
				</div>
			</AppShell>
		</div>
	);
}

function RailSidebarDemo() {
	return (
		<div className="grid grid-cols-1 gap-10">
			<RailSidebarExample />
			<RailSidebarExample className="w-full max-w-sm" />
		</div>
	);
}

function SidebarDemo() {
	const [current, setCurrent] = useState("#categories");
	return (
		<div className="flex flex-wrap gap-6" onClick={demoLinks(setCurrent)}>
			{[false, true].map((collapsed) => (
				<div
					key={String(collapsed)}
					className="h-140 overflow-hidden rounded-panel border border-border"
				>
					<Sidebar
						aria-label={
							collapsed ? "Collapsed example" : "Expanded example"
						}
						className="border-r-0"
						brand="One"
						logo={panelLogo}
						collapsed={collapsed}
						sections={panelSections.map((section) => ({
							...section,
							items: withActive(section.items, current),
						}))}
						footerItems={withActive(panelFooterItems, current)}
						account={panelAccount}
					/>
				</div>
			))}
		</div>
	);
}

function NavbarDemo() {
	return (
		<div
			className="overflow-clip rounded-panel border border-border"
			onClick={demoLinks()}
		>
			<Navbar
				className="-mb-px"
				breadcrumbs={[
					{ label: "Admin", href: "#admin" },
					{ label: "Products", href: "#products" },
					{ label: "Categories" },
				]}
				search={
					<Input
						size="sm"
						aria-label="Search"
						placeholder="Search"
						leftIcon={searchIcon}
					/>
				}
				actions={<PanelActions />}
			/>
		</div>
	);
}

function FooterDemo() {
	return (
		<div className="grid grid-cols-1 gap-6" onClick={demoLinks()}>
			<Footer {...footerProps} className="rounded-panel border" />
			<Footer
				{...footerProps}
				description={undefined}
				className="rounded-panel border"
			/>
		</div>
	);
}

function ButtonDemo() {
	return (
		<>
			<ButtonMatrix />
			<ButtonIconMatrix />
			<div className="mt-10 max-w-sm">
				<DocsHeading level={3} className="mb-2">fullWidth</DocsHeading>
				<Button fullWidth>Full width</Button>
			</div>
		</>
	);
}

function IconDemo() {
	return (
		<div className="grid grid-cols-3 gap-6 sm:grid-cols-5">
			{iconNames.map((name) => (
				<div
					key={name}
					className="flex flex-col items-center gap-3 text-center text-xs text-muted-foreground"
				>
					<span className="flex gap-4 text-foreground">
						<Icon name={name} className="size-6" />
						<Icon name={name} variant="fill" className="size-6" />
					</span>
					{name}
				</div>
			))}
		</div>
	);
}

function BadgeDemo() {
	return (
		<>
			<BadgeMatrix />
			<BadgeSizeMatrix />
			<BadgeInteractive />
		</>
	);
}

export const components: ComponentEntry[] = [
	{
		id: "button",
		name: "Button",
		description:
			"Runs an action, such as saving or deleting. It can show an icon, a spinner while it works, and a keyboard shortcut.",
		render: () => <ButtonDemo />,
	},
	{
		id: "icon",
		name: "Icon",
		description:
			"Every icon by its name, as an outline and filled. All drawn for cornUI.",
		render: () => <IconDemo />,
	},
	{
		id: "badge",
		name: "Badge",
		description:
			"A small label for a state or a category. It can have a status icon, and work as a button or a link.",
		render: () => <BadgeDemo />,
	},
	{
		id: "alert",
		name: "Alert",
		description:
			"A message on the page, with a status icon and a button on the side.",
		render: () => <AlertDemo />,
	},
	{
		id: "tooltip",
		name: "Tooltip",
		description:
			"Hint shown on hover or keyboard focus. Positions: top, bottom, left, right. Escape closes it.",
		render: () => <TooltipDemo />,
	},
	{
		id: "hint",
		name: "Hint",
		description:
			"Question mark next to a name, with an explanation on hover or keyboard focus. Sizes: sm, md, lg. Stat and Table columns take the same text as hint.",
		render: () => <HintDemo />,
	},
	{
		id: "skeleton",
		name: "Skeleton",
		description:
			"Gray placeholder while content loads. Shapes: text, circle, rect. A container with content has aria-busy and hidden “Loading…” text.",
		render: () => <SkeletonDemo />,
	},
	{
		id: "skeletons",
		name: "Loading",
		description:
			"Turns any element into its own skeleton, in the same shape and size. Elements with data have a loading prop, so they need no sample data.",
		render: () => <SkeletonGallery />,
	},
	{
		id: "loading-screen",
		name: "LoadingScreen",
		description:
			"Covers the whole page while your app starts. Eight variants, with or without progress. Full screen previews close after 4 seconds or on any key.",
		render: () => <LoadingScreenDemo />,
	},
	{
		id: "progress",
		name: "Progress",
		description:
			"Progress bar with the progressbar role. Variant: primary. Without a value it runs in indeterminate mode.",
		render: () => <ProgressDemo />,
	},
	{
		id: "separator",
		name: "Separator",
		description:
			"Line separating content. Horizontal and vertical, optionally with text in the middle. Decorative by default.",
		render: () => <SeparatorDemo />,
	},
	{
		id: "dropdown",
		name: "DropdownMenu",
		description:
			"Dropdown menu. Arrows, Home and End move between items, Escape closes and returns focus, a click outside closes it. Items can be disabled or destructive.",
		render: () => <DropdownDemo />,
	},
	{
		id: "avatar",
		name: "Avatar",
		description:
			"Person avatar: photo or initials. A group overlaps avatars and shows a “+N” counter. Sizes: xs, sm, md, lg, xl.",
		render: () => <AvatarDemo />,
	},
	{
		id: "card",
		name: "Card",
		description:
			"Content container on a soft background, without a border. Parts: CardSketch, CardHeader, CardTitle, CardDescription, CardContent, CardFooter.",
		render: () => <CardDemo />,
	},
	{
		id: "dialog",
		name: "Dialog",
		description:
			"Modal window in a portal. Locks scrolling, loops Tab, Escape closes it and returns focus to the button that opened it. Sizes: sm, md, lg.",
		render: () => <DialogDemo />,
	},
	{
		id: "confirm-dialog",
		name: "ConfirmDialog",
		description:
			"Question before an important action. It waits for the action to finish and shows an error if it fails.",
		render: () => <ConfirmDialogDemo />,
	},
	{
		id: "select",
		name: "Select",
		description:
			"Listbox with a button trigger. Options can have icons (e.g. flags) and descriptions. Long lists scroll. Arrows move, Home/End jump, a letter jumps to the next option starting with it, Enter or Space picks, Escape closes and returns focus.",
		render: () => <SelectDemo />,
	},
	{
		id: "input",
		name: "Input",
		description:
			"Text field with sizes (sm, md, lg), label, hint, error, left icon and a right slot.",
		render: () => <InputDemo />,
	},
	{
		id: "password-input",
		name: "PasswordInput",
		description:
			"Password field with an eye button. For a new password it can show how strong it is.",
		render: () => <PasswordInputDemo />,
	},
	{
		id: "code-input",
		name: "CodeInput",
		description:
			"Boxes for a code from an app or a text message, or a longer recovery code with letters. You can paste the whole code.",
		render: () => <CodeInputDemo />,
	},
	{
		id: "number-input",
		name: "NumberInput",
		description:
			"A number with minus and plus. Hold a button to go faster, or use the up and down arrows. Page Up and Page Down move ten steps.",
		render: () => <NumberInputDemo />,
	},
	{
		id: "color-picker",
		name: "ColorPicker",
		description:
			"Any color, from a small window, a typed HEX code or anywhere on the screen. Can also show opacity and your saved colors.",
		render: () => <ColorPickerDemo />,
	},
	{
		id: "color-swatches",
		name: "ColorSwatches",
		description:
			"One color from a few ready ones: circles next to each other or a whole palette. Arrow keys move the choice.",
		render: () => <ColorSwatchesDemo />,
	},
	{
		id: "color-palette",
		name: "ColorPalette",
		description:
			"Shows brand colors with codes that copy on click. As cards with contrast, as columns with proportions, or as a row of shades. CMYK is approximate.",
		render: () => <ColorPaletteDemo />,
	},
	{
		id: "tag-input",
		name: "TagInput",
		description:
			"Several values in one field. Enter or a comma adds one, Backspace removes the last. A pasted list is split for you.",
		render: () => <TagInputDemo />,
	},
	{
		id: "code-block",
		name: "CodeBlock",
		description:
			"Code with a copy button. Add a title, several files, line numbers or marked lines.",
		render: () => <CodeBlockDemo />,
	},
	{
		id: "textarea",
		name: "Textarea",
		description:
			"Field for longer text. Label, hint and error work like in Input. It can grow with the text.",
		render: () => <TextareaDemo />,
	},
	{
		id: "checkbox",
		name: "Checkbox",
		description:
			"One or many choices. Has a partial state, a description and an error.",
		render: () => <CheckboxDemo />,
	},
	{
		id: "radio",
		name: "RadioGroup",
		description:
			"One choice from a few visible options, as a plain list or as cards.",
		render: () => <RadioDemo />,
	},
	{
		id: "switch",
		name: "Switch",
		description: "Turns a setting on or off right away.",
		render: () => <SwitchDemo />,
	},
	{
		id: "tabs",
		name: "Tabs",
		description:
			"Switches between views in one place. Left and right arrows change the tab, Home and End go to the edges. On a narrow screen the tabs scroll sideways.",
		render: () => <TabsDemo />,
	},
	{
		id: "pagination",
		name: "Pagination",
		description:
			"Moves between pages. Long ranges are shortened with “…”, and the buttons stay in place. On a narrow screen it shows “3 / 12”.",
		render: () => <PaginationDemo />,
	},
	{
		id: "table",
		name: "Table",
		description:
			"Data table with sorting, row selection, pages, loading and an empty state. On a small screen each row opens to show the rest.",
		render: () => <TableDemo />,
	},
	{
		id: "server-table",
		name: "Table, server data",
		description:
			"The server sorts, filters and sends one page at a time. Select rows on any page to delete them together.",
		render: () => <ServerTableDemo />,
	},
	{
		id: "toast",
		name: "Toast",
		description:
			"Short message at the top of the screen, called from anywhere with toast(). Up to three stack, and hovering pauses the timer.",
		render: () => <ToastDemo />,
	},
	{
		id: "combobox",
		name: "Combobox",
		description:
			"Select with search. Type to filter, arrows and Enter to choose. Accents and letter case do not matter.",
		render: () => <ComboboxDemo />,
	},
	{
		id: "kbd",
		name: "Kbd",
		description:
			"Shows a keyboard shortcut. Input and Button take the same shortcut in keybind and react to it.",
		render: () => <KbdDemo />,
	},
	{
		id: "command-menu",
		name: "CommandMenu",
		description:
			"One window to jump to any page or run an action. Type to search, arrows and Enter to choose.",
		render: () => <CommandMenuDemo />,
	},
	{
		id: "slider",
		name: "Slider",
		description:
			"Picks a number by dragging, clicking the track or using arrow keys. RangeSlider has two handles.",
		render: () => <SliderDemo />,
	},
	{
		id: "date-picker",
		name: "DatePicker",
		description:
			"Picks a day or a range of days. Click the month name to jump to another month or year.",
		render: () => <DatePickerDemo />,
	},
	{
		id: "sheet",
		name: "Sheet",
		description:
			"Panel attached to an edge of the screen: right, left, top or bottom. On a phone the side panels come from the bottom, and a swipe closes them.",
		render: () => <SheetDemo />,
	},
	{
		id: "app-shell",
		name: "AppShell",
		description:
			"Admin panel layout that joins the Sidebar, Navbar and Footer. The Navbar is optional. Below 768 px the sidebar moves into a menu.",
		render: () => <AppShellDemo />,
	},
	{
		id: "sidebar",
		name: "Sidebar",
		description:
			"Side menu with sections, counters, nested pages and the account at the bottom. It collapses to icons with tooltips.",
		render: () => <SidebarDemo />,
	},
	{
		id: "rail-sidebar",
		name: "RailSidebar",
		description:
			"Side menu in two columns, for bigger panels: a narrow strip with the main areas and the menu of the open one next to it. The menu collapses to icons with tooltips.",
		render: () => <RailSidebarDemo />,
	},
	{
		id: "navbar",
		name: "Navbar",
		description:
			"Top bar of an admin panel: breadcrumbs, search, notifications and the account menu.",
		render: () => <NavbarDemo />,
	},
	{
		id: "footer",
		name: "Footer",
		description:
			"A short note about the company with links to the privacy policy and terms. Without the note it is a single row.",
		render: () => <FooterDemo />,
	},
	{
		id: "popover",
		name: "Popover",
		description:
			"Small window next to a button with any content: filters, a short form or notifications.",
		render: () => <PopoverDemo />,
	},
	{
		id: "accordion",
		name: "Accordion",
		description:
			"Sections that open and close, for settings or questions. One or several can stay open.",
		render: () => <AccordionDemo />,
	},
	{
		id: "stepper",
		name: "Stepper",
		description:
			"Progress through a process with a few steps. In a narrow space it shows only the name of the current step.",
		render: () => <StepperDemo />,
	},
	{
		id: "timeline",
		name: "Timeline",
		description:
			"History of events, such as changes to an order or the activity of a user.",
		render: () => <TimelineDemo />,
	},
	{
		id: "animated-number",
		name: "AnimatedNumber",
		description:
			"Number that counts up to its new value. Screen readers get the final value at once.",
		render: () => <AnimatedNumberDemo />,
	},
	{
		id: "trend",
		name: "Trend",
		description:
			"Change in percent with an arrow. Green is for the better, red for the worse.",
		render: () => <TrendDemo />,
	},
	{
		id: "state-dot",
		name: "StateDot",
		description:
			"Colored dot with the name of a state. It can pulse while something is happening.",
		render: () => <StateDotDemo />,
	},
	{
		id: "reveal",
		name: "Reveal",
		description:
			"Container whose children slide in one after another. Nothing moves with reduced motion.",
		render: () => <RevealDemo />,
	},
	{
		id: "result-icon",
		name: "ResultIcon",
		description:
			"Large version of any icon, for example for the end of a payment or a form. It draws itself, and you choose the color.",
		render: () => <ResultIconDemo />,
	},
	{
		id: "sketch-frame",
		name: "SketchFrame",
		description:
			"Technical drawing lines around centered content, such as a checkout or a sign-in form.",
		render: () => <SketchFrameDemo />,
	},
	{
		id: "stat",
		name: "Stat",
		description:
			"Card with one number and how it changed. Green is for the better, red for the worse. A plain number counts up.",
		render: () => <StatDemo />,
	},
	{
		id: "chart",
		name: "Chart",
		description:
			"Line, area, bar or pill chart. Point at it or use the arrow keys to read exact values.",
		render: () => <ChartDemo />,
	},
	{
		id: "uptime-bar",
		name: "UptimeBar",
		description:
			"The last 90 days of a service, one bar per day. Point at a day, tap it or use the arrow keys to see what happened. A narrow screen shows fewer days.",
		render: () => <UptimeBarDemo />,
	},
	{
		id: "status-label",
		name: "StatusLabel",
		description:
			"The state of one service: an icon and a word. Fits in a table, next to a name or in a footer.",
		render: () => <StatusLabelDemo />,
	},
	{
		id: "status-summary",
		name: "StatusSummary",
		description:
			"One heading for all services. It shows the worst of their states.",
		render: () => <StatusSummaryDemo />,
	},
	{
		id: "file-upload",
		name: "FileUpload",
		description:
			"Drop files or click to browse. It checks the type, size and number of files.",
		render: () => <FileUploadDemo />,
	},
	{
		id: "offline-notice",
		name: "OfflineNotice",
		description:
			"Appears by itself when the connection is lost and hides when it is back. Add it once, next to your app.",
		render: () => <OfflineNoticeDemo />,
	},
	{
		id: "sketch",
		name: "Sketch",
		description:
			"Drawings that look like a blueprint, all in one style. Use them where an icon is too small: empty places, errors and headers. Click one to copy its code.",
		render: () => <SketchDemo />,
	},
	{
		id: "empty-state",
		name: "EmptyState",
		description:
			"What people see when there is nothing to show yet, with a hint what to do next.",
		render: () => <EmptyStateDemo />,
	},
	{
		id: "sso-button",
		name: "SsoButton",
		description:
			"Sign in with One, Google, Microsoft, Apple, GitHub or a passkey. Your app starts the sign-in.",
		render: () => <SsoButtonDemo />,
	},
	{
		id: "form",
		name: "Form example",
		description: "All fields together. Submit it empty to see the errors.",
		render: () => <FormDemo />,
	},
	...docsComponents,
	...newsComponents,
	...sectionComponents,
	...shopComponents,
];
