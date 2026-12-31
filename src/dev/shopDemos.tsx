import { useRef, useState, type ReactNode } from "react";
import { Button, buttonVariants } from "../components/Button";
import { BuyBar } from "../components/BuyBar";
import { CartButton } from "../components/CartButton";
import { CartList } from "../components/CartList";
import { CartSheet } from "../components/CartSheet";
import { CompareTable } from "../components/CompareTable";
import { DeliveryPicker } from "../components/DeliveryPicker";
import { Icon } from "../components/Icon";
import { NotifyMe } from "../components/NotifyMe";
import { OrderSummary } from "../components/OrderSummary";
import { OrderTracker } from "../components/OrderTracker";
import { Price } from "../components/Price";
import { ProductCard } from "../components/ProductCard";
import { ProductGallery } from "../components/ProductGallery";
import { ProductGrid } from "../components/ProductGrid";
import { Rating, RatingInput } from "../components/Rating";
import { Reviews } from "../components/Reviews";
import { SpecTable } from "../components/SpecTable";
import { StockStatus } from "../components/StockStatus";
import { toast } from "../components/Toast";
import { VariantPicker } from "../components/VariantPicker";
import { useCart } from "../lib/useCart";
import {
	cameraColors,
	cameraImages,
	cameraSpecs,
	cameraStorage,
	cartItems,
	filters,
	products,
	reviews,
} from "./blocks/shopData";
import { Example } from "./Example";

export function PriceDemo() {
	return (
		<div className="space-y-14">
			<Example title="Sizes">
				<div className="flex flex-wrap items-end gap-x-12 gap-y-6">
					<Price amount={249} size="sm" />
					<Price amount={249} />
					<Price amount={249} size="lg" />
				</div>
			</Example>
			<Example title="Lower price">
				<div className="flex flex-wrap items-end gap-x-12 gap-y-6">
					<Price amount={799} was={949} note="VAT included" />
					<Price
						amount={799}
						was={949}
						size="lg"
						note="Lowest price in the last 30 days: €849"
					/>
				</div>
			</Example>
			<Example title="From, and other currencies">
				<div className="flex flex-wrap items-end gap-x-12 gap-y-6">
					<Price amount={39.9} from />
					<Price amount={1199.99} currency="PLN" locale="pl" />
					<Price amount={29} currency="USD" />
				</div>
			</Example>
		</div>
	);
}

export function StockStatusDemo() {
	return (
		<div className="space-y-14">
			<Example title="States">
				<div className="flex flex-wrap gap-x-8 gap-y-3">
					<StockStatus state="in-stock" />
					<StockStatus state="low" count={3} />
					<StockStatus state="preorder" />
					<StockStatus state="sold-out" />
				</div>
			</Example>
			<Example title="Your own text">
				<div className="flex flex-wrap gap-x-8 gap-y-3">
					<StockStatus state="preorder">Ships in March</StockStatus>
					<StockStatus state="sold-out">Back in January</StockStatus>
				</div>
			</Example>
		</div>
	);
}

export function ProductCardDemo() {
	const cards = products.map(({ id, tags: _, ...product }) => ({
		id,
		product,
	}));
	return (
		<div className="space-y-14">
			<Example title="Badge, colors and a lower price">
				<div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-3">
					{cards.slice(0, 3).map(({ id, product }) => (
						<ProductCard key={id} {...product} />
					))}
				</div>
			</Example>
			<Example title="With a button, and sold out">
				<div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-3">
					{cards.slice(3).map(({ id, product }) => (
						<ProductCard
							key={id}
							{...product}
							action={
								<Button
									size="sm"
									variant="secondary"
									disabled={product.soldOut}
									aria-label={`Add ${product.name} to cart`}
									onClick={() =>
										toast.success("Added to cart")
									}
								>
									Add to cart
								</Button>
							}
						/>
					))}
				</div>
			</Example>
		</div>
	);
}

export function ProductGridDemo() {
	return <ProductGrid products={products} filters={filters} />;
}

export function ProductGalleryDemo() {
	return (
		<div className="space-y-14">
			<Example title="Thumbnails below">
				<div className="max-w-lg">
					<ProductGallery images={cameraImages} />
				</div>
			</Example>
			<Example title="Thumbnails on the side">
				<div className="max-w-2xl">
					<ProductGallery images={cameraImages} thumbnails="side" />
				</div>
			</Example>
		</div>
	);
}

export function VariantPickerDemo() {
	return (
		<div className="max-w-lg space-y-14">
			<Example title="Colors and sizes">
				<div className="space-y-8">
					<VariantPicker
						label="Color"
						options={cameraColors}
						defaultValue="black"
					/>
					<VariantPicker
						label="Storage"
						options={cameraStorage}
						defaultValue="128"
					/>
				</div>
			</Example>
			<Example title="Versions with a price">
				<VariantPicker
					label="Version"
					variant="cards"
					defaultValue="kit"
					options={[
						{
							value: "camera",
							label: "Camera",
							description: "Camera, cable and wall mount.",
							note: "€249",
						},
						{
							value: "kit",
							label: "Outdoor kit",
							description: "Also a battery and a rain cover.",
							note: "€329",
						},
						{
							value: "pro",
							label: "Two cameras",
							description: "For a house with two entrances.",
							soldOut: true,
						},
					]}
				/>
			</Example>
			<Example title="Nothing chosen yet">
				<VariantPicker
					label="Storage"
					options={cameraStorage}
					error="Choose the storage first."
				/>
			</Example>
		</div>
	);
}

/** Mała strona do przewijania. */
function ScrollBox({ children }: { children: ReactNode }) {
	return (
		<div
			tabIndex={0}
			role="region"
			aria-label="Page to scroll"
			className="h-96 overflow-y-auto rounded-panel border border-border focus-visible:outline-2 focus-visible:outline-primary"
		>
			{children}
		</div>
	);
}

export function BuyBarDemo() {
	const buttonRef = useRef<HTMLButtonElement>(null);
	const add = () => toast.success("Added to cart");
	return (
		<Example title="Scroll down until the button is gone">
			<ScrollBox>
				<div className="h-[52rem] p-8">
					<h3 className="text-2xl font-medium">Sky Camera</h3>
					<Price amount={249} className="mb-6 mt-2" />
					<Button ref={buttonRef} onClick={add}>
						Add to cart
					</Button>
				</div>
				<BuyBar
					name="Sky Camera"
					description="Black, 128 GB"
					image={<img src={cameraImages[0].src} alt="" />}
					price={<Price amount={249} size="sm" />}
					watch={buttonRef}
				>
					<Button onClick={add}>Add to cart</Button>
				</BuyBar>
			</ScrollBox>
		</Example>
	);
}

export function SpecTableDemo() {
	return <SpecTable groups={cameraSpecs} />;
}

export function CompareTableDemo() {
	return (
		<CompareTable
			differences
			products={products.slice(0, 3).map((product) => ({
				id: product.id,
				name: product.name,
				image: product.image,
				price: <Price amount={product.price} size="sm" />,
				action: (
					<a
						href={product.href}
						className={buttonVariants({
							variant: "secondary",
							size: "sm",
						})}
					>
						See more
					</a>
				),
			}))}
			rows={[
				{ label: "Resolution", values: ["4K", "2.5K", "4K"] },
				{ label: "Weight", values: ["88 g", "96 g", "540 g"] },
				{ label: "Battery", values: ["6 h", false, "42 min"] },
				{ label: "Night picture", values: [true, true, false] },
				{ label: "Wi-Fi", values: [true, true, true] },
				{
					label: "Warranty",
					values: ["2 years", "2 years", "2 years"],
				},
			]}
		/>
	);
}

export function CartListDemo() {
	const cart = useCart({ defaultItems: cartItems });
	return (
		<div className="max-w-2xl space-y-14">
			<Example title="With quantity">
				<CartList
					items={cart.items}
					onQuantityChange={cart.setQuantity}
					onRemove={cart.remove}
				/>
			</Example>
			<Example title="Small, only to read">
				<CartList items={cartItems} size="sm" />
			</Example>
		</div>
	);
}

export function CartSheetDemo() {
	const cart = useCart({ defaultItems: cartItems });
	const [open, setOpen] = useState(false);
	const [added] = cartItems;
	return (
		<Example title="Open the cart, change it or empty it">
			<div className="flex flex-wrap gap-3">
				<Button onClick={() => setOpen(true)}>
					Open cart ({cart.count})
				</Button>
				<Button variant="secondary" onClick={() => cart.add(added)}>
					Add Sky Camera
				</Button>
			</div>
			<CartSheet
				open={open}
				onOpenChange={setOpen}
				items={cart.items}
				onQuantityChange={cart.setQuantity}
				onRemove={cart.remove}
				freeDeliveryFrom={400}
				checkout={
					<Button
						size="lg"
						fullWidth
						onClick={() => toast("Here goes your checkout page")}
					>
						Checkout
					</Button>
				}
			/>
		</Example>
	);
}

export function CartButtonDemo() {
	const [count, setCount] = useState(2);
	return (
		<div className="space-y-14">
			<Example title="Click to add one">
				<div className="flex items-center gap-4">
					<CartButton
						count={count}
						onClick={() => setCount(count + 1)}
					/>
					<Button
						variant="secondary"
						size="sm"
						onClick={() => setCount(0)}
					>
						Empty it
					</Button>
				</div>
			</Example>
			<Example title="Sizes and looks">
				<div className="flex items-center gap-4">
					<CartButton count={0} />
					<CartButton count={3} size="sm" />
					<CartButton count={12} variant="secondary" />
					<CartButton count={120} variant="secondary" />
				</div>
			</Example>
		</div>
	);
}

export function OrderSummaryDemo() {
	const [code, setCode] = useState<string>();
	return (
		<div className="grid items-start gap-10 lg:grid-cols-2">
			<Example title="With a code, try WELCOME10">
				<OrderSummary
					items={cartItems}
					taxRate={0.23}
					discount={code ? { code, amount: 30 } : undefined}
					onApplyCode={(value) => {
						if (value.toUpperCase() !== "WELCOME10")
							return "This code does not work.";
						setCode("WELCOME10");
					}}
					onRemoveCode={() => setCode(undefined)}
				>
					<Button size="lg" fullWidth>
						Checkout
					</Button>
				</OrderSummary>
			</Example>
			<Example title="With products and delivery">
				<OrderSummary
					items={cartItems}
					showItems
					delivery={9.9}
					taxRate={0.23}
				/>
			</Example>
		</div>
	);
}

export function DeliveryPickerDemo() {
	return (
		<div className="max-w-lg">
			<DeliveryPicker
				defaultValue="courier"
				options={[
					{
						value: "courier",
						label: "Courier",
						arrives: "In 1 or 2 working days",
						price: 9.9,
						icon: <Icon name="truck" />,
					},
					{
						value: "pickup",
						label: "Pickup point",
						arrives: "In 2 or 3 working days",
						price: 0,
						icon: <Icon name="target" />,
					},
					{
						value: "today",
						label: "Today",
						arrives: "Not available at your address",
						price: 19.9,
						icon: <Icon name="zap" />,
						disabled: true,
					},
				]}
			/>
		</div>
	);
}

export function OrderTrackerDemo() {
	const steps = [
		{ label: "Ordered", description: "10 January" },
		{ label: "Packed", description: "11 January" },
		{ label: "On the way", description: "12 January" },
		{ label: "Delivered", description: "Expected 14 January" },
	];
	return (
		<div className="space-y-14">
			<Example title="On the way">
				<OrderTracker
					order="A-1042"
					title="Arrives Thursday, 14 January"
					steps={steps}
					current={2}
					tracking={{ carrier: "Courier", number: "000 123 456" }}
					actions={
						<Button variant="secondary" size="sm">
							Get help
						</Button>
					}
				/>
			</Example>
			<Example title="Delivered">
				<OrderTracker
					order="A-1038"
					title="Delivered on 8 January"
					steps={[
						{ label: "Ordered", description: "5 January" },
						{ label: "Packed", description: "5 January" },
						{ label: "On the way", description: "7 January" },
						{ label: "Delivered", description: "8 January" },
					]}
					current={4}
				/>
			</Example>
		</div>
	);
}

export function RatingDemo() {
	return (
		<div className="space-y-14">
			<Example title="Show a rating">
				<div className="flex flex-wrap items-center gap-x-10 gap-y-4">
					<Rating value={4.3} count={128} size="sm" />
					<Rating value={3.5} count={12} />
					<Rating value={5} size="lg" />
				</div>
			</Example>
			<Example title="Give a rating">
				<RatingInput label="How do you like it?" defaultValue={4} />
			</Example>
		</div>
	);
}

export function ReviewsDemo() {
	return (
		<div className="space-y-20">
			<Reviews
				reviews={reviews}
				action={<Button variant="secondary">Write a review</Button>}
			/>
			<Example title="No reviews yet">
				<Reviews
					reviews={[]}
					action={<Button variant="secondary">Write a review</Button>}
				/>
			</Example>
		</div>
	);
}

export function NotifyMeDemo() {
	return (
		<div className="max-w-md">
			<NotifyMe
				onSubmit={() =>
					new Promise((resolve) => setTimeout(resolve, 800))
				}
			/>
		</div>
	);
}

/** Komponenty sklepu dla `components` w demos.tsx. */
export const shopComponents = [
	{
		id: "price",
		name: "Price",
		description:
			"A price with its currency. Shows the old price and how much lower the new one is.",
		render: () => <PriceDemo />,
	},
	{
		id: "stock-status",
		name: "StockStatus",
		description:
			"Whether you can buy it now. The mark differs in shape, so it is clear without color.",
		render: () => <StockStatusDemo />,
	},
	{
		id: "product-card",
		name: "ProductCard",
		description:
			"A product on a list. The whole card is a link, and a button can sit on top of it.",
		render: () => <ProductCardDemo />,
	},
	{
		id: "product-grid",
		name: "ProductGrid",
		description:
			"A list of products with filters and sorting. In a narrow place the filters open in a window.",
		render: () => <ProductGridDemo />,
	},
	{
		id: "product-gallery",
		name: "ProductGallery",
		description:
			"Pictures of a product. Swipe or use the arrows, click to see one on the whole screen, and click again to get closer.",
		render: () => <ProductGalleryDemo />,
	},
	{
		id: "variant-picker",
		name: "VariantPicker",
		description:
			"Choosing a color, size or version. What is sold out is crossed out.",
		render: () => <VariantPickerDemo />,
	},
	{
		id: "buy-bar",
		name: "BuyBar",
		description:
			"A bar with the price and the button. It shows up when the main button scrolls away.",
		render: () => <BuyBarDemo />,
	},
	{
		id: "spec-table",
		name: "SpecTable",
		description: "Technical details in groups.",
		render: () => <SpecTableDemo />,
	},
	{
		id: "compare-table",
		name: "CompareTable",
		description:
			"A few products next to each other. Can hide the rows that are the same.",
		render: () => <CompareTableDemo />,
	},
	{
		id: "cart-list",
		name: "CartList",
		description:
			"Products in a cart with quantity, price and a way to remove them. Without quantity it is a list to read.",
		render: () => <CartListDemo />,
	},
	{
		id: "cart-sheet",
		name: "CartSheet",
		description:
			"A cart that slides in from the side, or from the bottom on a phone. The useCart hook keeps what is inside.",
		render: () => <CartSheetDemo />,
	},
	{
		id: "cart-button",
		name: "CartButton",
		description: "A cart icon with the number of products, for the header.",
		render: () => <CartButtonDemo />,
	},
	{
		id: "order-summary",
		name: "OrderSummary",
		description:
			"Everything that adds up to the total: products, discount code, delivery and VAT.",
		render: () => <OrderSummaryDemo />,
	},
	{
		id: "delivery-picker",
		name: "DeliveryPicker",
		description: "Ways of delivery with the time and price.",
		render: () => <DeliveryPickerDemo />,
	},
	{
		id: "order-tracker",
		name: "OrderTracker",
		description: "Where the order is now, step by step.",
		render: () => <OrderTrackerDemo />,
	},
	{
		id: "rating",
		name: "Rating",
		description: "Stars, to show a rating or to give one.",
		render: () => <RatingDemo />,
	},
	{
		id: "reviews",
		name: "Reviews",
		description:
			"Reviews with an average. Click a number of stars to see only those.",
		render: () => <ReviewsDemo />,
	},
	{
		id: "notify-me",
		name: "NotifyMe",
		description: "An email field for when a product is back.",
		render: () => <NotifyMeDemo />,
	},
];
