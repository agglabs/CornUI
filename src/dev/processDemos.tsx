import { useState, type ReactNode } from "react";
import { Accordion, type AccordionItem } from "../components/Accordion";
import { Button } from "../components/Button";
import { Combobox } from "../components/Combobox";
import { EmptyState } from "../components/EmptyState";
import { Input } from "../components/Input";
import { Popover } from "../components/Popover";
import { Stepper } from "../components/Stepper";
import { Switch } from "../components/Switch";
import { Timeline, type TimelineItem } from "../components/Timeline";

const sizes = ["sm", "md", "lg"] as const;

const icon = (d: string) => (
	<svg
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		strokeWidth={1.75}
		strokeLinecap="round"
		strokeLinejoin="round"
		aria-hidden="true"
	>
		<path d={d} />
	</svg>
);

const icons = {
	bell: icon("M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15L6 16ZM10 21h4"),
	cart: icon("M6 8h12l1 12H5L6 8ZM9 8a3 3 0 0 1 6 0"),
	card: icon("M3 7h18v11H3zM3 11h18"),
	truck: icon(
		"M3 6h11v10H3zM14 10h4l3 3v3h-7M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
	),
	alert: icon("M12 8v5M12 16.5h.01M12 3l9.5 17h-19L12 3Z"),
	user: icon("M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21c0-4 3-7 8-7s8 3 8 7"),
	lock: icon("M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3"),
};

function Section({ title, children }: { title: string; children: ReactNode }) {
	return (
		<div className="min-w-0">
			<p className="mb-4 text-sm text-muted-foreground">{title}</p>
			{children}
		</div>
	);
}

const notifications: TimelineItem[] = [
	{
		id: "order",
		title: "New order #1042",
		time: "2 min ago",
		description: "Anna Kowalska, $248",
		icon: icons.cart,
	},
	{
		id: "payment",
		title: "Payment failed",
		time: "1 h ago",
		description: "Order #1039, card declined",
		icon: icons.alert,
		variant: "destructive",
	},
	{
		id: "customer",
		title: "New customer",
		time: "Yesterday",
		description: "Tom Becker created an account",
		icon: icons.user,
	},
];

/** Dzwonek z listą powiadomień, do prawej strony Navbar. */
export function NotificationsPopover() {
	const [items, setItems] = useState(notifications);
	const empty = items.length === 0;
	return (
		<Popover
			aria-label="Notifications"
			align="end"
			className="w-88"
			trigger={
				<Button
					variant="ghost"
					size="icon"
					aria-label={
						empty
							? "Notifications"
							: `Notifications, ${items.length} new`
					}
					className="relative size-8 text-muted-foreground"
				>
					{icons.bell}
					{!empty && (
						<span
							aria-hidden="true"
							className="absolute left-1/2 top-1/2 ml-0.5 -mt-2 size-1.5 rounded-full bg-primary ring-2 ring-background"
						/>
					)}
				</Button>
			}
		>
			<>
				<div className="mb-4 text-base font-medium tracking-tight">
					Notifications
				</div>
				{empty ? (
					<EmptyState
						size="sm"
						sketch="bell"
						title="All quiet"
						description="Nothing new since your last visit."
					/>
				) : (
					<Timeline size="sm" items={items} />
				)}
				<Button
					variant="outline"
					size="sm"
					fullWidth
					className="mt-5"
					onClick={() => setItems(empty ? notifications : [])}
				>
					{empty ? "Show them again" : "Clear all"}
				</Button>
			</>
		</Popover>
	);
}

export function PopoverDemo() {
	return (
		<div className="flex flex-wrap items-center gap-3">
			<Popover
				aria-label="Filter orders"
				trigger={<Button>Filter</Button>}
			>
				{(close) => (
					<div className="grid gap-5">
						<Input label="Customer" placeholder="Name or email" />
						<Combobox
							label="Status"
							fullWidth
							clearable
							placeholder="Any status"
							options={[
								{ value: "new", label: "New" },
								{ value: "paid", label: "Paid" },
								{ value: "shipped", label: "Shipped" },
							]}
						/>
						<Switch label="Only unpaid" reverse />
						<Button fullWidth onClick={close}>
							Apply
						</Button>
					</div>
				)}
			</Popover>
			{(["top", "right", "bottom", "left"] as const).map((side) => (
				<Popover
					key={side}
					aria-label={`Opens on the ${side}`}
					side={side}
					align="center"
					className="w-56"
					trigger={<Button variant="outline">Side {side}</Button>}
				>
					<div className="font-medium">Any content</div>
					<p className="mt-1 text-muted-foreground">
						It flips to the other side when there is no room.
					</p>
				</Popover>
			))}
			<NotificationsPopover />
		</div>
	);
}

const settings: AccordionItem[] = [
	{
		value: "account",
		title: "Account",
		description: "Name, email and language",
		icon: icons.user,
		content: (
			<div className="grid gap-4 pt-1 sm:grid-cols-2">
				<Input label="Full name" defaultValue="Anna Kowalska" />
				<Input label="Email" defaultValue="anna@example.com" />
			</div>
		),
	},
	{
		value: "notifications",
		title: "Notifications",
		description: "What we should tell you about",
		icon: icons.bell,
		content: (
			<div className="grid gap-4 pt-1">
				<Switch label="New orders" defaultChecked reverse />
				<Switch label="Failed payments" defaultChecked reverse />
			</div>
		),
	},
	{
		value: "security",
		title: "Security",
		description: "Available to owners only",
		icon: icons.lock,
		disabled: true,
		content: null,
	},
];

const questions: AccordionItem[] = [
	{
		value: "refund",
		title: "How do I refund an order?",
		content:
			"Open the order and choose Refund. The money goes back to the card the customer paid with.",
	},
	{
		value: "export",
		title: "Can I export my data?",
		content: "Yes. Every table has an export button that saves a CSV file.",
	},
	{
		value: "team",
		title: "How many people can use the panel?",
		content: "As many as you like. Invite them in Settings, under Team.",
	},
];

export function AccordionDemo() {
	return (
		<div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
			<Section title="Plain, one open at a time">
				<Accordion items={questions} defaultValue={["refund"]} />
			</Section>
			<Section title="Cards, several can stay open">
				<Accordion
					items={settings}
					variant="card"
					multiple
					defaultValue={["notifications"]}
				/>
			</Section>
			{(["sm", "lg"] as const).map((size) => (
				<Section key={size} title={`Size ${size}`}>
					<Accordion items={questions.slice(0, 2)} size={size} />
				</Section>
			))}
		</div>
	);
}

const productSteps = [
	{ label: "Details", description: "Name and category" },
	{ label: "Pricing", description: "Price and tax" },
	{ label: "Shipping", description: "Size and weight" },
	{ label: "Review", description: "Check and publish" },
];

export function StepperDemo() {
	const [step, setStep] = useState(1);
	const finished = step === productSteps.length;
	return (
		<div className="grid grid-cols-1 gap-12">
			<Section title="Working example, click a finished step to go back">
				<div className="rounded-panel border border-border bg-surface p-6">
					<Stepper
						steps={productSteps}
						current={step}
						onStepClick={setStep}
						aria-label="New product"
					/>
					<div className="mt-8 flex min-h-32 items-center justify-center rounded-panel border border-dashed border-border px-4 text-center text-sm text-muted-foreground">
						{finished
							? "The product is published."
							: `Fields for “${productSteps[step].label}” go here.`}
					</div>
					<div className="mt-6 flex justify-between">
						<Button
							variant="outline"
							disabled={step === 0}
							onClick={() => setStep(step - 1)}
						>
							Back
						</Button>
						<Button
							onClick={() => setStep(finished ? 0 : step + 1)}
						>
							{finished
								? "Start again"
								: step === productSteps.length - 1
									? "Publish"
									: "Next"}
						</Button>
					</div>
				</div>
			</Section>
			<div className="grid grid-cols-1 gap-12 md:grid-cols-2">
				<Section title="Vertical">
					<Stepper
						steps={productSteps}
						current={2}
						orientation="vertical"
						aria-label="Vertical example"
					/>
				</Section>
				<Section title="With an error">
					<Stepper
						steps={productSteps.map((item, index) =>
							index === 1
								? {
										...item,
										error: true,
										description: "The price is missing",
									}
								: item,
						)}
						current={2}
						orientation="vertical"
						aria-label="Error example"
					/>
				</Section>
			</div>
			{sizes.map((size) => (
				<Section key={size} title={`Size ${size}`}>
					<Stepper
						steps={productSteps.map(({ label }) => ({ label }))}
						current={1}
						size={size}
						aria-label={`Size ${size}`}
					/>
				</Section>
			))}
		</div>
	);
}

const orderHistory: TimelineItem[] = [
	{
		id: "shipped",
		title: "Package shipped",
		time: "Today, 14:30",
		dateTime: "2027-01-15T14:30",
		description:
			"The courier picked it up. Delivery is planned for Monday.",
		icon: icons.truck,
		variant: "primary",
		content: (
			<Button variant="outline" size="sm">
				Track package
			</Button>
		),
	},
	{
		id: "paid",
		title: "Payment received",
		time: "Today, 10:12",
		dateTime: "2027-01-15T10:12",
		description: "$248.00, card ending in 6411",
		icon: icons.card,
	},
	{
		id: "failed",
		title: "Payment failed",
		time: "Today, 10:09",
		dateTime: "2027-01-15T10:09",
		description: "The bank declined the card.",
		icon: icons.alert,
		variant: "destructive",
	},
	{
		id: "created",
		title: "Order placed",
		time: "Today, 10:08",
		dateTime: "2027-01-15T10:08",
		icon: icons.cart,
	},
];

const activity: TimelineItem[] = [
	{
		id: "price",
		title: "Anna changed the price",
		time: "5 min ago",
		description: "From $89 to $79",
		variant: "primary",
	},
	{
		id: "photo",
		title: "Jan added 3 photos",
		time: "1 h ago",
	},
	{
		id: "stock",
		title: "Out of stock",
		time: "Yesterday",
		description: "The last item was sold.",
		variant: "destructive",
	},
	{ id: "new", title: "Maria created the product", time: "Jan 9" },
];

export function TimelineDemo() {
	return (
		<div className="grid grid-cols-1 items-start gap-12 md:grid-cols-2">
			<Section title="With icons">
				<Timeline items={orderHistory} aria-label="Order history" />
			</Section>
			<Section title="With dots">
				<Timeline items={activity} aria-label="Product activity" />
			</Section>
			<Section title="Size sm">
				<Timeline
					items={orderHistory.slice(1)}
					size="sm"
					aria-label="Small order history"
				/>
			</Section>
		</div>
	);
}
