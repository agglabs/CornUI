/** Plik przykładu podzielony na importy i deklaracje najwyższego poziomu. */
interface Parsed {
	imports: { from: string; names: string[]; isDefault: boolean }[];
	declarations: Map<string, string>;
}

const base = (path: string) =>
	path
		.split("/")
		.pop()!
		.replace(/\.tsx?$/, "");

/** Kod jest sformatowany, więc nowa deklaracja zawsze zaczyna się na początku linii. */
function parse(code: string): Parsed {
	const chunks: string[] = [];
	let comment = false;
	let template = false;
	for (const line of code.split("\n")) {
		const starts = !template && /^[A-Za-z]/.test(line);
		if (!template && /^\/[/*]/.test(line)) comment = true;
		if (starts) {
			comment = false;
			chunks.push(line);
		} else if (!comment && chunks.length > 0) {
			chunks[chunks.length - 1] += `\n${line}`;
		}
		if (!comment && (line.match(/(?<!\\)`/g)?.length ?? 0) % 2 === 1)
			template = !template;
	}

	const parsed: Parsed = { imports: [], declarations: new Map() };
	for (const chunk of chunks.map((text) => text.trimEnd())) {
		const from = /^import ([\s\S]*?) from "([^"]+)";/.exec(chunk);
		if (from) {
			const [, what, path] = from;
			const isDefault = !what.startsWith("{");
			parsed.imports.push({
				from: path,
				isDefault,
				names: what
					.replace(/[{}]/g, "")
					.split(",")
					.map((name) => name.trim())
					.filter(Boolean),
			});
			continue;
		}
		const name =
			/^(?:export )?(?:async )?(?:function|const|let|type|interface) (\w+)/.exec(
				chunk,
			)?.[1];
		if (name) parsed.declarations.set(name, chunk);
	}
	return parsed;
}

/** Komentarze są po polsku i dla nas, a strona jest po angielsku. */
const withoutComments = (code: string) =>
	/= `/.test(code)
		? code
		: code
				.replace(/^\s*\{\/\*[\s\S]*?\*\/\}\n/gm, "")
				.replace(/^\s*\/\*[\s\S]*?\*\/\n/gm, "")
				.replace(/^\s*\/\/.*\n/gm, "");

/** Nazwy, których używa kod. Pomija teksty, klucze obiektów i atrybuty JSX. */
function usedNames(code: string): Set<string> {
	const names = withoutComments(code)
		.replace(/"(?:\\.|[^"\\\n])*"/g, '""')
		// Z szablonu zostają tylko wstawki `${…}`.
		.replace(/`(?:\\.|[^`\\])*`/g, (text) =>
			(text.match(/\$\{[^}]*\}/g) ?? []).join(" "),
		)
		// Tekst między znacznikami JSX.
		.replace(/>[^<>{}=;()]*(?=[<{])/g, ">")
		.match(/(\.\.\.|\.)?[A-Za-z_$][\w$]*(\??:(?!:)|=(?![=>]))?/g);
	return new Set(
		(names ?? [])
			// `obiekt.pole`, `klucz:` i `atrybut=` to nie są osobne nazwy.
			.filter((name) => !/^\.(?!\.)|[:=]$/.test(name))
			.map((name) => name.replace("...", "")),
	);
}

/** Import w jednej linii albo, gdy się nie mieści, po jednej nazwie w linii. */
export function formatImport(names: string[], from: string): string {
	const line = `import { ${names.join(", ")} } from "${from}";`;
	return line.length <= 80
		? line
		: `import {\n\t${names.join(",\n\t")},\n} from "${from}";`;
}

/** Wszystkie przykłady: `#id` stron i nazwy bloków. */
export function listSources(files: Record<string, string>): string[] {
	const code = Object.entries(files)
		// Strony bloków nie mają własnego kodu, tylko każdy blok osobno.
		.filter(([path]) => base(path) !== "pages")
		.map(([, text]) => text)
		.join("\n");
	return [
		// Krótkie przykłady z usage.tsx.
		...[...code.matchAll(/^export function (\w+Example)\(/gm)].map(
			([, name]) => name,
		),
		...[...code.matchAll(/\n\t\tid: "([^"]+)",\n\t\tname/g)]
			.map(([, id]) => `#${id}`)
			.filter((id) => pageDemo(files, id)),
		...[...code.matchAll(/\bsource(?:=|: )"(\w+)"/g)].map(
			([, name]) => name,
		),
	];
}

/** Komponent, który pokazuje strona `#id`. */
function pageDemo(files: Record<string, string>, id: string) {
	const entry = new RegExp(
		`\\n\\t\\tid: "${id.slice(1)}",(?:(?!\\n\\t\\},)[\\s\\S])*?render: \\(\\) => <(\\w+)`,
	);
	return Object.values(files)
		.map((code) => entry.exec(code)?.[1])
		.find(Boolean);
}

/**
 * Składa kod jednego przykładu: jego funkcję, wszystko, czego używa, i importy.
 * Całość jest w jednym pliku, a obrazki mają pełny adres, więc działa od razu po skopiowaniu.
 * `files` to treści plików z `src/dev` według ścieżki.
 */
export function extractSource(
	files: Record<string, string>,
	request: string,
	imageUrl: (path: string) => string,
): { name: string; code: string } {
	const all = new Map(
		Object.entries(files).map(([path, code]) => [base(path), parse(code)]),
	);

	const name = request.startsWith("#") ? pageDemo(files, request) : request;
	if (!name) throw new Error(`Nie ma strony „${request}”.`);
	const home = [...all].find(([, file]) => file.declarations.has(name))?.[0];
	if (!home) throw new Error(`Nie ma przykładu „${name}”.`);

	const seen = new Set<string>();
	const imports = new Map<string, Set<string>>();
	/** Obrazki. */
	const images = new Map<string, string>();
	/** Pliki w kolejności, w jakiej skończyły się zbierać: najpierw używane, potem główny. */
	const order: string[] = [];

	const visit = (file: string, target: string) => {
		const key = `${file}:${target}`;
		if (seen.has(key)) return;
		seen.add(key);
		const parsed = all.get(file)!;
		for (const used of usedNames(parsed.declarations.get(target)!)) {
			if (used !== target && parsed.declarations.has(used)) {
				visit(file, used);
				continue;
			}
			const source = parsed.imports.find(({ names }) =>
				names.some((item) => item.replace(/^type /, "") === used),
			);
			if (!source) continue;
			const { from, isDefault, names } = source;
			if (isDefault) {
				images.set(used, from);
			} else if (/^\.\.?\//.test(from) && all.has(base(from))) {
				visit(base(from), used);
			} else {
				const item = names.find(
					(entry) => entry.replace(/^type /, "") === used,
				)!;
				add(/^\.\.?\//.test(from) ? "cornui" : from, item);
			}
		}
		if (!order.includes(file)) order.push(file);
	};
	const add = (from: string, item: string) =>
		imports.set(from, (imports.get(from) ?? new Set()).add(item));
	visit(home, name);

	const byName = (a: string, b: string) =>
		a.replace("type ", "").localeCompare(b.replace("type ", ""));
	const head = [...imports]
		// React przed cornUI.
		.sort(([a], [b]) => Number(b === "react") - Number(a === "react"))
		.map(([from, items]) => formatImport([...items].sort(byName), from));

	const body = [...images].map(
		([item, path]) => `const ${item} = "${imageUrl(path)}";`,
	);
	for (const file of order)
		for (const [item, code] of all.get(file)!.declarations)
			if (seen.has(`${file}:${item}`) && item !== name)
				body.push(code.replace(/^export /, ""));
	const main = all.get(home)!.declarations.get(name)!;
	body.push(main.startsWith("export ") ? main : `export ${main}`);

	return {
		name,
		code: `${head.join("\n")}\n\n${body.map(withoutComments).join("\n\n")}\n`,
	};
}
