import { useState, type ReactNode } from "react";
import {
	Accordion,
	Alert,
	ApiEndpoint,
	ArticleLayout,
	Avatar,
	AvatarGroup,
	Badge,
	Button,
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
	CartList,
	Chart,
	Checkbox,
	CodeBlock,
	CodeInput,
	ColorPalette,
	ColorSwatches,
	Combobox,
	CompareTable,
	DatePicker,
	DeliveryPicker,
	EmptyState,
	FeatureGrid,
	FeatureSplit,
	FileUpload,
	Footer,
	Hero,
	Icon,
	Input,
	Loading,
	LogoRow,
	Navbar,
	NotifyMe,
	NumberInput,
	NumberRow,
	OrderSummary,
	OrderTracker,
	PageHeader,
	Pagination,
	PasswordInput,
	PostList,
	Price,
	ProductCard,
	ProductGallery,
	ProductGrid,
	Progress,
	RadioGroup,
	Rating,
	Reviews,
	SectionHeader,
	Select,
	Sidebar,
	SiteFooter,
	Slider,
	SpecTable,
	SsoButton,
	Stat,
	StatusLabel,
	StatusSummary,
	Stepper,
	StockStatus,
	Switch,
	Table,
	TableOfContents,
	Tabs,
	TagInput,
	Testimonials,
	Textarea,
	Timeline,
	UptimeBar,
	VariantPicker,
} from "../index";
import {
	cameraColors,
	cameraImages,
	cameraSpecs,
	products,
} from "./blocks/shopData";

const none = () => {};
const days = Array.from({ length: 90 }, (_, index) => ({
	date: new Date(Date.UTC(2026, 9, index + 1)).toISOString().slice(0, 10),
	state: index === 60 ? ("degraded" as const) : ("operational" as const),
}));
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map(
	(month, index) => ({
		month,
		sent: [20, 34, 28, 46, 40, 58][index],
		received: [12, 18, 24, 22, 30, 36][index],
	}),
);
const series = [
	{ key: "sent", label: "Sent" },
	{ key: "received", label: "Received" },
];
const cart = products.slice(0, 2).map(({ id, name, price }) => ({
	id,
	name,
	price,
	quantity: 1,
	variant: "Graphite",
}));
const options = [
	{ value: "a", label: "Warsaw" },
	{ value: "b", label: "Frankfurt" },
];
const rows = [
	{ id: "1", name: "web-server", status: "Running" },
	{ id: "2", name: "shop-database", status: "Running" },
	{ id: "3", name: "test-machine", status: "Stopped" },
];
const posts = [
	"A new console",
	"Snapshots every day",
	"Better charts",
	"Keys in one place",
].map((title, index) => ({
	title,
	href: `#skeletons-${index}`,
	date: `2026-12-0${index + 1}`,
	category: "Product",
	description: "What changed and how to use it in your own projects.",
}));
const [first] = products;
const product = {
	name: first.name,
	href: "#skeletons",
	image: first.image,
	description: first.description,
	price: first.price,
};

type Row = [name: string, render: (loading: boolean) => ReactNode];

/** Element bez własnego `loading`: szkielet robi z niego `<Loading>`. */
const any =
	(content: ReactNode): Row[1] =>
	(loading) => <Loading loading={loading}>{content}</Loading>;

const groups: { name: string; rows: Row[] }[] = [
	{
		name: "Data",
		rows: [
			[
				"Chart, area",
				(loading) => (
					<Chart
						type="area"
						height={190}
						aria-label="Network"
						x="month"
						data={loading ? [] : months}
						series={series}
						loading={loading}
					/>
				),
			],
			[
				"Chart, bar",
				(loading) => (
					<Chart
						type="bar"
						height={190}
						aria-label="Sent"
						x="month"
						data={loading ? [] : months}
						series={series.slice(0, 1)}
						loading={loading}
					/>
				),
			],
			[
				"Stat",
				(loading) => (
					<Stat
						label="Revenue"
						value="$48,250"
						change={12}
						changeLabel="vs last month"
						loading={loading}
					/>
				),
			],
			[
				"Table",
				(loading) => (
					<Table
						aria-label="Servers"
						columns={[
							{ key: "name", header: "Name" },
							{ key: "status", header: "Status" },
						]}
						data={loading ? [] : rows}
						getRowId={(row) => row.id}
						pageSize={3}
						loading={loading}
					/>
				),
			],
			[
				"Timeline",
				(loading) => (
					<Timeline
						loading={loading}
						items={
							loading
								? []
								: [
										"Deployed",
										"Snapshot made",
										"Restarted",
									].map((title) => ({
										id: title,
										title,
										time: "2 hours ago",
										description: "By Maciej from Warsaw.",
									}))
						}
					/>
				),
			],
			[
				"UptimeBar",
				(loading) => (
					<UptimeBar
						aria-label="API"
						days={loading ? [] : days}
						loading={loading}
					/>
				),
			],
			[
				"StatusSummary",
				(loading) => (
					<StatusSummary
						states={loading ? [] : ["operational"]}
						loading={loading}
					/>
				),
			],
			[
				"SpecTable",
				(loading) => (
					<SpecTable
						groups={loading ? [] : cameraSpecs.slice(0, 1)}
						loading={loading}
					/>
				),
			],
			[
				"CodeBlock",
				(loading) => (
					<CodeBlock
						title="deploy.sh"
						code={
							loading
								? ""
								: "npm ci\nnpm run build\n./deploy/deploy.sh"
						}
						loading={loading}
					/>
				),
			],
			[
				"ColorPalette",
				(loading) => (
					<ColorPalette
						colors={
							loading
								? []
								: [
										{ value: "#131211", name: "Ink" },
										{ value: "#fafafa", name: "Paper" },
									]
						}
						loading={loading}
					/>
				),
			],
			[
				"NumberRow",
				(loading) => (
					<NumberRow
						items={
							loading
								? []
								: [
										{ value: "99.99%", label: "Uptime" },
										{ value: "12", label: "Regions" },
									]
						}
						loading={loading}
					/>
				),
			],
			["Progress", any(<Progress value={60} aria-label="Upload" />)],
			["StatusLabel", any(<StatusLabel state="operational" />)],
		],
	},
	{
		name: "Small pieces",
		rows: [
			[
				"Button",
				any(
					<div className="flex gap-3">
						<Button>Save</Button>
						<Button variant="secondary">Cancel</Button>
					</div>,
				),
			],
			["SsoButton", any(<SsoButton provider="google" />)],
			["Badge", any(<Badge>Active</Badge>)],
			[
				"Avatar",
				any(
					<div className="flex items-center gap-6">
						<Avatar name="Maciej Kowalski" />
						<AvatarGroup>
							<Avatar name="Anna Nowak" />
							<Avatar name="Jan Lis" />
							<Avatar name="Ewa Kot" />
						</AvatarGroup>
					</div>,
				),
			],
			[
				"Card",
				any(
					<Card>
						<CardHeader>
							<CardTitle>Backups</CardTitle>
							<CardDescription>
								A copy of your server every day.
							</CardDescription>
						</CardHeader>
						<CardContent>
							The last seven copies stay on the server.
						</CardContent>
						<CardFooter>
							<Button size="sm">Turn on</Button>
						</CardFooter>
					</Card>,
				),
			],
			["Alert", any(<Alert>Your server restarts at 22:00.</Alert>)],
			[
				"EmptyState",
				any(
					<EmptyState
						title="No servers yet"
						description="Create your first one."
						icon={<Icon name="server" />}
						actions={<Button size="sm">Create</Button>}
					/>,
				),
			],
			[
				"Pagination",
				any(<Pagination page={2} pageCount={6} onPageChange={none} />),
			],
			[
				"Tabs",
				any(
					<Tabs
						aria-label="Server"
						items={[
							{
								value: "a",
								label: "Overview",
								content: "Processor and memory.",
							},
							{ value: "b", label: "Console" },
							{ value: "c", label: "Access" },
						]}
					/>,
				),
			],
			[
				"Stepper",
				any(
					<Stepper
						current={1}
						steps={[
							{ label: "Address" },
							{ label: "Payment" },
							{ label: "Review" },
						]}
					/>,
				),
			],
			[
				"Accordion",
				(loading) => (
					<Accordion
						loading={loading}
						items={
							loading
								? []
								: ["Shipping", "Returns", "Warranty"].map(
										(title) => ({
											value: title,
											title,
											content: "Details.",
										}),
									)
						}
					/>
				),
			],
			[
				"TableOfContents",
				any(
					<TableOfContents
						items={[
							{ id: "a", label: "Install" },
							{ id: "b", label: "First request" },
							{ id: "c", label: "Errors" },
						]}
					/>,
				),
			],
		],
	},
	{
		name: "Forms",
		rows: [
			["Input", any(<Input label="Name" hint="Shown to your team." />)],
			["PasswordInput", any(<PasswordInput label="Password" />)],
			["Textarea", any(<Textarea label="Message" />)],
			[
				"NumberInput",
				any(<NumberInput label="Seats" defaultValue={3} />),
			],
			["CodeInput", any(<CodeInput label="Code" />)],
			[
				"TagInput",
				any(<TagInput label="Tags" defaultValue={["web", "api"]} />),
			],
			["Select", any(<Select label="City" options={options} />)],
			["Combobox", any(<Combobox label="City" options={options} />)],
			["DatePicker", any(<DatePicker label="Day" />)],
			["Slider", any(<Slider label="Volume" defaultValue={40} />)],
			[
				"Checkbox, Switch",
				any(
					<div className="grid gap-4">
						<Checkbox
							label="Send me news"
							description="Once a month."
						/>
						<Switch label="Daily snapshots" />
					</div>,
				),
			],
			[
				"RadioGroup",
				any(
					<RadioGroup
						label="Plan"
						options={[
							{
								value: "a",
								label: "Free",
								description: "For trying it out.",
							},
							{
								value: "b",
								label: "Team",
								description: "For work.",
							},
						]}
					/>,
				),
			],
			[
				"ColorSwatches",
				any(
					<ColorSwatches
						label="Color"
						colors={["#131211", "#57534e", "#a8a29e", "#fafafa"]}
					/>,
				),
			],
			["FileUpload", any(<FileUpload label="Files" />)],
			["NotifyMe", any(<NotifyMe onSubmit={none} />)],
		],
	},
	{
		name: "Shops",
		rows: [
			[
				"ProductCard",
				(loading) => (
					<div className="max-w-60">
						<ProductCard
							{...product}
							{...(loading && {
								name: "",
								image: null,
								description: "",
							})}
							loading={loading}
						/>
					</div>
				),
			],
			[
				"ProductGrid",
				(loading) => (
					<ProductGrid
						products={loading ? [] : products.slice(0, 3)}
						loading={loading}
					/>
				),
			],
			[
				"ProductGallery",
				(loading) => (
					<ProductGallery
						images={loading ? [] : cameraImages}
						loading={loading}
					/>
				),
			],
			[
				"Price",
				(loading) => <Price amount={249} was={299} loading={loading} />,
			],
			[
				"Rating",
				(loading) => (
					<Rating value={4.5} count={128} loading={loading} />
				),
			],
			["StockStatus", any(<StockStatus state="in-stock" />)],
			[
				"VariantPicker",
				(loading) => (
					<VariantPicker
						label="Color"
						options={loading ? [] : cameraColors}
						loading={loading}
					/>
				),
			],
			[
				"DeliveryPicker",
				(loading) => (
					<DeliveryPicker
						loading={loading}
						options={
							loading
								? []
								: [
										{
											value: "a",
											label: "Courier",
											price: 5,
											arrives: "Tomorrow",
										},
										{
											value: "b",
											label: "Parcel locker",
											price: 3,
											arrives: "In 2 days",
										},
									]
						}
					/>
				),
			],
			[
				"CartList",
				(loading) => (
					<CartList items={loading ? [] : cart} loading={loading} />
				),
			],
			[
				"OrderSummary",
				(loading) => (
					<OrderSummary
						items={loading ? [] : cart}
						delivery={5}
						loading={loading}
					/>
				),
			],
			[
				"OrderTracker",
				(loading) => (
					<OrderTracker
						order="A-10482"
						title="On its way"
						current={2}
						steps={
							loading
								? []
								: [
										{ label: "Ordered" },
										{ label: "Packed" },
										{ label: "Sent" },
										{ label: "Delivered" },
									]
						}
						loading={loading}
					/>
				),
			],
			[
				"CompareTable",
				(loading) => (
					<CompareTable
						products={
							loading
								? []
								: [
										{ id: "a", name: "Mini" },
										{ id: "b", name: "Pro" },
									]
						}
						rows={
							loading
								? []
								: [
										{
											label: "Range",
											values: ["2 km", "9 km"],
										},
										{
											label: "Night mode",
											values: [false, true],
										},
									]
						}
						loading={loading}
					/>
				),
			],
			[
				"Reviews",
				(loading) => (
					<Reviews
						loading={loading}
						reviews={
							loading
								? []
								: [
										{
											id: "1",
											author: "Anna Nowak",
											rating: 5,
											date: "2026-11-02",
											title: "Works well",
											text: "Easy to set up and the picture is sharp.",
										},
									]
						}
					/>
				),
			],
		],
	},
	{
		name: "Websites",
		rows: [
			[
				"PostList",
				(loading) => (
					<PostList posts={loading ? [] : posts} loading={loading} />
				),
			],
			[
				"FeatureGrid",
				(loading) => (
					<FeatureGrid
						columns={2}
						loading={loading}
						items={
							loading
								? []
								: [
										{
											title: "Encrypted",
											description:
												"Every connection, all the time.",
											icon: <Icon name="lock" />,
										},
										{
											title: "Fast",
											description:
												"Close to the people who use it.",
											icon: <Icon name="globe" />,
										},
									]
						}
					/>
				),
			],
			[
				"FeatureSplit",
				any(
					<FeatureSplit
						title="One console"
						description="All servers in one place."
						media={
							<div className="aspect-video w-full rounded-panel border border-border bg-surface" />
						}
					/>,
				),
			],
			[
				"Testimonials",
				(loading) => (
					<Testimonials
						layout="single"
						loading={loading}
						items={
							loading
								? []
								: [
										{
											quote: "We moved all our servers in one afternoon.",
											name: "Jan Lis",
											role: "Engineer",
										},
									]
						}
					/>
				),
			],
			[
				"Hero",
				any(
					<Hero
						title="Servers without the work"
						description="Start one in a minute."
						actions={<Button>Start</Button>}
						headingLevel={3}
					/>,
				),
			],
			[
				"SectionHeader",
				any(
					<SectionHeader
						title="Security"
						description="How your data stays safe."
					/>,
				),
			],
			[
				"PageHeader",
				any(
					<PageHeader
						title="Instances"
						description="Your servers."
						actions={<Button size="sm">New</Button>}
					/>,
				),
			],
			[
				"LogoRow",
				any(
					<LogoRow
						items={["globe", "server", "lock"].map((name) => ({
							name,
							logo: (
								<Icon
									name={name as "globe"}
									className="size-8"
								/>
							),
						}))}
					/>,
				),
			],
			[
				"ArticleLayout",
				any(
					<ArticleLayout
						title="A new console"
						date="2026-12-28"
						category="Product"
						description="Work on a server in your browser."
					>
						<p>
							The console opens in a second and closes when you
							leave.
						</p>
					</ArticleLayout>,
				),
			],
			[
				"ApiEndpoint",
				any(
					<ApiEndpoint
						title="List servers"
						method="GET"
						path="/v1/servers"
						params={[
							{
								name: "limit",
								type: "number",
								description: "How many to return.",
							},
						]}
					/>,
				),
			],
			[
				"Navbar",
				any(
					<Navbar
						breadcrumbs={[
							{ label: "Cloud", href: "#skeletons" },
							{ label: "Instances" },
						]}
					/>,
				),
			],
			[
				"Sidebar",
				any(
					<div className="h-72 w-64">
						<Sidebar
							brand="Platform"
							sections={[
								{
									items: [
										{
											label: "Overview",
											icon: <Icon name="home" />,
										},
										{
											label: "Servers",
											icon: <Icon name="server" />,
											count: 3,
										},
										{
											label: "Security",
											icon: <Icon name="lock" />,
										},
									],
								},
							]}
						/>
					</div>,
				),
			],
			[
				"Footer",
				any(
					<Footer
						company="AGGL Europe Ltd."
						links={[
							{ label: "Privacy", href: "#skeletons" },
							{ label: "Terms", href: "#skeletons" },
						]}
					/>,
				),
			],
			[
				"SiteFooter",
				any(
					<SiteFooter
						company="AGGL Europe Ltd."
						columns={[
							{
								label: "Products",
								links: [
									{ label: "Platform", href: "#skeletons" },
								],
							},
							{
								label: "Company",
								links: [
									{ label: "Careers", href: "#skeletons" },
								],
							},
						]}
					/>,
				),
			],
		],
	},
];

/** Każdy element obok swojego szkieletu. */
export function SkeletonGallery() {
	const [loading, setLoading] = useState(true);
	return (
		<div className="space-y-16">
			<Button onClick={() => setLoading((value) => !value)}>
				{loading ? "Show loaded" : "Show loading"}
			</Button>
			{groups.map((group) => (
				<section key={group.name}>
					<h2 className="text-lg font-medium">{group.name}</h2>
					{group.rows.map(([name, render]) => (
						<div
							key={name}
							data-element={name}
							className="border-b border-border py-10"
						>
							<h3 className="mb-6 text-sm text-muted-foreground">
								{name}
							</h3>
							<div className="grid gap-10 lg:grid-cols-2">
								<div className="min-w-0">{render(false)}</div>
								<div className="min-w-0">{render(loading)}</div>
							</div>
						</div>
					))}
				</section>
			))}
		</div>
	);
}
