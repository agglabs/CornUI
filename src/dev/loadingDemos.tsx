import { useEffect, useState } from "react";
import { Button } from "../components/Button";
import {
	LoadingScreen,
	type LoadingScreenProps,
} from "../components/LoadingScreen";

type Variant = NonNullable<LoadingScreenProps["variant"]>;

/** Logo Platform: pełny napis i sam znak. */
const wordmark = (
	<svg viewBox="0 0 1637 340" fill="currentColor" aria-hidden="true">
		<rect y="141.749" width="113.333" height="99.1253" />
		<rect x="56.6665" y="42.624" width="113.333" height="99.1253" />
		<rect x="170" y="198.251" width="113.333" height="99.1253" />
		<rect x="226.667" y="99.1254" width="113.333" height="99.1253" />
		<rect x="170" width="113.333" height="99.1253" />
		<rect x="56.6665" y="240.874" width="113.333" height="99.1253" />
		<path d="M449 315V99H488.9V124.2C493.1 115.6 499 108.7 506.6 103.5C514.4 98.3 525.1 95.7 538.7 95.7C549.5 95.7 559.5 97.9 568.7 102.3C578.1 106.5 586.3 112.4 593.3 120C600.3 127.4 605.8 136.1 609.8 146.1C613.8 155.9 615.8 166.4 615.8 177.6C615.8 192.6 612.3 206.3 605.3 218.7C598.5 230.9 589.3 240.7 577.7 248.1C566.1 255.3 553.1 258.9 538.7 258.9C525.3 258.9 514.8 256.5 507.2 251.7C499.6 246.7 493.7 240.1 489.5 231.9V315H449ZM532.1 222.3C540.7 222.3 548.2 220.2 554.6 216C561.2 211.8 566.3 206.3 569.9 199.5C573.5 192.5 575.3 185.1 575.3 177.3C575.3 169.1 573.5 161.6 569.9 154.8C566.3 148 561.2 142.6 554.6 138.6C548.2 134.4 540.7 132.3 532.1 132.3C523.3 132.3 515.6 134.4 509 138.6C502.4 142.8 497.3 148.3 493.7 155.1C490.1 161.9 488.3 169.4 488.3 177.6C488.3 185.6 490.1 193 493.7 199.8C497.3 206.6 502.4 212.1 509 216.3C515.6 220.3 523.3 222.3 532.1 222.3ZM633.863 255V36H674.363V255H633.863ZM769.416 258.9C755.216 258.9 742.216 255.3 730.416 248.1C718.816 240.7 709.516 230.9 702.516 218.7C695.716 206.3 692.316 192.6 692.316 177.6C692.316 166.4 694.316 155.9 698.316 146.1C702.316 136.1 707.816 127.4 714.816 120C721.816 112.4 729.916 106.5 739.116 102.3C748.516 97.9 758.616 95.7 769.416 95.7C783.016 95.7 793.616 98.3 801.216 103.5C808.816 108.5 814.716 115.2 818.916 123.6V99H859.116V255H819.816V229.5C815.616 238.3 809.616 245.4 801.816 250.8C794.216 256.2 783.416 258.9 769.416 258.9ZM776.016 222.3C785.016 222.3 792.716 220.3 799.116 216.3C805.716 212.1 810.816 206.6 814.416 199.8C818.016 193 819.816 185.6 819.816 177.6C819.816 169.4 818.016 161.9 814.416 155.1C810.816 148.3 805.716 142.8 799.116 138.6C792.716 134.4 785.016 132.3 776.016 132.3C767.416 132.3 759.816 134.4 753.216 138.6C746.816 142.6 741.816 148 738.216 154.8C734.616 161.6 732.816 169.1 732.816 177.3C732.816 185.1 734.616 192.5 738.216 199.5C741.816 206.3 746.816 211.8 753.216 216C759.816 220.2 767.416 222.3 776.016 222.3ZM942.28 255C926.88 255 915.08 251.2 906.88 243.6C898.68 236 894.58 223.7 894.58 206.7V133.5H872.68V99H894.58V67.5L935.08 63.3V99H968.08V133.5H935.08V204.6C935.08 214.2 939.28 219 947.68 219H964.48V255H942.28ZM995.947 255V133.5H974.047V99H995.947V88.5C995.947 72.7 1000.65 60 1010.05 50.4C1019.45 40.8 1032.05 36 1047.85 36H1064.65V70.5H1054.15C1042.35 70.5 1036.45 76.7 1036.45 89.1V99H1068.25V133.5H1036.45V255H995.947ZM1151.3 258.9C1135.3 258.9 1121 255.2 1108.4 247.8C1095.8 240.4 1085.9 230.6 1078.7 218.4C1071.7 206 1068.2 192.3 1068.2 177.3C1068.2 162.3 1071.7 148.6 1078.7 136.2C1085.9 123.8 1095.8 113.9 1108.4 106.5C1121 99.1 1135.3 95.4 1151.3 95.4C1167.5 95.4 1181.8 99.1 1194.2 106.5C1206.8 113.9 1216.6 123.8 1223.6 136.2C1230.8 148.6 1234.4 162.3 1234.4 177.3C1234.4 192.3 1230.8 206 1223.6 218.4C1216.6 230.6 1206.8 240.4 1194.2 247.8C1181.8 255.2 1167.5 258.9 1151.3 258.9ZM1151.3 222C1159.9 222 1167.4 220 1173.8 216C1180.2 211.8 1185.1 206.3 1188.5 199.5C1192.1 192.7 1193.9 185.3 1193.9 177.3C1193.9 169.1 1192.1 161.6 1188.5 154.8C1185.1 148 1180.2 142.6 1173.8 138.6C1167.4 134.4 1159.9 132.3 1151.3 132.3C1142.7 132.3 1135.2 134.4 1128.8 138.6C1122.4 142.6 1117.4 148 1113.8 154.8C1110.4 161.6 1108.7 169.1 1108.7 177.3C1108.7 185.3 1110.4 192.7 1113.8 199.5C1117.4 206.3 1122.4 211.8 1128.8 216C1135.2 220 1142.7 222 1151.3 222ZM1252.32 255V99H1291.62V128.7C1294.22 117.5 1299.52 109 1307.52 103.2C1315.52 97.2 1326.32 94.6 1339.92 95.4V133.5H1334.22C1322.62 133.5 1312.82 137.2 1304.82 144.6C1296.82 152 1292.82 162.2 1292.82 175.2V255H1252.32ZM1353.39 255V99H1393.29V121.8C1401.49 104.2 1417.39 95.4 1440.99 95.4C1451.99 95.4 1461.89 98 1470.69 103.2C1479.49 108.2 1486.49 115.4 1491.69 124.8C1496.89 115.4 1503.49 108.2 1511.49 103.2C1519.69 98 1530.69 95.4 1544.49 95.4C1555.69 95.4 1565.79 98 1574.79 103.2C1583.79 108.4 1590.89 115.8 1596.09 125.4C1601.29 135 1603.89 146.4 1603.89 159.6V255H1563.39V169.5C1563.39 155.9 1560.49 146.1 1554.69 140.1C1548.89 133.9 1541.39 130.8 1532.19 130.8C1522.79 130.8 1515.09 133.5 1509.09 138.9C1503.29 144.3 1500.39 154.5 1500.39 169.5V255H1459.89V169.5C1459.89 155.9 1456.79 146.1 1450.59 140.1C1444.39 133.9 1436.29 130.8 1426.29 130.8C1417.69 130.8 1410.09 133.9 1403.49 140.1C1397.09 146.1 1393.89 155.9 1393.89 169.5V255H1353.39Z" />
	</svg>
);
const mark = (
	<svg viewBox="0 0 340 340" fill="currentColor" aria-hidden="true">
		<rect y="141.749" width="113.333" height="99.1253" />
		<rect x="56.6665" y="42.624" width="113.333" height="99.1253" />
		<rect x="170" y="198.251" width="113.333" height="99.1253" />
		<rect x="226.667" y="99.1254" width="113.333" height="99.1253" />
		<rect x="170" width="113.333" height="99.1253" />
		<rect x="56.6665" y="240.874" width="113.333" height="99.1253" />
	</svg>
);

interface Example extends Pick<LoadingScreenProps, "logo"> {
	variant: Variant;
	name: string;
	label?: string;
	progress?: boolean;
}

const examples: Example[] = [
	{
		variant: "fill",
		name: "fill, value",
		logo: wordmark,
		progress: true,
	},
	{ variant: "fill", name: "fill", logo: wordmark },
	{
		variant: "fill",
		name: "fill, small logo, value",
		logo: mark,
		progress: true,
	},
	{ variant: "fill", name: "fill, small logo", logo: mark },
	{
		variant: "underline",
		name: "underline, value",
		logo: wordmark,
		progress: true,
	},
	{ variant: "underline", name: "underline, small logo", logo: mark },
	{
		variant: "edge",
		name: "edge, value",
		logo: wordmark,
		progress: true,
	},
	{ variant: "edge", name: "edge, small logo", logo: mark },
	{ variant: "radar", name: "radar", logo: mark, label: "Connecting" },
	{ variant: "orbit", name: "orbit", logo: mark, label: "Signing you in" },
	{
		variant: "line",
		name: "line, value",
		logo: mark,
		label: "Loading",
		progress: true,
	},
	{ variant: "pixels", name: "pixels", label: "Preparing your workspace" },
	{
		variant: "counter",
		name: "counter, value",
		logo: mark,
		label: "Loading",
		progress: true,
	},
];

const propsOf = (
	{ variant, logo, label, progress }: Example,
	value: number,
) => ({
	variant,
	logo,
	label,
	showLabel: label !== undefined,
	value: progress ? value : undefined,
});

/** Udawany postęp, który po dojściu do końca zaczyna od nowa. */
function useFakeProgress() {
	const [value, setValue] = useState(0);
	useEffect(() => {
		const timer = setInterval(
			() => setValue((old) => (old >= 100 ? 0 : Math.min(100, old + 4))),
			160,
		);
		return () => clearInterval(timer);
	}, []);
	return value;
}

export function LoadingScreenDemo() {
	const value = useFakeProgress();
	const [current, setCurrent] = useState(examples[0]);
	const [open, setOpen] = useState(false);

	useEffect(() => {
		if (!open) return;
		const close = () => setOpen(false);
		const timer = setTimeout(close, 4000);
		window.addEventListener("keydown", close);
		return () => {
			clearTimeout(timer);
			window.removeEventListener("keydown", close);
		};
	}, [open]);

	return (
		<>
			<div className="grid grid-cols-1 gap-6 md:grid-cols-2">
				{examples.map((item) => (
					<div key={item.name}>
						<div className="relative h-80 overflow-hidden rounded-panel border border-border">
							<LoadingScreen
								fullScreen={false}
								{...propsOf(item, value)}
							/>
						</div>
						<div className="mt-3 flex items-center justify-between px-2">
							<span className="font-mono text-xs text-muted-foreground">
								{item.name}
							</span>
							<Button
								size="sm"
								variant="secondary"
								onClick={() => {
									setCurrent(item);
									setOpen(true);
								}}
							>
								Full screen
							</Button>
						</div>
					</div>
				))}
			</div>
			<LoadingScreen open={open} {...propsOf(current, value)} />
		</>
	);
}
