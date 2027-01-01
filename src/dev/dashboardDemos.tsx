import { useEffect, useState, type ReactNode } from "react";
import { Button } from "../components/Button";
import { Icon, iconNames } from "../components/Icon";
import { AnimatedNumber } from "../components/AnimatedNumber";
import { Chart } from "../components/Chart";
import { EmptyState } from "../components/EmptyState";
import { FileUpload } from "../components/FileUpload";
import { Reveal } from "../components/Reveal";
import { ResultIcon, type ResultIconProps } from "../components/ResultIcon";
import { SketchFrame } from "../components/SketchFrame";
import { Stat } from "../components/Stat";
import { StateDot } from "../components/StateDot";
import { Table } from "../components/Table";
import { Tabs } from "../components/Tabs";
import { Trend } from "../components/Trend";

const icons = {
	money: <Icon name="dollar" />,
	cart: <Icon name="cart" />,
	refund: <Icon name="undo" />,
};

const dollars = (value: number) => `$${value.toLocaleString("en")}`;
const shortDollars = (value: number) =>
	Math.abs(value) >= 1000 ? `$${value / 1000}K` : `$${value}`;

const months = [
	"Jan",
	"Feb",
	"Mar",
	"Apr",
	"May",
	"Jun",
	"Jul",
	"Aug",
	"Sep",
	"Oct",
	"Nov",
	"Dec",
];
const thisYear = [
	21400, 24800, 23100, 28900, 31200, 30100, 34600, 38200, 36900, 42300, 45100,
	48250,
];
const lastYear = [
	18200, 19100, 20400, 22800, 23900, 25200, 26100, 27400, 29800, 31500, 34200,
	36800,
];
const revenue = months.map((month, index) => ({
	month,
	current: thisYear[index],
	previous: lastYear[index],
}));

const channels = [
	{ day: "Mon", online: 84, store: 52, partners: 18 },
	{ day: "Tue", online: 96, store: 48, partners: 24 },
	{ day: "Wed", online: 112, store: 61, partners: 21 },
	{ day: "Thu", online: 105, store: 57, partners: 32 },
	{ day: "Fri", online: 138, store: 74, partners: 29 },
	{ day: "Sat", online: 164, store: 98, partners: 14 },
	{ day: "Sun", online: 121, store: 43, partners: 9 },
];

const spending = Array.from({ length: 30 }, (_, index) => ({
	day: `${index + 1} Dec`,
	spent: Math.round(50 + 35 * Math.sin(index / 2.4) + (index % 4) * 6),
}));

const profit = months.slice(0, 8).map((month, index) => ({
	month,
	profit: [4200, 2100, -1800, 3600, 5200, -900, 4800, 6100][index],
}));

function Panel({
	title,
	description,
	children,
}: {
	title: string;
	description?: string;
	children: ReactNode;
}) {
	return (
		<div className="min-w-0 rounded-panel bg-tile p-5">
			<div className="font-medium tracking-tight">{title}</div>
			{description && (
				<div className="mt-0.5 text-xs text-muted-foreground">
					{description}
				</div>
			)}
			<div className="mt-5">{children}</div>
		</div>
	);
}

/** Liczby i wykres na stronę główną przykładowego panelu. */
export function DashboardSummary() {
	return (
		<>
			<div className="mt-5 grid grid-cols-2 gap-3 *:last:col-span-2 @3xl:grid-cols-3 @3xl:*:last:col-span-1">
				<Stat label="Revenue" value="$48,250" change={7} />
				<Stat label="Orders" value="1,204" change={12.4} />
				<Stat label="Refunds" value="18" change={3} lowerIsBetter />
			</div>
			<div className="mt-3">
				<Panel title="Revenue" description="This year, by month">
					<Chart
						type="area"
						aria-label="Revenue this year by month"
						data={revenue}
						x="month"
						series={[{ key: "current", label: "Revenue" }]}
						formatValue={dollars}
						formatAxis={shortDollars}
						height={180}
					/>
				</Panel>
			</div>
		</>
	);
}

export function StatDemo() {
	return (
		<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
			<Stat
				label="Revenue"
				value={48250}
				format={dollars}
				change={7}
				changeLabel="vs last month"
				icon={icons.money}
				trend={thisYear}
			/>
			<Stat
				label="Orders"
				value={1204}
				change={-2.1}
				changeLabel="vs last month"
				icon={icons.cart}
				trend={[92, 98, 110, 104, 118, 121, 116, 112]}
			/>
			<Stat
				label="Refunds, lower is better"
				value={18}
				change={3}
				changeLabel="vs last month"
				lowerIsBetter
				icon={icons.refund}
				trend={[9, 12, 10, 14, 13, 16, 15, 18]}
			/>
			<Stat
				label="With a hint"
				value="86"
				hint={{ content: "Counted since the first of the month" }}
			/>
			<Stat
				label="No change"
				value="4.8"
				change={0}
				changeLabel="vs last month"
			/>
			<Stat label="Loading" value="" loading />
		</div>
	);
}

export function AnimatedNumberDemo() {
	const [value, setValue] = useState(48250);
	return (
		<div className="flex flex-wrap items-center gap-6">
			<AnimatedNumber
				value={value}
				format={dollars}
				className="min-w-40 text-4xl font-medium tracking-tight"
			/>
			<Button
				variant="secondary"
				onClick={() =>
					setValue(Math.round(20000 + Math.random() * 60000))
				}
			>
				Change
			</Button>
		</div>
	);
}

type ResultVariant = NonNullable<ResultIconProps["variant"]>;

const resultVariants: { value: ResultVariant; label: string }[] = [
	{ value: "neutral", label: "Neutral" },
	{ value: "success", label: "Success" },
	{ value: "warning", label: "Warning" },
	{ value: "error", label: "Error" },
];

export function ResultIconDemo() {
	const [variant, setVariant] = useState<ResultVariant>("neutral");
	return (
		<div className="grid gap-8">
			<Tabs
				aria-label="Variant"
				variant="pill"
				size="sm"
				items={resultVariants}
				value={variant}
				onValueChange={(value) => setVariant(value as ResultVariant)}
			/>
			<div className="grid grid-cols-[repeat(auto-fill,minmax(7rem,1fr))] gap-x-4 gap-y-8">
				{iconNames.map((name) => (
					<div
						key={name}
						className="grid justify-items-center gap-3 text-center text-xs text-muted-foreground"
					>
						<ResultIcon
							name={name}
							variant={variant}
							className="size-16"
						/>
						{name}
					</div>
				))}
			</div>
		</div>
	);
}

export function SketchFrameDemo() {
	return (
		<SketchFrame className="min-h-96 rounded-panel border border-border p-12">
			<div className="grid w-64 justify-items-center gap-4 py-6 text-center">
				<ResultIcon name="check-circle" variant="success" />
				<div className="text-lg font-medium">Payment successful</div>
			</div>
		</SketchFrame>
	);
}

export function TrendDemo() {
	return (
		<div className="flex flex-wrap items-center gap-8 text-sm">
			<Trend value={12} />
			<Trend value={-4} />
			<Trend value={0} />
			<span className="flex items-center gap-2 text-muted-foreground">
				Costs
				<Trend value={-8} lowerIsBetter />
			</span>
		</div>
	);
}

export function StateDotDemo() {
	return (
		<div className="flex flex-wrap items-center gap-8 text-sm">
			<StateDot tone="success">Up</StateDot>
			<StateDot tone="warning" live>
				Starting
			</StateDot>
			<StateDot tone="error">Down</StateDot>
			<StateDot tone="neutral">Stopped</StateDot>
		</div>
	);
}

export function RevealDemo() {
	const [round, setRound] = useState(0);
	return (
		<div className="grid gap-6">
			<Reveal key={round} className="grid gap-4 sm:grid-cols-3">
				<Stat label="Revenue" value={48250} format={dollars} />
				<Stat label="Orders" value={1204} />
				<Stat label="Refunds" value={18} />
			</Reveal>
			<Button
				variant="secondary"
				className="justify-self-start"
				onClick={() => setRound(round + 1)}
			>
				Play again
			</Button>
		</div>
	);
}

export function ChartDemo() {
	return (
		<div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
			<div className="min-w-0 lg:col-span-2">
				<Panel
					title="Revenue"
					description="Line with two series, by month"
				>
					<Chart
						aria-label="Revenue by month, this year and last year"
						data={revenue}
						x="month"
						series={[
							{ key: "current", label: "This year" },
							{ key: "previous", label: "Last year" },
						]}
						formatValue={dollars}
						formatAxis={shortDollars}
					/>
				</Panel>
			</div>
			<Panel
				title="Orders by channel"
				description="Bars with three series"
			>
				<Chart
					type="bar"
					aria-label="Orders by channel in the last week"
					data={channels}
					x="day"
					series={[
						{ key: "online", label: "Online" },
						{ key: "store", label: "Store" },
						{ key: "partners", label: "Partners" },
					]}
					height={220}
				/>
			</Panel>
			<div className="min-w-0 lg:col-span-2">
				<Panel title="Spending" description="Pills, one for each day">
					<Chart
						type="pills"
						aria-label="Spending by day"
						data={spending}
						x="day"
						series={[{ key: "spent", label: "Spent" }]}
						formatValue={dollars}
						height={84}
					/>
				</Panel>
			</div>
			<Panel title="Profit" description="Bars with values below zero">
				<Chart
					type="bar"
					aria-label="Profit by month"
					data={profit}
					x="month"
					series={[{ key: "profit", label: "Profit" }]}
					formatValue={(value) =>
						value < 0 ? `-${dollars(-value)}` : dollars(value)
					}
					formatAxis={(value) =>
						value < 0
							? `-${shortDollars(-value)}`
							: shortDollars(value)
					}
					height={250}
				/>
			</Panel>
			<Panel title="Orders" description="Area with one series">
				<Chart
					type="area"
					aria-label="Online orders in the last week"
					data={channels}
					x="day"
					series={[{ key: "online", label: "Orders" }]}
					height={220}
				/>
			</Panel>
			<Panel title="Visits" description="No data">
				<Chart
					aria-label="Visits"
					data={[]}
					x="day"
					series={[{ key: "visits", label: "Visits" }]}
					height={220}
				/>
			</Panel>
		</div>
	);
}

export function FileUploadDemo() {
	const [files, setFiles] = useState<File[]>([]);
	const [progress, setProgress] = useState(0);

	// Udawane wysyłanie. W aplikacji postęp przychodzi z serwera.
	useEffect(() => {
		if (files.length === 0) return;
		setProgress(0);
		const timer = setInterval(
			() => setProgress((value) => Math.min(100, value + 10)),
			200,
		);
		return () => clearInterval(timer);
	}, [files]);

	return (
		<div className="grid grid-cols-1 items-start gap-x-6 gap-y-8 md:grid-cols-2">
			<FileUpload
				label="Product photos"
				description="PNG or JPG, up to 5 MB each"
				hint="The upload here is only a simulation."
				accept="image/png,image/jpeg"
				multiple
				maxFiles={4}
				maxSize={5_000_000}
				value={files}
				onValueChange={setFiles}
				getStatus={() => ({ progress })}
			/>
			<FileUpload
				label="Invoice"
				description="One PDF file, up to 2 MB"
				accept=".pdf"
				maxSize={2_000_000}
			/>
			<FileUpload
				label="With an error"
				description="CSV file"
				accept=".csv"
				error="Add a file with your products."
			/>
			<FileUpload label="Disabled" description="PDF file" disabled />
		</div>
	);
}

export function EmptyStateDemo() {
	return (
		<div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2">
			<div className="md:col-span-2">
				<EmptyState
					variant="outline"
					sketch="cart"
					title="No orders yet"
					description="Orders appear here as soon as someone buys from your store."
					actions={
						<>
							<Button>Create order</Button>
							<Button variant="secondary">Import</Button>
						</>
					}
				/>
			</div>
			<EmptyState
				variant="outline"
				size="sm"
				sketch="image"
				title="No photos"
				description="Size sm, for small places."
				actions={
					<Button size="sm" variant="secondary">
						Add photo
					</Button>
				}
			/>
			<Table
				aria-label="Customers"
				data={[] as { id: string; name: string }[]}
				getRowId={(row) => row.id}
				columns={[
					{ key: "name", header: "Customer" },
					{ key: "email", header: "Email" },
				]}
				emptyMessage={
					<EmptyState
						size="sm"
						sketch="search"
						title="Nothing found"
						description="Plain version inside a table."
					/>
				}
			/>
			<div className="md:col-span-2">
				<EmptyState
					variant="outline"
					size="lg"
					sketch="box"
					title="Size lg"
					description="For a whole page."
				/>
			</div>
		</div>
	);
}
