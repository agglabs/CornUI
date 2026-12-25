import { useState } from "react";
import { getShades } from "../lib/color";
import { ColorPalette, type PaletteColor } from "../components/ColorPalette";
import { ColorPicker } from "../components/ColorPicker";
import { ColorSwatches } from "../components/ColorSwatches";
import { Example } from "./Example";

const saved = [
	"#fafafa",
	"#a1a1a1",
	"#292827",
	"#c43a31",
	"#d9a441",
	"#5f7f6b",
];

export function ColorPickerDemo() {
	const [color, setColor] = useState("#c43a31");
	return (
		<div className="space-y-14">
			<Example title="In a field">
				<div className="flex flex-wrap items-start gap-6">
					<ColorPicker
						label="Accent"
						hint="Click the circle or type a code"
						value={color}
						onValueChange={setColor}
						swatches={saved}
					/>
					<ColorPicker
						label="Overlay"
						hint="With opacity"
						alpha
						defaultValue="#13121199"
					/>
					<ColorPicker
						label="Locked"
						defaultValue="#a1a1a1"
						disabled
					/>
				</div>
			</Example>
			<Example title="Always open">
				<div className="flex flex-wrap items-start gap-6">
					<ColorPicker
						inline
						aria-label="Accent"
						value={color}
						onValueChange={setColor}
						swatches={saved}
					/>
					<div
						className="h-40 min-w-56 flex-1 rounded-panel border border-border"
						style={{ background: color }}
					/>
				</div>
			</Example>
			<Example title="Sizes">
				<div className="flex flex-wrap items-center gap-6">
					<ColorPicker
						aria-label="Small"
						size="sm"
						defaultValue="#d9a441"
					/>
					<ColorPicker aria-label="Medium" defaultValue="#d9a441" />
					<ColorPicker
						aria-label="Large"
						size="lg"
						defaultValue="#d9a441"
					/>
				</div>
			</Example>
		</div>
	);
}

const finishes = [
	{ value: "#131211", name: "Carbon" },
	{ value: "#6e6a66", name: "Graphite" },
	{ value: "#d8d4ce", name: "Sand" },
	{ value: "#fafafa", name: "Paper" },
	{ value: "#c43a31", name: "Signal" },
	{ value: "#5f7f6b", name: "Moss" },
];

const paletteColors = ["#8a8580", "#c43a31", "#d9a441", "#5f7f6b"].flatMap(
	(color) => getShades(color).map((shade) => shade.value),
);

export function ColorSwatchesDemo() {
	const [finish, setFinish] = useState("#131211");
	const [tag, setTag] = useState("#c43a31");
	const [shade, setShade] = useState("");
	const name = finishes.find(({ value }) => value === finish)?.name;
	return (
		<div className="space-y-14">
			<Example title="Next to each other">
				<ColorSwatches
					label={`Finish: ${name}`}
					colors={finishes}
					value={finish}
					onValueChange={setFinish}
				/>
			</Example>
			<Example title="With your own color">
				<ColorSwatches
					label="Tag color"
					hint="The last circle opens a color picker"
					colors={finishes.slice(1)}
					value={tag}
					onValueChange={setTag}
					custom
				/>
			</Example>
			<Example title="Palette">
				<ColorSwatches
					aria-label="Palette"
					variant="grid"
					columns={11}
					colors={paletteColors}
					value={shade}
					onValueChange={setShade}
					hint={shade ? shade.toUpperCase() : "Choose a shade"}
					className="max-w-xl"
				/>
			</Example>
			<Example title="Sizes and disabled">
				<div className="grid gap-6">
					<ColorSwatches
						aria-label="Small"
						size="sm"
						colors={finishes}
						defaultValue="#d8d4ce"
					/>
					<ColorSwatches
						aria-label="Large"
						size="lg"
						colors={finishes}
						defaultValue="#d8d4ce"
					/>
					<ColorSwatches
						aria-label="Disabled"
						disabled
						colors={finishes}
						defaultValue="#d8d4ce"
					/>
				</div>
			</Example>
		</div>
	);
}

const brandColors: PaletteColor[] = [
	{
		name: "Carbon",
		value: "#131211",
		description: "Backgrounds",
		share: 5,
	},
	{ name: "Paper", value: "#fafafa", description: "Text", share: 3 },
	{ name: "Ash", value: "#a1a1a1", description: "Quiet text", share: 2 },
	{ name: "Signal", value: "#c43a31", description: "Errors only", share: 1 },
];

export function ColorPaletteDemo() {
	const [base, setBase] = useState("#c43a31");
	return (
		<div className="space-y-14">
			<Example title="Cards">
				<ColorPalette
					colors={brandColors}
					formats={["hex", "rgb", "cmyk"]}
					contrast
				/>
			</Example>
			<Example title="Columns, wider means used more">
				<ColorPalette layout="columns" colors={brandColors} />
			</Example>
			<Example title="Shades made from one color">
				<ColorPicker
					aria-label="Base color"
					value={base}
					onValueChange={setBase}
					className="mb-6"
				/>
				<ColorPalette layout="scale" colors={getShades(base)} />
			</Example>
		</div>
	);
}
