/** Plik przykładu podzielony na importy i deklaracje najwyższego poziomu. */
interface Parsed {
	imports: { from: string; names: string[]; isDefault: boolean }[];
	declarations: Map<string, string>;
}

/** Te pliki są osobną zakładką, a nie częścią kodu. */
const SEPARATE = ["AgglabsSketch"];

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
			/^(?:export )?(?:function|const|let|type|interface) (\w+)/.exec(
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

/**
 * Składa kod jednego przykładu: jego funkcję, wszystko, czego używa, i importy.
 * `files` to treści plików z `src/dev` według ścieżki.
 */
export function extractSource(
	files: Record<string, string>,
	request: string,
): { name: string; code: string }[] {
	const all = new Map(
		Object.entries(files).map(([path, code]) => [base(path), parse(code)]),
	);

	let name = request;
	if (request.startsWith("#")) {
		const id = request.slice(1);
		const entry = Object.values(files)
			.map((code) =>
				new RegExp(
					`\\n\\t\\tid: "${id}",[\\s\\S]*?render: \\(\\) => <(\\w+)`,
				).exec(code),
			)
			.find(Boolean);
		if (!entry) throw new Error(`Nie ma strony „${id}”.`);
		name = entry[1];
	}
	const home = [...all].find(([, file]) => file.declarations.has(name))?.[0];
	if (!home) throw new Error(`Nie ma przykładu „${name}”.`);

	const seen = new Set<string>();
	const separate = new Set<string>();
	const imports = new Map<string, Set<string>>();
	const defaults = new Map<string, string>();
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
				defaults.set(used, from);
			} else if (/^\.\.?\//.test(from) && all.has(base(from))) {
				if (SEPARATE.includes(base(from))) {
					separate.add(base(from));
					add(`./${base(from)}`, used);
				} else visit(base(from), used);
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
		// React, cornUI, własne pliki.
		.sort(([a], [b]) => rankOf(a) - rankOf(b))
		.map(([from, items]) => {
			const list = [...items].sort(byName);
			const line = `import { ${list.join(", ")} } from "${from}";`;
			return line.length <= 80
				? line
				: `import {\n\t${list.join(",\n\t")},\n} from "${from}";`;
		});
	for (const [item, from] of defaults)
		head.push(`import ${item} from "${from}";`);

	const body = order.flatMap((file) =>
		[...all.get(file)!.declarations]
			.filter(([item]) => seen.has(`${file}:${item}`) && item !== name)
			.map(([, code]) => code.replace(/^export /, "")),
	);
	const main = all.get(home)!.declarations.get(name)!;
	body.push(main.startsWith("export ") ? main : `export ${main}`);

	return [
		{
			name: `${name}.tsx`,
			code: `${head.join("\n")}\n\n${body.map(withoutComments).join("\n\n")}\n`,
		},
		...[...separate].flatMap((file) => extractSource(files, file)),
	];
}

const rankOf = (from: string) =>
	from === "react" ? 0 : from.startsWith(".") ? 2 : 1;
