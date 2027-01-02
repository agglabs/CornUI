import type { IconName } from "../Icon";
import { box, circle, corners, icons, type IconDrawing } from "../Icon/icons";

/**
 * Rysunek dużej ikony. Nie ma w nim pełnych elementów: jest cienki kształt
 * z kreskowaniem, a na nim grubszy znak z samych linii.
 */
export interface ResultDrawing {
	/** Kształt z kreskowaniem. Bez niego znak stoi na kole. */
	body?: string;
	/** Kontur, gdy ma być inny niż kształt. */
	outline?: string;
	/** Cienkie linie poza kształtem. */
	lines?: string;
	/** Znak z grubszych linii. */
	cut?: string;
}

const dot = (x: number, y: number) => `M${x} ${y}h.01`;

const star =
	"M12 7.9l1.2 2.5 2.7.4-1.95 1.9.45 2.7L12 14.1l-2.4 1.3.45-2.7-1.95-1.9 2.7-.4Z";

/** Ikony, które w małym rozmiarze mają pełne elementy albo za mało wyraźny znak. */
const redrawn: Partial<Record<IconName, ResultDrawing>> = {
	applications: {
		lines: "M3 9.75h18",
		cut: `${dot(6.6, 7.15)}${dot(9.4, 7.15)}M7 14h5`,
	},
	backup: { cut: `${icons.backup.lines}${dot(12, 12)}` },
	chart: { body: icons.chart.body + icons.chart.solid },
	code: { cut: `${icons.code.lines}${dot(12, 12)}` },
	filter: { cut: "M4 6.5h16M7.5 12h9M11 17.5h2" },
	key: { cut: circle(16, 8, 1.5) },
	more: { cut: dot(5, 12) + dot(12, 12) + dot(19, 12) },
	terminal: { cut: "M7.75 8.75L11 12l-3.25 3.25M13 15.25h3.25" },
	bell: { cut: "M9.8 20.6a2.5 2.5 0 0 0 4.4 0" },
	calendar: { cut: "M8 10.5h8M8 15.25h3.5" },
	card: { lines: "M3 10h18", cut: "M7 15h3" },
	"card-primary": { cut: star },
	cart: {
		lines: "M3 4h1.4a1.5 1.5 0 0 1 1.5 1.2l.5 2.2",
		cut: dot(10, 19.5) + dot(17, 19.5),
	},
	chat: { cut: dot(8.4, 12) + dot(12, 12) + dot(15.6, 12) },
	clock: { cut: "M12 7.3V12l3.2 1.9" },
	company: {
		cut: dot(8.7, 8.5) + dot(12.3, 8.5) + dot(8.7, 12.3) + dot(12.3, 12.3),
	},
	dashboard: { body: icons.dashboard.body + circle(17, 7, 3.5) },
	detach: { cut: icons.detach.solid + icons.detach.lines },
	eye: { cut: circle(12, 12, 2.5) },
	file: {
		lines: "M13 3.5v3a3 3 0 0 0 3 3h3",
		cut: "M8.75 13h6.5M8.75 16.5h4",
	},
	folder: { cut: "M7.5 15.5h4" },
	home: { cut: "M9.75 20.2v-3.7a2.25 2.25 0 0 1 4.5 0v3.7" },
	integrations: {
		body: icons.integrations.body + circle(17, 7, 3.5),
		lines: "",
		cut: icons.integrations.lines,
	},
	layers: { lines: "", cut: icons.layers.lines },
	link: { cut: `${icons.link.lines}M8.5 12h7` },
	lock: { cut: "M12 14.3v2.9" },
	"backup-codes": {
		cut: `${[8.5, 12.2]
			.flatMap((y) => [8.75, 12, 15.25].map((x) => dot(x, y)))
			.join("")}M8.5 16h7`,
	},
	authenticator: { cut: dot(9, 12) + dot(12, 12) + dot(15, 12) },
	"face-scan": {
		body: circle(12, 12, 5),
		lines: corners,
		cut: `${dot(10.3, 11)}${dot(13.7, 11)}M10.2 13.6a2.8 2.8 0 0 0 3.6 0`,
	},
	"security-key": { cut: "M12 13.7v2.6" },
	"log-out": {
		body: box(3.5, 4, 10, 16, 3.5),
		lines: "",
		cut: "M9 12h11.5M17 8.5l3.5 3.5-3.5 3.5",
	},
	mail: { cut: "M6.8 9l3.9 3.2a2 2 0 0 0 2.6 0L17.2 9" },
	recordings: { cut: "M12 7.8v4.9l4.1-2.45Z" },
	search: { lines: "", cut: icons.search.lines },
	settings: { cut: circle(12, 12, 2.75) },
	sidebar: { lines: "M9.5 4v16", cut: "M6.2 8.2h.6M6.2 11.2h.6" },
	sliders: {
		body: circle(15, 7.5, 2.75) + circle(9, 16.5, 2.75),
		lines: "",
		cut: "M4 7.5h8.25M17.75 7.5H20M4 16.5h2.25M11.75 16.5H20",
	},
	spark: { body: icons.spark.solid },
	sparkle: { cut: icons.sparkle.sign },
	user: { body: icons.user.body + icons.user.solid },
	users: { body: icons.users.body + icons.users.solid },
	permissions: {
		body: icons.permissions.body + icons.permissions.solid,
		cut: dot(17.9, 10.2),
	},
	"access-tokens": { cut: `${circle(12, 10, 1.7)}M12 11.7v3.8` },
	wallet: { cut: "M15.2 13.25h2.3" },
	bucket: {
		cut: "M7.5 8.3h9M8.3 8.3l.8 6.7a1.7 1.7 0 0 0 1.7 1.5h2.4a1.7 1.7 0 0 0 1.7-1.5l.8-6.7",
	},
	firewall: { cut: icons.firewall.sign },
	route: {
		body: circle(18, 6, 2.5) + circle(6, 18, 2.5),
		lines: "",
		cut: icons.route.lines,
	},
	wifi: { cut: icons.wifi.lines + dot(12, 17.5) },
	cloud: { cut: icons.cloud.sign },
	cluster: { cut: icons.cluster.sign },
	cursor: { cut: icons.cursor.sign },
	database: {
		cut: "M7.5 8.8c0-1 2-1.8 4.5-1.8s4.5.8 4.5 1.8-2 1.8-4.5 1.8-4.5-.8-4.5-1.8ZM7.5 8.8v6.4c0 1 2 1.8 4.5 1.8s4.5-.8 4.5-1.8V8.8",
	},
	databases: {
		lines: "M5 6.5c0 1.9 3.1 3.25 7 3.25s7-1.35 7-3.25",
		cut: "M5 12.5c0 1.9 3.1 3.25 7 3.25s7-1.35 7-3.25",
	},
	devices: {
		cut: `${circle(8.3, 8.3, 1.3)}${circle(15.7, 8.3, 1.3)}${circle(8.3, 15.7, 1.3)}${circle(15.7, 15.7, 1.3)}M9.3 9.3l5.4 5.4M14.7 9.3l-5.4 5.4`,
	},
	drive: { cut: `${dot(9.25, 17)}M12.5 17H15` },
	"load-balancer": {
		body: icons["load-balancer"].body + circle(12, 5.75, 2.75),
		lines: "",
		cut: icons["load-balancer"].lines,
	},
	network: {
		body: icons.network.body + circle(6.5, 6.5, 2.75),
		lines: "",
		cut: icons.network.lines,
	},
	admin: { cut: icons.admin.sign },
	airlock: { cut: icons.airlock.cut + dot(12, 12) },
	relay: {
		cut: "M7.5 12h2.8c2.6 0 2-3.4 4.6-3.4h1.6M10.3 12c2.6 0 2 3.4 4.6 3.4h1.6",
	},
	server: { cut: `${dot(7.75, 7)}M12.5 7h4${dot(7.75, 17)}M12.5 17h4` },
	snapshot: {
		body: box(7.25, 7.25, 9.5, 9.5, 3),
		lines: corners,
		cut: "M12 10.3v3.4M10.3 12h3.4",
	},
	battery: { cut: "M6.5 10.5v3M9.75 10.5v3" },
	gauge: { cut: "M12 13.5l3.25-4.25" },
	camera: {
		cut: `${circle(11.5, 13.25, 3.4)}M10 13.25a1.5 1.5 0 0 1 1.5-1.5${dot(17.6, 10.3)}`,
	},
	"ai-model": {
		cut: "M12 8c.5 2.6 1.4 3.5 4 4-2.6.5-3.5 1.4-4 4-.5-2.6-1.4-3.5-4-4 2.6-.5 3.5-1.4 4-4Z",
	},
	cpu: { cut: box(9.8, 9.8, 4.4, 4.4, 1) },
	phone: { cut: "M10.7 17.8h2.6" },
	drone: { cut: dot(12, 12) },
	infrared: { lines: "", cut: icons.infrared.lines },
	lightbulb: { lines: "", cut: icons.lightbulb.lines },
	monitor: { cut: "M8.5 20h7" },
	system: { cut: "M19.33 4.67L4.67 19.33" },
	radio: { lines: "", cut: icons.radio.lines },
	remote: { cut: circle(12, 8.25, 1.5) + icons.remote.cut },
	rocket: { cut: circle(12, 9.75, 1.5) },
	volume: { lines: "", cut: icons.volume.lines },
	map: {
		body: "M12 17.2c-3.4-3-5.2-5.6-5.2-8.4a5.2 5.2 0 0 1 10.4 0c0 2.8-1.8 5.4-5.2 8.4Z",
		lines: "M8 14.3c-2.7.5-4.5 1.6-4.5 3.1 0 2 3.5 3.4 8.5 3.4s8.5-1.4 8.5-3.4c0-1.5-1.8-2.6-4.5-3.1",
		cut: circle(12, 8.7, 1.7),
	},
	flag: {},
	pin: { cut: circle(12, 10, 2.5) },
	radar: { cut: "M12 7.75A4.25 4.25 0 1 0 16.25 12M12 12l3.5-3.5" },
	scan: { body: circle(12, 12, 4.5), cut: dot(12, 12) },
	target: { cut: circle(12, 12, 2) },
};

/** Ikona z samych linii, np. strzałka, w całości jest znakiem. */
export function drawingOf(name: IconName): ResultDrawing {
	const { body, outline, lines, cut }: IconDrawing = icons[name];
	const own = redrawn[name];
	if (!body && !own?.body)
		return { cut: own?.cut ?? `${lines ?? ""}${cut ?? ""}` };
	return {
		body,
		outline: own?.body ? undefined : outline,
		lines,
		cut,
		...own,
	};
}
