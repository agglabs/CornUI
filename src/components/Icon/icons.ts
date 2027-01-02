/**
 * Wszystkie ikony, narysowane dla cornUI na siatce 24×24.
 * Ich znak rozpoznawczy to cienki kontur i jeden pełny element.
 * Zmiana rysunku zmienia ikonę wszędzie, a nowy wpis dodaje nową ikonę.
 */
export interface IconDrawing {
	/** Zamknięty kształt. W `outline` ma kontur, a w `fill` jest pełny. */
	body?: string;
	/** Kontur w `outline`, gdy ma być inny niż kształt, np. z przerwą na koła. */
	outline?: string;
	/** Linie poza kształtem, takie same w obu wersjach. */
	lines?: string;
	/** Linie na kształcie. W `fill` są z niego wycięte. */
	cut?: string;
	/** Linie wycięte w `fill`, gdy mają być inne niż w `outline`. */
	fillCut?: string;
	/** Pełny znak na kształcie. W `fill` jest z niego wycięty. */
	sign?: string;
	/** Pełny element obok kształtu, taki sam w obu wersjach. */
	solid?: string;
	/** Otwór w kształcie: kontur w `outline`, dziura w `fill`. */
	hole?: string;
}

export const circle = (x: number, y: number, r: number) =>
	`M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`;

export const box = (x: number, y: number, w: number, h: number, r: number) =>
	`M${x + r} ${y}h${w - r * 2}a${r} ${r} 0 0 1 ${r} ${r}v${h - r * 2}a${r} ${r} 0 0 1 ${-r} ${r}h${r * 2 - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${r * 2 - h}a${r} ${r} 0 0 1 ${r} ${-r}Z`;

const tile = box(3.5, 3.5, 17, 17, 4);
const disc = circle(12, 12, 8.5);
export const corners =
	"M4 9V7a3 3 0 0 1 3-3h2M15 4h2a3 3 0 0 1 3 3v2M20 15v2a3 3 0 0 1-3 3h-2M9 20H7a3 3 0 0 1-3-3v-2";
const tray = "M4 15v1.5A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5V15";

/** Sukces i błąd mają różne kształty, więc odróżnia je nie tylko kolor. */
const seal =
	"M19.95 15.29A3.9 3.9 0 0 1 15.29 19.95A3.9 3.9 0 0 1 8.71 19.95A3.9 3.9 0 0 1 4.05 15.29A3.9 3.9 0 0 1 4.05 8.71A3.9 3.9 0 0 1 8.71 4.05A3.9 3.9 0 0 1 15.29 4.05A3.9 3.9 0 0 1 19.95 8.71A3.9 3.9 0 0 1 19.95 15.29Z";
const octagon =
	"M21.33 14.17Q21.33 15.87 20.13 17.07L17.07 20.13Q15.87 21.33 14.17 21.33L9.83 21.33Q8.13 21.33 6.93 20.13L3.87 17.07Q2.67 15.87 2.67 14.17L2.67 9.83Q2.67 8.13 3.87 6.93L6.93 3.87Q8.13 2.67 9.83 2.67L14.17 2.67Q15.87 2.67 17.07 3.87L20.13 6.93Q21.33 8.13 21.33 9.83Z";

export const icons = {
	// Strzałki i znaki
	"arrow-right": { lines: "M5 12h13.5M13 6.5l5.5 5.5-5.5 5.5" },
	"arrow-up": { lines: "M12 20V4.5M4.75 11.75L12 4.5l7.25 7.25" },
	"arrow-up-right": { lines: "M7.5 16.5l9-9M9 7.5h7.5V15" },
	check: { lines: "M5 12.8l4.4 4.4L19 7.5" },
	"chevron-down": { lines: "M6.5 9.25l5.5 5.5 5.5-5.5" },
	"chevron-left": { lines: "M14.75 6.5L9.25 12l5.5 5.5" },
	"chevron-right": { lines: "M9.25 6.5l5.5 5.5-5.5 5.5" },
	"chevron-up": { lines: "M6.5 14.75L12 9.25l5.5 5.5" },
	chevrons: { lines: "M8 9.5l4-4 4 4M8 14.5l4 4 4-4" },
	exclamation: { lines: "M12 5.5v8M12 18.5h.01" },
	maximize: { lines: corners },
	menu: { lines: "M4.5 8.5h15M4.5 15.5h15" },
	minus: { lines: "M5.5 12h13" },
	pause: { body: box(6, 5, 4, 14, 1.5) + box(14, 5, 4, 14, 1.5) },
	play: {
		body: "M7.5 6.3v11.4a1.5 1.5 0 0 0 2.3 1.3l8.7-5.7a1.5 1.5 0 0 0 0-2.6L9.8 5a1.5 1.5 0 0 0-2.3 1.3Z",
	},
	plus: { lines: "M12 5.5v13M5.5 12h13" },
	x: { lines: "M6.5 6.5l11 11M17.5 6.5l-11 11" },
	// Stany
	alert: { body: tile, cut: "M12 7.8v4.7M12 15.9h.01" },
	applications: {
		// Okno aplikacji.
		body: box(3, 4.5, 18, 15, 3.5),
		cut: "M3 9.75h18",
		fillCut: "M1 9.75h22",
		sign:
			circle(6.6, 7.15, 1) + circle(9.6, 7.15, 1) + box(6.25, 12.5, 5, 4, 1.3),
	},
	asterisk: {
		body: tile,
		cut: "M12 7.8v8.4M8.4 9.9l7.2 4.2M15.6 9.9l-7.2 4.2",
	},
	"check-circle": { body: seal, cut: "M8.3 12.3l2.5 2.5 4.9-5.2" },
	info: { body: disc, cut: "M12 11.5v4.5M12 8h.01" },
	question: {
		body: disc,
		cut: "M9.6 9.6a2.4 2.4 0 1 1 3.7 2c-.8.5-1.3 1-1.3 1.8M12 16.4h.01",
	},
	warning: {
		body: "M10 4.6L2.9 16.9a2.3 2.3 0 0 0 2 3.4h14.2a2.3 2.3 0 0 0 2-3.4L14 4.6a2.3 2.3 0 0 0-4 0Z",
		cut: "M12 9.5v3.8M12 16.6h.01",
	},
	"x-circle": { body: octagon, cut: "M9.2 9.2l5.6 5.6M14.8 9.2l-5.6 5.6" },
	// Panel
	backup: {
		lines: "M4 4.75v4.5h4.5M4.5 9.25A8.25 8.25 0 1 1 3.75 12.5",
		solid: circle(12, 12, 2.75),
	},
	chart: {
		body: box(3.75, 11.5, 4.25, 9, 1.75) + box(16, 7.5, 4.25, 13, 1.75),
		solid: box(9.5, 3.5, 5, 17.9, 1.9),
	},
	code: {
		lines: "M8 7l-5 5 5 5M16 7l5 5-5 5",
		solid: circle(12, 12, 2),
	},
	filter: {
		lines: "M4 6.5h16M7.5 12h9",
		solid: circle(12, 17.5, 1.9),
	},
	key: {
		body: "M12.9 14.7A5.75 5.75 0 1 0 9.3 11.1L4.1 16.3a2 2 0 0 0-.6 1.4v1.8a1 1 0 0 0 1 1h2.25a1 1 0 0 0 1-1v-1.25H9a1 1 0 0 0 1-1V16h1.2a1 1 0 0 0 .7-.3Z",
		sign: circle(16.2, 7.8, 1.6),
	},
	more: {
		solid: circle(5, 12, 2) + circle(12, 12, 2) + circle(19, 12, 2),
	},
	terminal: {
		body: tile,
		cut: "M7.75 8.75L11 12l-3.25 3.25",
		sign: box(12.5, 14.1, 4.5, 2.2, 1.1),
	},
	activity: { body: tile, cut: "M7 12.2h1.8l1.9-4 2.7 7.6 1.8-3.6H17" },
	bell: {
		body: "M6 9a6 6 0 0 1 12 0v1.2c0 3.2.8 4.6 1.7 5.7.6.8.1 2.1-1 2.1H5.3c-1.1 0-1.6-1.3-1-2.1.9-1.1 1.7-2.5 1.7-5.7Z",
		solid: "M9.3 20.4h5.4a2.7 2.3 0 0 1-5.4 0Z",
	},
	calendar: {
		body: box(4, 5, 16, 15.5, 3.5),
		lines: "M8 3v3.5M16 3v3.5",
		sign: circle(15.25, 15.75, 1.9),
		cut: "M8 10.5h8",
	},
	card: {
		body: box(3, 5, 18, 14, 3.5),
		cut: "M3 10h18M7 15h3",
		fillCut: "M1 10h22M7 15h3",
	},
	"card-primary": {
		body: box(3, 5, 18, 14, 3.5),
		sign: "M12 8.2l1.06 2.34 2.55.29-1.9 1.73.52 2.51L12 13.8l-2.23 1.27.52-2.51-1.9-1.73 2.55-.29Z",
	},
	cart: {
		body: "M6.4 7.4H19a1.5 1.5 0 0 1 1.4 1.9l-1.5 5a2 2 0 0 1-1.9 1.4H9.7a2 2 0 0 1-2-1.6Z",
		lines: "M3 4h1.4a1.5 1.5 0 0 1 1.5 1.2l.5 2.2M10 19.75h.01M17 19.75h.01",
	},
	chat: {
		body: "M12 3.5a8.5 8.5 0 1 1-4 16l-3.2.9a1 1 0 0 1-1.2-1.2l.9-3.2A8.5 8.5 0 0 1 12 3.5Z",
		sign: circle(8.4, 12, 1.25) + circle(12, 12, 1.25) + circle(15.6, 12, 1.25),
	},
	clock: {
		body: disc,
		// Wskazówki pokazują 10:00.
		cut: "M12 7V12l-3.6-2.1",
		sign: circle(12, 12, 1.9),
	},
	command: {
		body: "M9 9V6.25A2.75 2.75 0 1 0 6.25 9h11.5A2.75 2.75 0 1 0 15 6.25v11.5A2.75 2.75 0 1 0 17.75 15H6.25A2.75 2.75 0 1 0 9 17.75Z",
		fillCut: "M11.99 12h.02",
	},
	company: {
		body: "M5 20.25V7a3 3 0 0 1 3-3h5a3 3 0 0 1 3 3v13.25Z",
		outline: "M5 20.25V7a3 3 0 0 1 3-3h5a3 3 0 0 1 3 3v13.25",
		lines: "M16 10.5h1.5A2.5 2.5 0 0 1 20 13v7.25M3 20.25h18",
		sign: [8.5, 12.3]
			.flatMap((y) => [8.7, 12.3].map((x) => circle(x, y, 1.15)))
			.join(""),
	},
	copy: {
		body: box(8.5, 8.5, 12, 12, 3.5),
		lines: "M5.5 15.5a2 2 0 0 1-2-2V7A3.5 3.5 0 0 1 7 3.5h6.5a2 2 0 0 1 2 2",
	},
	dashboard: {
		body: box(3.5, 3.5, 7, 17, 3.5) + box(13.5, 13.5, 7, 7, 2.5),
		solid: circle(17, 7, 4),
	},
	dollar: {
		lines: "M12 3.5v17M16.5 8c-.4-1.7-2-2.5-4.5-2.5S7.5 6.7 7.5 8.7c0 4.6 9 2 9 6.6 0 2-1.9 3.2-4.5 3.2S7.7 17.6 7.2 15.9",
	},
	detach: {
		solid: "M10.7 5.1l-5.5 6.6a1.4 1.4 0 0 0 1.1 2.3h11.4a1.4 1.4 0 0 0 1.1-2.3l-5.5-6.6a1.7 1.7 0 0 0-2.6 0Z",
		lines: "M5.5 18.75h13",
	},
	download: { lines: `M12 4v11M7.5 10.5L12 15l4.5-4.5${tray}` },
	edit: {
		body: "M15 5.2L4.9 15.3a2 2 0 0 0-.6 1.2l-.4 2.6a.9.9 0 0 0 1 1l2.6-.4a2 2 0 0 0 1.2-.6L18.8 9A2.7 2.7 0 0 0 15 5.2Z",
		cut: "M13 7.2l3.8 3.8",
		fillCut: "M11.5 5.7l6.8 6.8",
	},
	eye: {
		body: "M2.5 12c1.8-4 5.3-6.5 9.5-6.5s7.7 2.5 9.5 6.5c-1.8 4-5.3 6.5-9.5 6.5S4.3 16 2.5 12Z",
		sign: circle(12, 12, 3),
	},
	"eye-off": {
		lines: "M3 10c2 3.3 5.2 5 9 5s7-1.7 9-5M12 15v3.2M6.2 13.4l-1.8 2.7M17.8 13.4l1.8 2.7",
	},
	file: {
		body: "M13 3.5H8a3 3 0 0 0-3 3v11a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3v-8Z",
		sign: "M12.6 3.5v3.4a3 3 0 0 0 3 3H19Z",
		cut: "M8.75 15h6.5",
	},
	folder: {
		body: "M3 7a3 3 0 0 1 3-3h2.9a2 2 0 0 1 1.5.7l1.2 1.4a2 2 0 0 0 1.5.7H18a3 3 0 0 1 3 3V17a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3Z",
		sign: circle(16.25, 15.25, 1.9),
	},
	globe: {
		body: disc,
		cut: "M3.5 12h17M12 3.5c2.2 2.3 3.3 5.2 3.3 8.5s-1.1 6.2-3.3 8.5c-2.2-2.3-3.3-5.2-3.3-8.5s1.1-6.2 3.3-8.5Z",
		fillCut:
			"M2 12h20M12 3.5c2.2 2.3 3.3 5.2 3.3 8.5s-1.1 6.2-3.3 8.5c-2.2-2.3-3.3-5.2-3.3-8.5s1.1-6.2 3.3-8.5Z",
	},
	home: {
		body: "M4 10.8a3 3 0 0 1 1.1-2.3l5-4.1a3 3 0 0 1 3.8 0l5 4.1a3 3 0 0 1 1.1 2.3v6.7a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3Z",
		sign: circle(12, 13.5, 2.5),
	},
	integrations: {
		body: box(3.5, 3.5, 7, 7, 2.5) + box(3.5, 13.5, 7, 7, 2.5),
		solid: circle(17, 7, 4),
		lines: "M17 14v6M14 17h6",
	},
	layers: {
		body: "M10.7 4.7L4 8.1a1 1 0 0 0 0 1.8l6.7 3.4a3 3 0 0 0 2.6 0L20 9.9a1 1 0 0 0 0-1.8l-6.7-3.4a3 3 0 0 0-2.6 0Z",
		lines: "M3.5 15l7.2 3.6a3 3 0 0 0 2.6 0l7.2-3.6",
		sign: "M12 7.1l3.8 1.9-3.8 1.9L8.2 9Z",
	},
	link: {
		lines: "M9.5 7.5h-2a4.5 4.5 0 0 0 0 9h2M14.5 7.5h2a4.5 4.5 0 0 1 0 9h-2",
		solid: box(8, 10.9, 8, 2.2, 1.1),
	},
	lock: {
		body: box(4, 10.5, 16, 10.5, 3.5),
		lines: "M8 10.5v-3a4 4 0 0 1 8 0v3",
		sign: circle(12, 15.75, 2),
	},
	"backup-codes": {
		// Kartka z kodami.
		body: box(4.5, 3, 15, 18, 3.5),
		cut: "M8.5 16h7",
		sign: [8.5, 12.2]
			.flatMap((y) => [8.75, 12, 15.25].map((x) => circle(x, y, 1.2)))
			.join(""),
	},
	authenticator: {
		// Telefon z kodem.
		body: box(6, 2.75, 12, 18.5, 3.5),
		sign: circle(9, 12, 1.15) + circle(12, 12, 1.15) + circle(15, 12, 1.15),
	},
	"face-scan": {
		lines: `${corners}M8.75 14.25a4.6 4.6 0 0 0 6.5 0`,
		solid: circle(9.25, 10, 1.35) + circle(14.75, 10, 1.35),
	},
	"security-key": {
		// Klucz USB.
		body: box(6.5, 9, 11, 12, 3.5),
		lines: "M8.75 9V4.25a1 1 0 0 1 1-1h4.5a1 1 0 0 1 1 1V9",
		sign: circle(12, 15, 2.25),
	},
	"log-out": {
		solid: box(3.5, 4, 3.75, 16, 1.8),
		lines: "M11 12h9M16.25 8.25L20 12l-3.75 3.75",
	},
	logs: { body: tile, cut: "M7.5 8.5h4M10 12h4.5M12.5 15.5h4" },
	mail: {
		body: box(3, 5, 18, 14, 3.5),
		sign: "M6.6 7.9h10.8a.8.8 0 0 1 .5 1.4l-4.6 3.8a2 2 0 0 1-2.6 0L6.1 9.3a.8.8 0 0 1 .5-1.4Z",
	},
	moon: { body: "M20 14.2A8.5 8.5 0 1 1 9.8 4 7 7 0 0 0 20 14.2Z" },
	pipette: {
		body: "M13.5 7.5l2.6-2.6a2.1 2.1 0 0 1 3 3l-2.6 2.6Z",
		lines: "M11.8 5.8l6.4 6.4M13.5 7.5l-7.9 7.9a2 2 0 0 0-.6 1.4V19h2.2a2 2 0 0 0 1.4-.6l7.9-7.9",
	},
	power: { lines: "M7 6.2a8 8 0 1 0 10 0M12 3.5v8" },
	recordings: {
		body: box(6.5, 3.5, 14, 13.5, 3.5),
		lines: "M3.5 8v8.5a4 4 0 0 0 4 4H16",
		sign: "M11.7 7.7v5.1c0 .6.6.9 1.1.6l3.8-2.5a.7.7 0 0 0 0-1.2l-3.8-2.5c-.5-.4-1.1 0-1.1.5Z",
	},
	restart: {
		lines: "M20 4.75v4.5h-4.5M19.5 9.25A8.25 8.25 0 1 0 20.25 12.5",
	},
	search: {
		body: circle(11, 11, 6.75),
		lines: "M16 16l4 4",
		sign: circle(11, 11, 2.25),
	},
	settings: { body: "M10.64 3.67Q12 1.9 13.36 3.67Q14.72 5.44 16.93 5.15Q19.14 4.86 18.85 7.07Q18.56 9.28 20.33 10.64Q22.1 12 20.33 13.36Q18.56 14.72 18.85 16.93Q19.14 19.14 16.93 18.85Q14.72 18.56 13.36 20.33Q12 22.1 10.64 20.33Q9.28 18.56 7.07 18.85Q4.86 19.14 5.15 16.93Q5.44 14.72 3.67 13.36Q1.9 12 3.67 10.64Q5.44 9.28 5.15 7.07Q4.86 4.86 7.07 5.15Q9.28 5.44 10.64 3.67Z", hole: circle(12, 12, 2.75) },
	shield: {
		body: "M12 3l6.2 2.2A2 2 0 0 1 19.5 7v4.5c0 4.6-3 7.9-7.5 9.5-4.5-1.6-7.5-4.9-7.5-9.5V7a2 2 0 0 1 1.3-1.8Z",
		cut: "M9 12l2.2 2.2L15.2 10",
	},
	sidebar: {
		body: box(3.5, 4, 17, 16, 4),
		cut: "M9.5 4v16",
		fillCut: "M9.5 2v20",
	},
	sliders: {
		body: circle(15, 7.5, 2.75),
		solid: circle(9, 16.5, 3.4),
		lines: "M4 7.5h8.25M17.75 7.5H20M4 16.5h3M11 16.5h9",
	},
	spark: {
		solid: "M12 3c.9 5.58 3.42 8.1 9 9-5.58.9-8.1 3.42-9 9-.9-5.58-3.42-8.1-9-9 5.58-.9 8.1-3.42 9-9Z",
	},
	sparkle: {
		body: tile,
		sign: "M12 7c.5 3.1 1.9 4.5 5 5-3.1.5-4.5 1.9-5 5-.5-3.1-1.9-4.5-5-5 3.1-.5 4.5-1.9 5-5Z",
	},
	star: { body: "M11.17 4.51Q12 2.8 12.83 4.51L14.53 8.02Q14.88 8.74 15.67 8.85L19.53 9.38Q21.42 9.64 20.05 10.96L17.24 13.66Q16.66 14.21 16.8 15L17.49 18.84Q17.82 20.71 16.14 19.81L12.71 17.98Q12 17.6 11.29 17.98L7.86 19.81Q6.18 20.71 6.51 18.84L7.2 15Q7.34 14.21 6.76 13.66L3.95 10.96Q2.58 9.64 4.47 9.38L8.33 8.85Q9.12 8.74 9.47 8.02Z" },
	text: {
		lines: "M5 7.5V6a1.5 1.5 0 0 1 1.5-1.5h11A1.5 1.5 0 0 1 19 6v1.5M12 4.5v15M9.5 19.5h5",
	},
	trash: {
		body: "M5.5 7.5l.7 10.2a3 3 0 0 0 3 2.8h5.6a3 3 0 0 0 3-2.8l.7-10.2Z",
		lines: "M4 7.5h16M9 7.5V6a2.5 2.5 0 0 1 2.5-2.5h1A2.5 2.5 0 0 1 15 6v1.5",
		cut: "M10 11.7v4.6M14 11.7v4.6",
	},
	truck: {
		body: "M5 5h6.5A2.5 2.5 0 0 1 14 7.5v2h2.8a2.5 2.5 0 0 1 2.1 1.1l2.1 3.2a2.5 2.5 0 0 1 .5 1.4v.8a1 1 0 0 1-1 1H4a1.5 1.5 0 0 1-1.5-1.5v-8A2.5 2.5 0 0 1 5 5Z",
		outline:
			"M4 17a1.5 1.5 0 0 1-1.5-1.5v-8A2.5 2.5 0 0 1 5 5h6.5A2.5 2.5 0 0 1 14 7.5V17h-3.5M14 9.5h2.8a2.5 2.5 0 0 1 2.1 1.1l2.1 3.2a2.5 2.5 0 0 1 .5 1.4v.8a1 1 0 0 1-.7 1",
		lines: circle(7.25, 17.5, 1.75) + circle(17.5, 17.5, 1.75),
		fillCut: circle(7.25, 17.5, 2.75) + circle(17.5, 17.5, 2.75),
	},
	undo: { lines: "M9 5.5L4.5 10 9 14.5M4.5 10H14a5 5 0 0 1 0 10h-3" },
	upload: { lines: `M12 15.5v-11M7.5 9L12 4.5 16.5 9${tray}` },
	user: {
		body: "M4.75 20.25c.6-3.5 3.5-5.25 7.25-5.25s6.65 1.75 7.25 5.25Z",
		solid: circle(12, 7.5, 4.25),
	},
	users: {
		body: "M3 19.75c.4-3.3 2.8-5 6-5s5.6 1.7 6 5Z",
		solid: circle(9, 7.75, 3.9),
		lines: "M15.8 4.5a3.4 3.4 0 0 1 0 6.5M18 14.9c1.7.7 2.7 2.3 3 4.6",
	},
	permissions: {
		// Osoba i jej klucz, czyli co wolno komu.
		body: "M2.5 19.75c.4-3.3 2.8-5 6-5 1.6 0 3 .4 4 1.3v3.7ZM16.2 13.1a3.25 3.25 0 1 1 3.4 0v1.9l1 1-1 1v1.7l-1.7 1.6-1.7-1.6Z",
		solid: circle(8.5, 7.75, 3.9),
		sign: circle(17.9, 10.2, 0.9),
	},
	"access-tokens": {
		// Sześciokątny żeton z dziurką od klucza.
		body: "M10.5 3.4a3 3 0 0 1 3 0l4.8 2.8a3 3 0 0 1 1.5 2.6v6.4a3 3 0 0 1-1.5 2.6l-4.8 2.8a3 3 0 0 1-3 0l-4.8-2.8a3 3 0 0 1-1.5-2.6V8.8a3 3 0 0 1 1.5-2.6Z",
		sign: "M12 7.75a2.4 2.4 0 0 1 1.3 4.42l.75 3.2a.7.7 0 0 1-.68.88h-2.74a.7.7 0 0 1-.68-.88l.75-3.2A2.4 2.4 0 0 1 12 7.75Z",
	},
	wallet: {
		body: box(3, 6.5, 18, 13.5, 3.5),
		lines: "M5 6.9l9.4-3.2a1.6 1.6 0 0 1 2.1 1.5v1.3",
		sign: circle(16.5, 13.25, 1.8),
	},
	wrench: {
		body: "M16.7 3.7l-2.8 2.8a.8.8 0 0 0-.2.6l.3 2.4a.8.8 0 0 0 .7.7l2.4.3a.8.8 0 0 0 .6-.2l2.8-2.8a5.5 5.5 0 0 1-7.2 6.3l-5.8 5.8a2.4 2.4 0 0 1-3.4-3.4l5.8-5.8a5.5 5.5 0 0 1 6.8-6.7Z",
	},
	// Serwery i sieć
	bucket: {
		body: tile,
		sign: "M7.3 8.4c0-.9 2.1-1.6 4.7-1.6s4.7.7 4.7 1.6-2.1 1.6-4.7 1.6-4.7-.7-4.7-1.6ZM7.5 10.3c1.1.5 2.7.8 4.5.8s3.4-.3 4.5-.8l-.9 5.5c-.2 1-1.7 1.6-3.6 1.6s-3.4-.6-3.6-1.6Z",
	},
	firewall: {
		body: "M12 3l6.2 2.2A2 2 0 0 1 19.5 7v4.5c0 4.6-3 7.9-7.5 9.5-4.5-1.6-7.5-4.9-7.5-9.5V7a2 2 0 0 1 1.3-1.8Z",
		sign: "M12.3 7.2c.3 2.3 3.2 3.3 3.2 6.1a3.5 3.5 0 0 1-7 0c0-1.5.8-2.5 1.5-3.2.2.7.6 1.1 1.1 1.2.1-1.4.2-2.8 1.2-4.1Z",
	},
	route: {
		body: circle(18, 6, 2.5),
		solid: circle(6, 18, 3.25),
		lines: "M8.5 18h7a3 3 0 0 0 0-6h-7a3 3 0 0 1 0-6h7",
	},
	wifi: {
		lines: "M3.5 10a12 12 0 0 1 17 0M7.2 13.7a6.8 6.8 0 0 1 9.6 0",
		solid: circle(12, 17.75, 2),
	},
	cloud: {
		body: tile,
		sign: "M9.3 15.8a2.8 2.8 0 0 1-.3-5.6 3.5 3.5 0 0 1 6.6.9 2.4 2.4 0 0 1-.3 4.7Z",
	},
	cluster: {
		body: "M20.2 9v6a3 3 0 0 1-1.5 2.6l-5.2 3a3 3 0 0 1-3 0l-5.2-3A3 3 0 0 1 3.8 15V9a3 3 0 0 1 1.5-2.6l5.2-3a3 3 0 0 1 3 0l5.2 3A3 3 0 0 1 20.2 9Z",
		sign: "M12.5 8.1l2.6 1.5a1 1 0 0 1 .5.9v3a1 1 0 0 1-.5.9l-2.6 1.5a1 1 0 0 1-1 0l-2.6-1.5a1 1 0 0 1-.5-.9v-3a1 1 0 0 1 .5-.9l2.6-1.5a1 1 0 0 1 1 0Z",
	},
	cursor: {
		body: tile,
		sign: "M8.3 7.5l8.4 3.1c.6.2.6 1 0 1.2l-3.3 1.2a.8.8 0 0 0-.5.5l-1.2 3.3c-.2.6-1 .6-1.2 0L7.4 8.4c-.2-.6.3-1.1.9-.9Z",
	},
	database: {
		body: tile,
		sign: "M7.3 8.6C7.3 7.6 9.4 6.8 12 6.8s4.7.8 4.7 1.8v2.1c0 1-2.1 1.8-4.7 1.8s-4.7-.8-4.7-1.8ZM7.3 12.9c1 .7 2.7 1.1 4.7 1.1s3.7-.4 4.7-1.1v2.5c0 1-2.1 1.8-4.7 1.8s-4.7-.8-4.7-1.8Z",
	},
	databases: {
		// Ta sama baza bez kafelka, np. do menu obok `drive` i `network`.
		body: "M5 6.5C5 4.6 8.1 3.25 12 3.25s7 1.35 7 3.25v11c0 1.9-3.1 3.25-7 3.25S5 19.4 5 17.5Z",
		cut: "M5 12c0 1.9 3.1 3.25 7 3.25s7-1.35 7-3.25",
		fillCut: "M3.5 11.5c.6 2.4 4.2 3.75 8.5 3.75s7.9-1.35 8.5-3.75",
		sign: "M7.6 6.7c0-.8 1.9-1.6 4.4-1.6s4.4.8 4.4 1.6-1.9 1.6-4.4 1.6-4.4-.8-4.4-1.6Z",
	},
	devices: {
		body: tile,
		sign:
			circle(8.4, 8.4, 1.5) +
			circle(15.6, 8.4, 1.5) +
			circle(8.4, 15.6, 1.5) +
			circle(15.6, 15.6, 1.5) +
			circle(12, 12, 1.9) +
			"M8.86 7.94l-.92.92 7.2 7.2.92-.92ZM15.14 7.94l-7.2 7.2.92.92 7.2-7.2Z",
	},
	drive: {
		body: box(5.5, 3, 13, 18, 3.5),
		sign: box(8.25, 14.75, 7.5, 3.25, 1.6),
	},
	"load-balancer": {
		body: circle(5, 18.5, 2) + circle(12, 18.5, 2) + circle(19, 18.5, 2),
		solid: circle(12, 5.75, 3.5),
		lines: "M12 8.5v8M5 16.5v-1.25a2.75 2.75 0 0 1 2.75-2.75h8.5A2.75 2.75 0 0 1 19 15.25v1.25",
	},
	network: {
		body: circle(17.5, 6.5, 2.75) + circle(6.5, 17.5, 2.75),
		solid: circle(6.5, 6.5, 3.5),
		lines: "M6.5 9.25v5.5M9.25 17.5h4.25a4 4 0 0 0 4-4V9.25",
	},
	admin: {
		// Korona: panel właściciela.
		body: tile,
		sign: "M6.9 9.9c-.1-.7.7-1.1 1.2-.7l1.9 1.6 1.3-2.9a.8.8 0 0 1 1.4 0l1.3 2.9 1.9-1.6c.5-.4 1.3 0 1.2.7l-.7 4.8a1.4 1.4 0 0 1-1.4 1.2H9a1.4 1.4 0 0 1-1.4-1.2Z",
	},
	airlock: {
		// Rozsunięte drzwi śluzy i ktoś, kto przez nią przechodzi.
		body: tile,
		cut: "M9.8 7.7a4.8 4.8 0 0 0 0 8.6M14.2 7.7a4.8 4.8 0 0 1 0 8.6",
		sign: circle(12, 12, 1.8),
	},
	relay: {
		// Jeden adres, za którym jest kilka modeli.
		body: tile,
		cut: "M8.2 12h2.1c2.6 0 2-3.4 4.6-3.4M10.3 12c2.6 0 2 3.4 4.6 3.4",
		sign: circle(8, 12, 1.9) + circle(15.7, 8.6, 1.4) + circle(15.7, 15.4, 1.4),
	},
	server: {
		// Dwie połówki jednego zaokrąglonego kwadratu.
		body: "M7.75 3.75h8.5a4.25 4.25 0 0 1 4.25 4.25v1.25a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1V8a4.25 4.25 0 0 1 4.25-4.25ZM4.5 13.75h15a1 1 0 0 1 1 1V16a4.25 4.25 0 0 1-4.25 4.25h-8.5A4.25 4.25 0 0 1 3.5 16v-1.25a1 1 0 0 1 1-1Z",
		sign: circle(7.75, 7.25, 1.2) + circle(7.75, 16.75, 1.2),
	},
	snapshot: { lines: corners, solid: box(8.25, 8.25, 7.5, 7.5, 2.5) },
	// Urządzenia
	battery: {
		body: box(2.5, 7, 16.5, 10, 3.5),
		lines: "M21.75 10.75v2.5",
		sign: box(5.25, 9.75, 7, 4.5, 1.5),
	},
	gauge: {
		body: "M6.5 19.5a8.75 8.75 0 1 1 11 0Z",
		cut: "M12 13.25l3.25-4",
		sign: circle(12, 13.25, 2),
	},
	bluetooth: { lines: "M7 7.5l10 9-5 4.5V3l5 4.5-10 9" },
	camera: {
		// Wizjer jest z boku, a pełny element to odblask w obiektywie.
		body: "M3 11a4 4 0 0 1 3.2-3.92L6.9 5.3A2 2 0 0 1 8.75 4h2.5a2 2 0 0 1 1.85 1.3L13.8 7H17a4 4 0 0 1 4 4v5a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z",
		cut: circle(11.5, 13.25, 3.5),
		sign: circle(11.5, 13.25, 1.3) + circle(17.6, 10.3, 1),
	},
	"ai-model": {
		// Procesor z iskrą.
		body: box(5.75, 5.75, 12.5, 12.5, 3.5),
		lines: "M9.5 3v2.75M14.5 3v2.75M9.5 18.25V21M14.5 18.25V21M3 9.5h2.75M3 14.5h2.75M18.25 9.5H21M18.25 14.5H21",
		sign: "M12 8.2c.4 2.4 1.4 3.4 3.8 3.8-2.4.4-3.4 1.4-3.8 3.8-.4-2.4-1.4-3.4-3.8-3.8 2.4-.4 3.4-1.4 3.8-3.8Z",
	},
	cpu: {
		body: box(6, 6, 12, 12, 3),
		lines: "M9.5 3v3M14.5 3v3M9.5 18v3M14.5 18v3M3 9.5h3M3 14.5h3M18 9.5h3M18 14.5h3",
		sign: box(10, 10, 4, 4, 1),
	},
	phone: {
		body: box(6.25, 2.75, 11.5, 18.5, 3.25),
		sign: box(9.75, 17, 4.5, 1.6, 0.8),
	},
	drone: {
		body:
			circle(5.5, 5.5, 2.75) +
			circle(18.5, 5.5, 2.75) +
			circle(5.5, 18.5, 2.75) +
			circle(18.5, 18.5, 2.75) +
			box(9, 9, 6, 6, 2),
		lines: "M7.5 7.5l2 2M16.5 7.5l-2 2M7.5 16.5l2-2M16.5 16.5l-2-2",
		fillCut: "M11.99 12h.02",
	},
	infrared: {
		body: box(3.5, 8, 5, 8, 2),
		lines: "M12.5 12h8M12.5 8.5l6.5-3M12.5 15.5l6.5 3",
	},
	lightbulb: {
		body: "M9 17.5v-.8c0-.9-.5-1.6-1.1-2.2a6 6 0 1 1 8.2 0c-.6.6-1.1 1.3-1.1 2.2v.8Z",
		lines: "M10 21h4",
	},
	monitor: {
		body: box(3, 4, 18, 12.5, 3.5),
		solid: box(7.5, 19, 9, 2.2, 1.1),
	},
	radio: {
		body: circle(12, 12, 1.5),
		lines: "M8.1 15.9a5.5 5.5 0 0 1 0-7.8M15.9 8.1a5.5 5.5 0 0 1 0 7.8M5.3 18.7a9.5 9.5 0 0 1 0-13.4M18.7 5.3a9.5 9.5 0 0 1 0 13.4",
	},
	remote: {
		body: box(7, 3, 10, 18, 3.5),
		cut: "M10.25 13.25h.01M13.75 13.25h.01M10.25 16.75h.01M13.75 16.75h.01",
		sign: circle(12, 8.25, 1.75),
	},
	rocket: {
		body: "M12 2.8c3 2 4.5 5 4.5 8.4V16h-9v-4.8c0-3.4 1.5-6.4 4.5-8.4Z",
		lines: "M7.5 11.5L5 14a2 2 0 0 0-.6 1.4V18l3.1-2M16.5 11.5L19 14a2 2 0 0 1 .6 1.4V18l-3.1-2M12 19.25v2",
		sign: circle(12, 9.75, 1.6),
	},
	sun: {
		body: circle(12, 12, 3.75),
		lines: "M12 3v1.5M12 19.5V21M3 12h1.5M19.5 12H21M5.6 5.6l1.1 1.1M17.3 17.3l1.1 1.1M5.6 18.4l1.1-1.1M17.3 6.7l1.1-1.1",
	},
	system: {
		// Jasna i ciemna połowa, bo motyw wybiera system.
		body: tile,
		sign: "M18.83 5.17A3.3 3.3 0 0 1 19.8 7.5v9a3.3 3.3 0 0 1-3.3 3.3h-9a3.3 3.3 0 0 1-2.33-.97Z",
	},
	thermometer: {
		body: "M9.25 13.6V5.75a2.75 2.75 0 0 1 5.5 0v7.85a4.25 4.25 0 1 1-5.5 0Z",
		cut: "M12 9.5v7.35",
	},
	volume: {
		body: "M11.5 6.2v11.6a1 1 0 0 1-1.6.8l-3.1-2.4a2 2 0 0 0-1.2-.4H5a1.5 1.5 0 0 1-1.5-1.5V9.7A1.5 1.5 0 0 1 5 8.2h.6a2 2 0 0 0 1.2-.4l3.1-2.4a1 1 0 0 1 1.6.8Z",
		lines: "M15 9.2a4 4 0 0 1 0 5.6M17.8 6.4a8 8 0 0 1 0 11.2",
	},
	zap: {
		body: "M13.2 3.3l-8.1 9.3a1 1 0 0 0 .8 1.7h4.9l-1 5.9c-.2 1 1 1.6 1.7.8l8-9.5a1 1 0 0 0-.8-1.6h-4.8l1-5.8c.2-1-1-1.6-1.7-.8Z",
	},
	// Mapa i wykryte obiekty
	bird: {
		body: "M20.5 7.5l-2.2-1A4 4 0 0 0 11 8.6L3.5 17.5h8a7 7 0 0 0 7-7V9.3Z",
		lines: "M9.5 17.5v3M13 17.4v3.1",
		cut: "M15 8.3h.01",
	},
	car: {
		body: "M9.5 6h4a2.7 2.7 0 0 1 2.1 1l2.6 3.2 1.6.5a2.5 2.5 0 0 1 1.7 2.3v2a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 15v-1.8a2.5 2.5 0 0 1 1.7-2.4l1.3-.4 1.6-3A2.7 2.7 0 0 1 9.5 6Z",
		outline:
			"M4 16.5A1.5 1.5 0 0 1 2.5 15v-1.8a2.5 2.5 0 0 1 1.7-2.4l1.3-.4 1.6-3A2.7 2.7 0 0 1 9.5 6h4a2.7 2.7 0 0 1 2.1 1l2.6 3.2 1.6.5a2.5 2.5 0 0 1 1.7 2.3v2a1.5 1.5 0 0 1-1.2 1.45M10.75 16.5h2.5",
		lines: circle(7.25, 17, 1.75) + circle(16.75, 17, 1.75),
		cut: "M9.25 10.5h4.5",
		fillCut: `${circle(7.25, 17, 2.75)}${circle(16.75, 17, 2.75)}M9.25 10.5h4.5`,
	},
	map: {
		body: "M12 20.8c-5 0-8.5-1.4-8.5-3.4 0-1.5 1.9-2.7 4.7-3.2h7.6c2.8.5 4.7 1.7 4.7 3.2 0 2-3.5 3.4-8.5 3.4Z",
		fillCut: "M12 17.2c-3.4-3-5.2-5.6-5.2-8.4a5.2 5.2 0 0 1 10.4 0c0 2.8-1.8 5.4-5.2 8.4Z",
		// Kółko biegnie w drugą stronę niż pinezka, więc jest w niej dziurą.
		solid: "M12 17.2c-3.4-3-5.2-5.6-5.2-8.4a5.2 5.2 0 0 1 10.4 0c0 2.8-1.8 5.4-5.2 8.4Z" + circle(12, 8.6, 2),
	},
	person: {
		body: `${circle(12, 5, 2.25)}M9 21v-5.5H8A1.5 1.5 0 0 1 6.5 14v-1.5a2.5 2.5 0 0 1 2.5-2.5h6a2.5 2.5 0 0 1 2.5 2.5V14a1.5 1.5 0 0 1-1.5 1.5h-1V21Z`,
	},
	// Leci w prawy górny róg, więc na mapie odejmij 45° od kursu.
	flag: {
		body: "M5.5 4.5h11.7a1 1 0 0 1 .8 1.6l-2.3 3.15L18 12.4a1 1 0 0 1-.8 1.6H5.5Z",
		lines: "M5.5 3.5v17",
		sign: circle(10.25, 9.25, 1.8),
	},
	orbit: {
		body:
			circle(12, 12, 3) + circle(18.4, 5.6, 2) + circle(5.6, 18.4, 2),
		lines: "M20.77 9.98A9 9 0 0 1 9.98 20.77M3.23 14.02A9 9 0 0 1 14.02 3.23",
	},
	pin: {
		body: "M12 21c-4.5-3.9-7-7.3-7-10.9a7 7 0 0 1 14 0c0 3.6-2.5 7-7 10.9Z",
		sign: circle(12, 10, 2.6),
	},
	radar: {
		body: disc,
		cut: "M12 7.75A4.25 4.25 0 1 0 16.25 12",
		sign: circle(12, 12, 1.4) + circle(16, 8, 1.7),
	},
	plane: { body: "M18.54 5.46c0.71 0.71 0.39 2.09 -0.88 3.36l-2.19 2.19l1.48 7.42a1.6 1.6 0 0 1 -0.42 1.41l-0.64 0.64a0.6 0.6 0 0 1 -0.99 -0.14l-3.04 -5.73l-2.47 2.47l0.28 2.4a1 1 0 0 1 -0.28 0.85l-0.42 0.42a0.5 0.5 0 0 1 -0.78 -0.07l-1.84 -3.04l-3.04 -1.84a0.5 0.5 0 0 1 -0.07 -0.78l0.42 -0.42a1 1 0 0 1 0.85 -0.28l2.4 0.28l2.47 -2.47l-5.73 -3.04a0.6 0.6 0 0 1 -0.14 -0.99l0.64 -0.64a1.6 1.6 0 0 1 1.41 -0.42l7.42 1.48l2.19 -2.19c1.27 -1.27 2.65 -1.59 3.36 -0.88Z" },
	scan: { body: circle(12, 12, 2), lines: corners },
	target: {
		body: circle(12, 12, 6.5),
		lines: "M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21",
		sign: circle(12, 12, 2),
	},
} satisfies Record<string, IconDrawing>;
