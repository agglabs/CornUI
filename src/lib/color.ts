/** Składowe od 0 do 255, `a` od 0 do 1. */
export interface Rgba {
	r: number;
	g: number;
	b: number;
	a: number;
}

/** `h` od 0 do 360, reszta od 0 do 1. */
export interface Hsva {
	h: number;
	s: number;
	v: number;
	a: number;
}

const clamp = (value: number, max = 1) => Math.min(max, Math.max(0, value));

/** Kolor z `#rgb`, `#rrggbb` albo `#rrggbbaa`, także bez `#`. `null`, gdy to nie kolor. */
export function parseHex(text: string): Rgba | null {
	let hex = text.trim().replace(/^#/, "");
	if (!/^[\da-f]+$/i.test(hex)) return null;
	if (hex.length === 3 || hex.length === 4)
		hex = [...hex].map((digit) => digit + digit).join("");
	if (hex.length !== 6 && hex.length !== 8) return null;
	const part = (index: number) =>
		parseInt(hex.slice(index * 2, index * 2 + 2), 16);
	return {
		r: part(0),
		g: part(1),
		b: part(2),
		a: hex.length === 8 ? part(3) / 255 : 1,
	};
}

/** `#rrggbb`, a przy przezroczystości `#rrggbbaa`. */
export function toHex({ r, g, b, a }: Rgba): string {
	const parts = a < 1 ? [r, g, b, a * 255] : [r, g, b];
	return `#${parts
		.map((part) =>
			Math.round(clamp(part, 255)).toString(16).padStart(2, "0"),
		)
		.join("")}`;
}

export function toHsva({ r, g, b, a }: Rgba): Hsva {
	const max = Math.max(r, g, b);
	const range = max - Math.min(r, g, b);
	let h = 0;
	if (range > 0) {
		if (max === r) h = ((g - b) / range + 6) % 6;
		else if (max === g) h = (b - r) / range + 2;
		else h = (r - g) / range + 4;
	}
	return { h: h * 60, s: max ? range / max : 0, v: max / 255, a };
}

export function fromHsva({ h, s, v, a }: Hsva): Rgba {
	const part = (offset: number) => {
		const k = (offset + h / 60) % 6;
		return 255 * v * (1 - s * clamp(Math.min(k, 4 - k)));
	};
	return { r: part(5), g: part(3), b: part(1), a };
}

const toLinear = (part: number) => {
	const value = part / 255;
	return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
};
const fromLinear = (value: number) =>
	255 *
	(value <= 0.0031308 ? value * 12.92 : 1.055 * value ** (1 / 2.4) - 0.055);

const luminance = ({ r, g, b }: Rgba) =>
	0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);

/** Kontrast od 1 do 21. Zwykły tekst potrzebuje co najmniej 4.5. */
export function getContrast(first: string, second: string): number {
	const [low, high] = [first, second]
		.map((color) => luminance(parseHex(color) ?? BLACK))
		.sort((a, b) => a - b);
	return (high + 0.05) / (low + 0.05);
}

export const BLACK: Rgba = { r: 0, g: 0, b: 0, a: 1 };

/** Biały albo czarny: ten, który lepiej widać na tym kolorze. */
export const readableOn = (color: string) =>
	getContrast(color, "#ffffff") >= getContrast(color, "#000000")
		? "#ffffff"
		: "#000000";

export type ColorFormat = "hex" | "rgb" | "hsl" | "cmyk";

/** Zapis koloru do skopiowania. CMYK jest przybliżony, bo druk zależy od papieru i farb. */
export function formatColor(color: string, format: ColorFormat): string {
	const rgb = parseHex(color) ?? BLACK;
	const percent = (value: number) => Math.round(value * 100);
	if (format === "hex") return toHex(rgb).toUpperCase();
	if (format === "rgb") return [rgb.r, rgb.g, rgb.b].join(" ");
	const { h, s, v } = toHsva(rgb);
	if (format === "hsl") {
		const l = v * (1 - s / 2);
		const saturation =
			l === 0 || l === 1 ? 0 : (v - l) / Math.min(l, 1 - l);
		return `${Math.round(h) % 360} ${percent(saturation)}% ${percent(l)}%`;
	}
	const ink = (part: number) => (v === 0 ? 0 : percent(1 - part / 255 / v));
	return [ink(rgb.r), ink(rgb.g), ink(rgb.b), percent(1 - v)].join(" ");
}

/** OKLab: równe kroki wyglądają tu na równe. */
function toOklab({ r, g, b }: Rgba): [number, number, number] {
	const [R, G, B] = [toLinear(r), toLinear(g), toLinear(b)];
	const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
	const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
	const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
	return [
		0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
		1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
		0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
	];
}

function fromOklab(L: number, A: number, B: number) {
	const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3;
	const m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3;
	const s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
	return [
		4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
		-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
		-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
	];
}

const SHADES: [name: string, lightness: number][] = [
	["50", 0.975],
	["100", 0.94],
	["200", 0.88],
	["300", 0.8],
	["400", 0.71],
	["500", 0.62],
	["600", 0.53],
	["700", 0.45],
	["800", 0.36],
	["900", 0.28],
	["950", 0.2],
];

/** Odcienie koloru od najjaśniejszego (50) do najciemniejszego (950). Sam kolor jest jednym z nich. */
export function getShades(color: string): { name: string; value: string }[] {
	const base = parseHex(color) ?? BLACK;
	const [lightness, a, b] = toOklab(base);
	const nearest = SHADES.reduce((best, shade) =>
		Math.abs(shade[1] - lightness) < Math.abs(best[1] - lightness)
			? shade
			: best,
	);
	return SHADES.map((shade) => {
		const [name, target] = shade;
		if (shade === nearest) return { name, value: toHex({ ...base, a: 1 }) };
		// Jasne i ciemne odcienie są mniej nasycone, a poza zakresem ekranu jeszcze mniej.
		let strength = 1 - Math.abs(target - lightness) * 0.8;
		let rgb = fromOklab(target, a * strength, b * strength);
		while (
			strength > 0 &&
			rgb.some((part) => part < -0.001 || part > 1.001)
		) {
			strength = Math.max(0, strength - 0.02);
			rgb = fromOklab(target, a * strength, b * strength);
		}
		const [red, green, blue] = rgb.map((part) => fromLinear(clamp(part)));
		return { name, value: toHex({ r: red, g: green, b: blue, a: 1 }) };
	});
}
