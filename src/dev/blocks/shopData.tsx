import { type CartItem } from "../../components/CartList";
import { type GalleryImage } from "../../components/ProductGallery";
import {
	type ProductFilter,
	type ProductGridItem,
} from "../../components/ProductGrid";
import { type Review } from "../../components/Reviews";
import { type SpecGroup } from "../../components/SpecTable";
import { type VariantOption } from "../../components/VariantPicker";
import doorLock from "./images/door-lock.svg";
import inTheBox from "./images/in-the-box.svg";
import powerLink from "./images/power-link.svg";
import signalBell from "./images/signal-bell.svg";
import skyCamera from "./images/sky-camera.svg";
import skyDrone from "./images/sky-drone.svg";
import xr1 from "./images/xr-1.webp";

export const productHref = "#shop-product";

const picture = (src: string) => <img src={src} alt="" />;

/** Przykładowe produkty i ceny. */
export const products: ProductGridItem[] = [
	{
		id: "xr-1",
		name: "XR-1 Defense",
		description: "Glasses that show you more.",
		href: productHref,
		image: picture(xr1),
		price: 1299,
		badge: "Preorder",
		tags: { type: "Vision", use: ["Outdoor", "Work"] },
	},
	{
		id: "sky-camera",
		name: "Sky Camera",
		description: "Live picture from any place.",
		href: productHref,
		image: picture(skyCamera),
		price: 249,
		colors: [
			{ name: "Black", value: "#131211" },
			{ name: "White", value: "#fafafa" },
			{ name: "Sand", value: "#c9bda6" },
		],
		tags: { type: "Camera", use: ["Home", "Outdoor"] },
	},
	{
		id: "sky-drone",
		name: "Sky Drone",
		description: "Flies for 42 minutes.",
		href: productHref,
		image: picture(skyDrone),
		price: 799,
		was: 949,
		tags: { type: "Drone", use: ["Outdoor", "Work"] },
	},
	{
		id: "door-lock",
		name: "Door Lock",
		description: "Opens when you come home.",
		href: productHref,
		image: picture(doorLock),
		price: 189.9,
		badge: "New",
		tags: { type: "Smart home", use: "Home" },
	},
	{
		id: "power-link",
		name: "Power Link",
		description: "Turns any device on and off.",
		href: productHref,
		image: picture(powerLink),
		price: 39.9,
		from: true,
		tags: { type: "Smart home", use: ["Home", "Work"] },
	},
	{
		id: "signal-bell",
		name: "Signal Bell",
		description: "Hears the door, tells your phone.",
		href: productHref,
		image: picture(signalBell),
		price: 79,
		soldOut: true,
		tags: { type: "Smart home", use: "Home" },
	},
];

export const filters: ProductFilter[] = [
	{ id: "type", label: "Type" },
	{ id: "use", label: "Made for" },
];

export const cameraImages: GalleryImage[] = [
	{ src: skyCamera, alt: "Sky Camera from the front" },
	{ src: skyDrone, alt: "Sky Camera carried by a drone" },
	{ src: powerLink, alt: "The power cable" },
	{ src: inTheBox, alt: "The box" },
];

export const cameraColors: VariantOption[] = [
	{ value: "black", label: "Black", color: "#131211" },
	{ value: "white", label: "White", color: "#fafafa" },
	{ value: "sand", label: "Sand", color: "#c9bda6", soldOut: true },
];

export const cameraStorage: VariantOption[] = [
	{ value: "64", label: "64 GB" },
	{ value: "128", label: "128 GB" },
	{ value: "256", label: "256 GB" },
	{ value: "512", label: "512 GB", soldOut: true },
];

export const cartItems: CartItem[] = [
	{
		id: "sky-camera-black-128",
		name: "Sky Camera",
		variant: "Black, 128 GB",
		price: 249,
		quantity: 1,
		image: skyCamera,
		href: productHref,
	},
	{
		id: "power-link",
		name: "Power Link",
		price: 34.9,
		was: 39.9,
		quantity: 2,
		max: 5,
		image: powerLink,
		href: productHref,
	},
];

export const cameraSpecs: SpecGroup[] = [
	{
		title: "Picture",
		items: [
			{ label: "Resolution", value: "2560 × 1440" },
			{ label: "Frames per second", value: "30" },
			{ label: "View", value: "124°" },
		],
	},
	{
		title: "Connection",
		items: [
			{ label: "Wi-Fi", value: "2.4 and 5 GHz" },
			{ label: "Bluetooth", value: "5.3" },
			{ label: "Power", value: "USB-C, 10 W" },
		],
	},
	{
		title: "Body",
		items: [
			{ label: "Size", value: "62 × 62 × 38 mm" },
			{ label: "Weight", value: "96 g" },
			{ label: "Works from", value: "−20 to 45 °C" },
		],
	},
];

/** Wymyślone opinie, tylko do pokazania wyglądu. */
export const reviews: Review[] = [
	{
		id: "1",
		author: "Example customer A",
		rating: 5,
		date: "2026-12-14",
		title: "Picture is very clear",
		text: "I put it by the gate. Faces are easy to see, also at night.",
		verified: true,
	},
	{
		id: "2",
		author: "Example customer B",
		rating: 4,
		date: "2026-12-02",
		title: "Easy to start",
		text: "It took five minutes from opening the box to the first picture. The cable could be longer.",
		verified: true,
		reply: "Thank you. A 3 m cable is coming in February.",
	},
	{
		id: "3",
		author: "Example customer C",
		rating: 5,
		date: "2026-11-21",
		text: "Works in the cold, no breaks in three weeks.",
	},
	{
		id: "4",
		author: "Example customer D",
		rating: 3,
		date: "2026-11-09",
		title: "Good, but only one color was left",
		text: "The camera does what it should. I wanted the sand one.",
		verified: true,
	},
];
