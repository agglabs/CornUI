import { getShades } from "../../lib/color";
import { ColorPalette, type PaletteColor } from "../../components/ColorPalette";
import { Block } from "./Block";

const primary: PaletteColor[] = [
	{ name: "Carbon", value: "#131211", description: "Backgrounds", share: 5 },
	{ name: "Paper", value: "#fafafa", description: "Text and logo", share: 3 },
	{ name: "Ash", value: "#a1a1a1", description: "Quiet text", share: 2 },
	{ name: "Signal", value: "#c43a31", description: "Warnings", share: 1 },
];

/** Cała sekcja o kolorach do brand guidelines. */
export function BrandGuidelines() {
	return (
		<section className="@container w-full space-y-20">
			<div className="grid gap-x-10 gap-y-6 @3xl:grid-cols-2">
				<h2 className="text-4xl font-medium tracking-tight text-balance @3xl:text-5xl">
					Color
				</h2>
				<p className="max-w-lg text-pretty text-muted-foreground">
					Most of what we make is dark and quiet. White carries the
					message, and red appears only when something needs
					attention. Click a code to copy it.
				</p>
			</div>
			<ColorPalette
				layout="columns"
				colors={primary}
				formats={["hex", "rgb", "cmyk"]}
			/>
			<div>
				<h3 className="text-xl font-medium">Shades</h3>
				<div className="mt-6 space-y-8">
					<ColorPalette
						layout="scale"
						colors={getShades("#8a8580")}
					/>
					<ColorPalette
						layout="scale"
						colors={getShades("#c43a31")}
					/>
				</div>
			</div>
			<div>
				<h3 className="text-xl font-medium">Text on color</h3>
				<p className="mt-2 text-muted-foreground">
					Use pairs marked AA or AAA for reading.
				</p>
				<ColorPalette
					colors={primary}
					formats={["hex"]}
					contrast
					className="mt-6"
				/>
			</div>
		</section>
	);
}

export function BrandBlocks() {
	return (
		<Block
			title="Color page"
			description="Main colors by how much they are used, their shades and readable pairs."
			source="BrandGuidelines"
			devices
		>
			<div className="rounded-panel border border-border p-5 sm:p-10">
				<BrandGuidelines />
			</div>
		</Block>
	);
}
