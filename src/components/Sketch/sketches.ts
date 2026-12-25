export interface SketchPaths {
	/** Zamknięty kształt. Dostaje kontur i kreskowanie. */
	shape: string;
	/** Zamknięte otwory w kształcie: bez kreskowania. */
	holes?: string;
	/** Same linie. */
	lines?: string;
	/** Szerokość rysunku. Domyślnie 120. */
	width?: number;
}

const circle = (x: number, y: number, r: number) =>
	`M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`;

const four = (x: number) => ({
	shape: `M${x + 66} 16h20v54h18v18h-18v16h-20v-16h-50v-16Z`,
	holes: `M${x + 66} 42v28h-25Z`,
	lines: `M${x + 76} 16V104M${x + 16} 79H${x + 104}`,
});

/** Zero w kształcie stadionu, zmniejszone z każdej strony o `inset`. */
const zero = (x: number, inset: number) => {
	const r = 38 - inset;
	return `M${x} ${16 + inset}a${r} ${r} 0 0 1 ${r} ${r}v12a${r} ${r} 0 0 1 ${-2 * r} 0v-12a${r} ${r} 0 0 1 ${r} ${-r}Z`;
};

/** Rysunki na polu 120 × 120. Główny kształt mieści się między 16 a 104. */
export const sketches = {
	"not-found": {
		width: 316,
		shape: `${four(0).shape}${zero(158, 0)}${four(196).shape}`,
		holes: `${four(0).holes}${zero(158, 20)}${four(196).holes}`,
		lines: `${four(0).lines}${zero(158, 10)}${four(196).lines}`,
	},
	box: {
		shape: "M60 16 100 38V82L60 104 20 82V38Z",
		lines: "M20 38 60 60 100 38M60 60V104M40 27 80 49V64",
	},
	search: {
		shape: `${circle(52, 52, 36)}M73 82 82 73 104 95 95 104Z`,
		holes: circle(52, 52, 26),
		lines: "M36 52A16 16 0 0 1 52 36",
	},
	folder: {
		shape: "M16 34a8 8 0 0 1 8-8h22l10 12h40a8 8 0 0 1 8 8v42a8 8 0 0 1-8 8H24a8 8 0 0 1-8-8Z",
		lines: "M16 54H104",
	},
	file: {
		shape: "M34 16h38l22 22v58a8 8 0 0 1-8 8H34a8 8 0 0 1-8-8V24a8 8 0 0 1 8-8Z",
		lines: "M72 16V38H94M40 54H80M40 68H80M40 82H64",
	},
	image: {
		shape: "M24 24h72a8 8 0 0 1 8 8v56a8 8 0 0 1-8 8H24a8 8 0 0 1-8-8V32a8 8 0 0 1 8-8Z",
		holes: circle(40, 46, 8),
		lines: "M16 84 44 62 62 76 82 56 104 76",
	},
	camera: {
		shape: "M26 36h16l7-12h22l7 12h16a10 10 0 0 1 10 10v40a10 10 0 0 1-10 10H26a10 10 0 0 1-10-10V46a10 10 0 0 1 10-10Z",
		holes: circle(60, 66, 21),
		lines: `${circle(60, 66, 12)}M86 48H94`,
	},
	drone: {
		shape: `${[31, 89].map((x) => [31, 89].map((y) => circle(x, y, 15)).join("")).join("")}M52 44h16a8 8 0 0 1 8 8v16a8 8 0 0 1-8 8H52a8 8 0 0 1-8-8V52a8 8 0 0 1 8-8Z`,
		holes: circle(60, 60, 7),
		lines: "M31 31 46 46M89 31 74 46M31 89 46 74M89 89 74 74",
	},
	chart: {
		shape: "M22 72h18v32H22ZM51 56h18v48H51ZM80 42h18v62H80Z",
		lines: `M16 104H104M31 54 60 36 89 20${circle(31, 54, 3)}${circle(60, 36, 3)}${circle(89, 20, 3)}`,
	},
	cart: {
		shape: `M32 34H104L94 74H42Z${circle(50, 95, 9)}${circle(86, 95, 9)}`,
		lines: "M16 20H28L42 74M56 34 60 74M80 34 77 74M37 54H99",
	},
	bell: {
		shape: "M60 20a28 28 0 0 1 28 28c0 20 6 28 12 36H20c6-8 12-16 12-36a28 28 0 0 1 28-28ZM48 92h24a12 12 0 0 1-24 0Z",
		lines: "M60 12V20M43 48A17 17 0 0 1 60 31",
	},
	user: {
		shape: `${circle(60, 38, 22)}M18 104a42 36 0 0 1 84 0Z`,
		lines: "M47 38A13 13 0 0 1 60 25",
	},
	lock: {
		shape: "M30 54h60a8 8 0 0 1 8 8v34a8 8 0 0 1-8 8H30a8 8 0 0 1-8-8V62a8 8 0 0 1 8-8ZM36 54V40a24 24 0 0 1 48 0V54H74V40a14 14 0 0 0-28 0V54Z",
		holes: circle(60, 74, 6),
		lines: "M60 80V91",
	},
	plug: {
		shape: "M34 40h52v18a26 26 0 0 1-52 0ZM43 16h9v24h-9ZM68 16h9v24h-9Z",
		lines: "M34 50H86M60 84V94A10 10 0 0 0 70 104H104",
	},
	trash: {
		shape: "M22 26H98V38H22ZM30 38H90L84 104H36Z",
		lines: "M46 26V16H74V26M48 52 50 90M60 52V90M72 52 70 90",
	},
	cookie: {
		shape: "M60 16a44 44 0 1 0 44 44 13 13 0 0 1-15-14 14 14 0 0 1-16-15 13 13 0 0 1-13-15Z",
		holes: [
			circle(41, 46, 6),
			circle(60, 68, 7),
			circle(35, 76, 5),
			circle(79, 82, 5),
			circle(56, 92, 3.5),
		].join(""),
	},
	/** Tylna część pierścienia chowa się za planetą. */
	planet: {
		shape: circle(60, 60, 28),
		holes: `${circle(50, 46, 5)}${circle(71, 51, 3.5)}`,
		lines: "M12.9 82A52 14 -25 0 0 107.1 38A52 14 -25 0 0 77.6 38.3M12.9 82A52 14 -25 0 1 32 59.5",
	},
} satisfies Record<string, SketchPaths>;
