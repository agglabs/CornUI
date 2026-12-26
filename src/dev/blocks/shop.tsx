import { useRef, useState, type FormEvent } from "react";
import { Accordion } from "../../components/Accordion";
import { Button, buttonVariants } from "../../components/Button";
import { BuyBar } from "../../components/BuyBar";
import { CartButton } from "../../components/CartButton";
import { CartList } from "../../components/CartList";
import { CartSheet } from "../../components/CartSheet";
import { DeliveryPicker } from "../../components/DeliveryPicker";
import { EmptyState } from "../../components/EmptyState";
import { Header } from "../../components/Header";
import { Icon } from "../../components/Icon";
import { Input } from "../../components/Input";
import { OrderSummary } from "../../components/OrderSummary";
import { Price } from "../../components/Price";
import { ProductGallery } from "../../components/ProductGallery";
import { ProductGrid } from "../../components/ProductGrid";
import { Rating } from "../../components/Rating";
import { Reviews } from "../../components/Reviews";
import { SectionHeader } from "../../components/SectionHeader";
import { SpecTable } from "../../components/SpecTable";
import { StockStatus } from "../../components/StockStatus";
import { VariantPicker } from "../../components/VariantPicker";
import { toast } from "../../components/Toast";
import { useCart } from "../../lib/useCart";
import { Block } from "./Block";
import { agglabsLogo } from "./header";
import { PreviewFrame } from "./PreviewFrame";
import {
	cameraColors,
	cameraImages,
	cameraSpecs,
	cameraStorage,
	cartItems,
	filters,
	products,
	reviews,
} from "./shopData";

const listHref = "#shop-list";
const cartHref = "#shop-cart";
const checkoutHref = "#shop-checkout";

const deliveryOptions = [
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
];

/** Nagłówek sklepu z koszykiem. */
function ShopHeader({ cart }: { cart: ReturnType<typeof useCart> }) {
	const [open, setOpen] = useState(false);
	return (
		<>
			<Header
				logo={agglabsLogo}
				logoHref={listHref}
				logoLabel="agglabs"
				items={[
					{ label: "Products", href: listHref },
					{ label: "Support", href: listHref },
				]}
				actions={
					<CartButton
						size="sm"
						count={cart.count}
						onClick={() => setOpen(true)}
					/>
				}
			/>
			<CartSheet
				open={open}
				onOpenChange={setOpen}
				items={cart.items}
				onQuantityChange={cart.setQuantity}
				onRemove={cart.remove}
				freeDeliveryFrom={300}
				checkout={
					<a
						href={checkoutHref}
						onClick={() => setOpen(false)}
						className={buttonVariants({
							size: "lg",
							fullWidth: true,
						})}
					>
						Checkout
					</a>
				}
			/>
		</>
	);
}

export function ShopListPage() {
	const cart = useCart({ defaultItems: cartItems });
	return (
		<>
			<ShopHeader cart={cart} />
			<main className="@container">
				<div className="mx-auto max-w-page px-4 pb-24 pt-16 @4xl:px-6">
					<SectionHeader
						headingLevel={1}
						size="lg"
						title="Products"
						description="Made to work together, and well on their own."
					/>
					<ProductGrid
						products={products}
						filters={filters}
						className="mt-12"
					/>
				</div>
			</main>
		</>
	);
}

export function ShopProductPage() {
	const cart = useCart();
	const [color, setColor] = useState("black");
	const [storage, setStorage] = useState<string>();
	const [missing, setMissing] = useState(false);
	const buyRef = useRef<HTMLDivElement>(null);
	const chosen = [
		cameraColors.find(({ value }) => value === color)?.label,
		cameraStorage.find(({ value }) => value === storage)?.label,
	]
		.filter(Boolean)
		.join(", ");

	const addToCart = () => {
		if (!storage) {
			setMissing(true);
			buyRef.current?.scrollIntoView({
				block: "center",
				behavior: "smooth",
			});
			return;
		}
		cart.add({
			id: `sky-camera-${color}-${storage}`,
			name: "Sky Camera",
			variant: chosen,
			price: 249,
			image: cameraImages[0].src,
		});
		toast.success("Added to cart");
	};

	return (
		<>
			<ShopHeader cart={cart} />
			<main className="@container">
				<div className="mx-auto grid max-w-page items-start gap-10 px-4 pb-20 pt-8 @3xl:grid-cols-2 @4xl:gap-16 @4xl:px-6">
					<ProductGallery images={cameraImages} />
					<div className="min-w-0 space-y-8">
						<div>
							<Rating
								value={4.3}
								count={reviews.length}
								size="sm"
							/>
							<h1 className="mt-3 text-4xl font-medium tracking-tight">
								Sky Camera
							</h1>
							<p className="mt-3 max-w-md leading-relaxed text-pretty text-muted-foreground">
								Live picture from any place. Put it by the gate,
								in a workshop or on a drone.
							</p>
							<Price
								amount={249}
								note="VAT included"
								className="mt-6"
							/>
						</div>
						<VariantPicker
							label="Color"
							options={cameraColors}
							value={color}
							onValueChange={setColor}
						/>
						<VariantPicker
							label="Storage"
							options={cameraStorage}
							value={storage}
							onValueChange={(value) => {
								setStorage(value);
								setMissing(false);
							}}
							error={missing && "Choose the storage first."}
						/>
						<div ref={buyRef} className="space-y-4">
							<Button size="lg" fullWidth onClick={addToCart}>
								Add to cart
							</Button>
							<div className="flex flex-wrap gap-x-6 gap-y-2">
								<StockStatus state="in-stock" />
								<span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
									<Icon name="truck" className="size-4" />
									At your door in 2 days
								</span>
							</div>
						</div>
						<Accordion
							items={[
								{
									value: "box",
									title: "What is in the box",
									content:
										"Camera, 2 m cable, wall mount and four screws.",
								},
								{
									value: "returns",
									title: "Returns",
									content:
										"You have 30 days to send it back.",
								},
							]}
						/>
					</div>
				</div>
				<div className="mx-auto max-w-page space-y-24 px-4 pb-24 @4xl:px-6">
					<section>
						<SectionHeader title="Details" className="mb-10" />
						<SpecTable groups={cameraSpecs} />
					</section>
					<section>
						<SectionHeader title="Reviews" className="mb-10" />
						<Reviews reviews={reviews} />
					</section>
				</div>
				<BuyBar
					name="Sky Camera"
					description={chosen}
					image={<img src={cameraImages[0].src} alt="" />}
					price={<Price amount={249} size="sm" />}
					watch={buyRef}
				>
					<Button onClick={addToCart}>Add to cart</Button>
				</BuyBar>
			</main>
		</>
	);
}

/** Kod rabatowy sprawdza serwer. Tu działa tylko WELCOME10. */
async function checkCode(code: string) {
	await new Promise((resolve) => setTimeout(resolve, 600));
	return code.toUpperCase() === "WELCOME10"
		? undefined
		: "This code does not work.";
}

export function ShopCartPage() {
	const cart = useCart({ defaultItems: cartItems });
	const [code, setCode] = useState<string>();
	return (
		<>
			<ShopHeader cart={cart} />
			<main className="@container">
				<div className="mx-auto max-w-page px-4 pb-24 pt-16 @4xl:px-6">
					{cart.items.length === 0 ? (
						<EmptyState
							size="lg"
							headingLevel={2}
							sketch="cart"
							title="Your cart is empty"
							description="Products you add will show up here."
							actions={
								<a href={listHref} className={buttonVariants()}>
									See products
								</a>
							}
						/>
					) : (
						<>
							<h1 className="text-4xl font-medium tracking-tight">
								Cart
							</h1>
							<div className="mt-10 grid items-start gap-12 @3xl:grid-cols-[minmax(0,1fr)_22rem]">
								<CartList
									items={cart.items}
									onQuantityChange={cart.setQuantity}
									onRemove={cart.remove}
								/>
								<OrderSummary
									items={cart.items}
									taxRate={0.23}
									discount={
										code
											? {
													code,
													amount: cart.subtotal * 0.1,
												}
											: undefined
									}
									onApplyCode={async (value) => {
										const problem = await checkCode(value);
										if (!problem)
											setCode(value.toUpperCase());
										return problem;
									}}
									onRemoveCode={() => setCode(undefined)}
								>
									<a
										href={checkoutHref}
										className={buttonVariants({
											size: "lg",
											fullWidth: true,
										})}
									>
										Checkout
									</a>
								</OrderSummary>
							</div>
						</>
					)}
				</div>
			</main>
		</>
	);
}

export function ShopCheckoutPage() {
	const [delivery, setDelivery] = useState("courier");
	const price =
		deliveryOptions.find(({ value }) => value === delivery)?.price ?? 0;

	const pay = (event: FormEvent) => {
		event.preventDefault();
		toast("Here your server opens the payment page");
	};

	return (
		<main className="@container">
			<form
				onSubmit={pay}
				className="mx-auto max-w-page px-4 pb-24 pt-8 @4xl:px-6"
			>
				<a
					href={cartHref}
					className={buttonVariants({
						variant: "ghost",
						size: "sm",
						className: "-ml-3 text-muted-foreground",
					})}
				>
					<Icon name="chevron-left" />
					Cart
				</a>
				<h1 className="mt-6 text-4xl font-medium tracking-tight">
					Checkout
				</h1>
				<div className="mt-10 grid items-start gap-12 @3xl:grid-cols-[minmax(0,1fr)_22rem]">
					<div className="space-y-12">
						<section className="space-y-5">
							<h2 className="text-lg font-medium">Contact</h2>
							<Input
								label="Email"
								type="email"
								name="email"
								autoComplete="email"
								hint="We send the order confirmation here."
								required
							/>
						</section>
						<section className="space-y-5">
							<h2 className="text-lg font-medium">Address</h2>
							<Input
								label="Full name"
								name="name"
								autoComplete="name"
								required
							/>
							<Input
								label="Street and number"
								name="street"
								autoComplete="street-address"
								required
							/>
							<div className="grid gap-5 @xl:grid-cols-[10rem_minmax(0,1fr)]">
								<Input
									label="Postal code"
									name="postal-code"
									autoComplete="postal-code"
									required
								/>
								<Input
									label="City"
									name="city"
									autoComplete="address-level2"
									required
								/>
							</div>
						</section>
						<DeliveryPicker
							options={deliveryOptions}
							value={delivery}
							onValueChange={setDelivery}
							name="delivery"
						/>
					</div>
					<OrderSummary
						items={cartItems}
						showItems
						delivery={price}
						taxRate={0.23}
					>
						<Button type="submit" size="lg" fullWidth>
							Continue to payment
						</Button>
						<p className="mt-3 text-center text-xs text-muted-foreground">
							You pay on the next page.
						</p>
					</OrderSummary>
				</div>
			</form>
		</main>
	);
}

export function ShopListBlocks() {
	return (
		<Block
			title="Product list"
			description="Filters on the side, sorting on the right. On a phone the filters open in a window."
			source="ShopListPage"
			devices
		>
			<PreviewFrame label="Product list preview" height={860}>
				<ShopListPage />
			</PreviewFrame>
		</Block>
	);
}

export function ShopProductBlocks() {
	return (
		<Block
			title="Product page"
			description="Scroll down: the bar with the price shows up when the button is gone."
			source="ShopProductPage"
			devices
		>
			<PreviewFrame label="Product page preview" height={860}>
				<ShopProductPage />
			</PreviewFrame>
		</Block>
	);
}

export function ShopCartBlocks() {
	return (
		<Block
			title="Cart"
			description="Change the quantity, or try the code WELCOME10."
			source="ShopCartPage"
			devices
		>
			<PreviewFrame label="Cart preview" height={760}>
				<ShopCartPage />
			</PreviewFrame>
		</Block>
	);
}

export function ShopCheckoutBlocks() {
	return (
		<Block
			title="Checkout"
			description="Contact, address and delivery. The payment itself happens on the page of your payment provider."
			source="ShopCheckoutPage"
			devices
		>
			<PreviewFrame label="Checkout preview" height={860}>
				<ShopCheckoutPage />
			</PreviewFrame>
		</Block>
	);
}
