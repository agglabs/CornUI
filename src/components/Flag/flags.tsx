import { type ReactNode } from "react";

/** Prostokąt w jednym kolorze. */
const box = (x: number, y: number, w: number, h: number, fill: string) => (
	<rect x={x} y={y} width={w} height={h} fill={fill} />
);

/** Trzy pasy, poziome albo pionowe. */
const rows = (a: string, b: string, c: string) => (
	<>
		{box(0, 0, 24, 8, a)}
		{box(0, 8, 24, 8, b)}
		{box(0, 16, 24, 8, c)}
	</>
);
const columns = (a: string, b: string, c: string) => (
	<>
		{box(0, 0, 8, 24, a)}
		{box(8, 0, 8, 24, b)}
		{box(16, 0, 8, 24, c)}
	</>
);

/** Czerwone pasy na białym tle. */
const stripes = (color: string) => (
	<>
		{box(0, 0, 24, 24, "#fff")}
		<path
			d="M0 1.7h24M0 5.1h24M0 8.6h24M0 12h24M0 15.4h24M0 18.9h24M0 22.3h24"
			stroke={color}
			strokeWidth="1.75"
		/>
	</>
);

/** Krzyż brytyjski w kwadracie 24 × 24. */
const union = (
	<>
		{box(0, 0, 24, 24, "#012169")}
		<path d="m0 0 24 24M24 0 0 24" stroke="#fff" strokeWidth="4.6" />
		<path d="m0 0 24 24M24 0 0 24" stroke="#c8102e" strokeWidth="1.7" />
		<path d="M12 0v24M0 12h24" stroke="#fff" strokeWidth="7.4" />
		<path d="M12 0v24M0 12h24" stroke="#c8102e" strokeWidth="4.4" />
	</>
);

/** Pięcioramienna gwiazda. */
function star(x: number, y: number, r: number, fill: string) {
	const points = Array.from({ length: 10 }, (_, i) => {
		const angle = (i * Math.PI) / 5 - Math.PI / 2;
		const size = i % 2 ? r * 0.4 : r;
		return `${(x + size * Math.cos(angle)).toFixed(2)},${(y + size * Math.sin(angle)).toFixed(2)}`;
	});
	return <polygon key={`${x} ${y}`} points={points.join(" ")} fill={fill} />;
}

/** Półksiężyc: koło z wyciętym drugim kołem. */
const moon = (x: number, y: number, r: number, fill: string, cut: string) => (
	<>
		<circle cx={x} cy={y} r={r} fill={fill} />
		<circle cx={x + r * 0.42} cy={y} r={r * 0.84} fill={cut} />
	</>
);

/** Uproszczone flagi, czytelne już przy 16 px. */
const drawings = {
	au: (
		<>
			{box(0, 0, 24, 24, "#012169")}
			<g transform="scale(.5)">{union}</g>
			{star(7, 18, 2.6, "#fff")}
			{star(17.5, 5.5, 1.5, "#fff")}
			{star(20.5, 10, 1.4, "#fff")}
			{star(14.8, 11.5, 1.4, "#fff")}
			{star(17.5, 18, 1.7, "#fff")}
		</>
	),
	br: (
		<>
			{box(0, 0, 24, 24, "#009739")}
			<path d="M12 3.5 22 12l-10 8.5L2 12Z" fill="#fedd00" />
			<circle cx="12" cy="12" r="4.3" fill="#012169" />
			<path
				d="M7.9 11.2c3-.5 5.8.2 8.1 2.1"
				fill="none"
				stroke="#fff"
				strokeWidth="1"
			/>
		</>
	),
	ca: (
		<>
			{columns("#d52b1e", "#fff", "#d52b1e")}
			{box(6, 0, 12, 24, "#fff")}
			<path
				d="m12 6 1.3 2.4 1.4-.7-.5 3 1.5-1.4.4 1 1.7-.2-.8 1.8.8.6-3 2.3.3 1-2.7-.4V18h-.8v-2.6l-2.7.4.3-1-3-2.3.8-.6-.8-1.8 1.7.2.4-1 1.5 1.4-.5-3 1.4.7Z"
				fill="#d52b1e"
			/>
		</>
	),
	de: rows("#000", "#d00", "#ffce00"),
	es: (
		<>
			{box(0, 0, 24, 24, "#aa151b")}
			{box(0, 6, 24, 12, "#f1bf00")}
			{box(6.5, 9.5, 3.5, 5, "#aa151b")}
		</>
	),
	fr: columns("#002654", "#fff", "#ce1126"),
	gb: union,
	hk: (
		<>
			{box(0, 0, 24, 24, "#de2910")}
			{[0, 72, 144, 216, 288].map((angle) => (
				<path
					key={angle}
					d="M12 11.3c-2.6-1.2-2.8-4.5-.3-6.3 2.2 1.6 1.9 3.3.9 4.3-.5.6-.7 1.2-.6 2Z"
					fill="#fff"
					transform={`rotate(${angle} 12 12)`}
				/>
			))}
		</>
	),
	id: (
		<>
			{box(0, 0, 24, 12, "#ce1126")}
			{box(0, 12, 24, 12, "#fff")}
		</>
	),
	ie: columns("#169b62", "#fff", "#ff883e"),
	in: (
		<>
			{rows("#f93", "#fff", "#138808")}
			<circle
				cx="12"
				cy="12"
				r="2.7"
				fill="none"
				stroke="#000080"
				strokeWidth="1"
			/>
			<circle cx="12" cy="12" r=".8" fill="#000080" />
		</>
	),
	jp: (
		<>
			{box(0, 0, 24, 24, "#fff")}
			<circle cx="12" cy="12" r="6" fill="#bc002d" />
		</>
	),
	kr: (
		<>
			{box(0, 0, 24, 24, "#fff")}
			<g transform="rotate(34 12 12)">
				<circle cx="12" cy="12" r="5" fill="#0047a0" />
				<path
					d="M7 12a5 5 0 0 1 10 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 0-5 0Z"
					fill="#cd2e3a"
				/>
			</g>
			<path
				d="m3.6 8.2 2.6-3.7M5 9.2l2.6-3.7M16.4 18.5l2.6-3.7M17.8 19.5l2.6-3.7M16.4 5.5 19 9.2M17.8 4.5l2.6 3.7M3.6 15.8l2.6 3.7M5 14.8l2.6 3.7"
				stroke="#000"
				strokeWidth="1"
			/>
		</>
	),
	my: (
		<>
			{stripes("#c00")}
			{box(0, 0, 14, 12.9, "#010066")}
			{moon(6.8, 7.4, 3.3, "#fc0", "#010066")}
			{star(10.4, 7.4, 2.1, "#fc0")}
		</>
	),
	pl: (
		<>
			{box(0, 0, 24, 12, "#fff")}
			{box(0, 12, 24, 12, "#dc143c")}
		</>
	),
	se: (
		<>
			{box(0, 0, 24, 24, "#006aa7")}
			<path d="M9 0v24M0 12h24" stroke="#fecc00" strokeWidth="4.4" />
		</>
	),
	sg: (
		<>
			{box(0, 0, 24, 12, "#ed2939")}
			{box(0, 12, 24, 12, "#fff")}
			{moon(8, 6.5, 3.6, "#fff", "#ed2939")}
			{[
				[12.8, 3.8],
				[15.2, 5.6],
				[14.3, 8.5],
				[11.3, 8.5],
				[10.4, 5.6],
			].map(([x, y]) => star(x, y, 1.1, "#fff"))}
		</>
	),
	us: (
		<>
			{stripes("#b22234")}
			{box(0, 0, 13, 10.3, "#3c3b6e")}
			{[
				[4, 6.5],
				[7.5, 3.5],
				[7.5, 7.5],
				[11, 5.5],
			].map(([x, y]) => star(x, y, 1.3, "#fff"))}
		</>
	),
} satisfies Record<string, ReactNode>;

export type FlagCountry = keyof typeof drawings;

export const flags: Record<FlagCountry, ReactNode> = drawings;
