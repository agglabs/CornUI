import { readdirSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import ts from "typescript";
import type { Plugin } from "vite";
import { propText } from "./src/dev/propTexts";
import type { PropRow, PropsByFolder, PropTable } from "./src/dev/propTypes";

const COMPONENTS = resolve(import.meta.dirname, "src/components");

const elements: [RegExp, string][] = [
	[/ButtonHTMLAttributes/, "button"],
	[/TextareaHTMLAttributes/, "textarea"],
	[/InputHTMLAttributes/, "input"],
	[/AnchorHTMLAttributes/, "a"],
	[/ImgHTMLAttributes/, "img"],
	[/SVGProps|SVGAttributes/, "svg"],
	[/HTMLAttributes/, "div"],
];

/** Komentarze są po polsku i dla nas, a strona jest po angielsku. */
const withoutComments = (text: string) =>
	text.replace(/\n?[ \t]*\/\*\*[\s\S]*?\*\//g, "");

/** Typ w jednej linii, bez `null` i `undefined` z opcjonalnych pól. */
const tidy = (text: string) =>
	text
		.replace(/\/\*\*[\s\S]*?\*\//g, "")
		.replace(/\s+/g, " ")
		.replace(/ \| (null|undefined)(?= \||$)/g, "")
		.replace(/^\| /, "")
		.trim();

/** Wartości domyślne z rozpakowania propsów: `{ size = "md" }`. */
function initialsIn(files: ts.SourceFile[]) {
	const initials = new Map<string, Map<string, string>>();
	const visit = (node: ts.Node, typeArgument?: string) => {
		if (ts.isCallExpression(node) && node.typeArguments?.length) {
			const named = node.typeArguments
				.map((item) => item.getText())
				.find((text) => /Props/.test(text));
			node.arguments.forEach((item) => visit(item, named));
			return;
		}
		if (
			(ts.isFunctionDeclaration(node) ||
				ts.isArrowFunction(node) ||
				ts.isFunctionExpression(node)) &&
			node.parameters[0] &&
			ts.isObjectBindingPattern(node.parameters[0].name)
		) {
			const type = node.parameters[0].type?.getText() ?? typeArgument;
			const name = type && /\w*Props/.exec(type)?.[0];
			if (name) {
				const found = initials.get(name) ?? new Map<string, string>();
				for (const item of node.parameters[0].name.elements)
					if (item.initializer)
						found.set(
							(item.propertyName ?? item.name).getText(),
							tidy(item.initializer.getText()),
						);
				initials.set(name, found);
			}
		}
		ts.forEachChild(node, (child) => visit(child));
	};
	files.forEach((file) => visit(file));
	return initials;
}

/** Wartości domyślne wariantów z `cva`. */
function variantInitials(files: ts.SourceFile[]) {
	const found = new Map<string, string>();
	const visit = (node: ts.Node) => {
		if (
			ts.isPropertyAssignment(node) &&
			node.name.getText() === "defaultVariants" &&
			ts.isObjectLiteralExpression(node.initializer)
		)
			for (const item of node.initializer.properties)
				if (ts.isPropertyAssignment(item))
					found.set(item.name.getText(), item.initializer.getText());
		ts.forEachChild(node, visit);
	};
	files.forEach(visit);
	return found;
}

/** Czyta propsy wszystkich komponentów prosto z ich typów, więc tabele nigdy się nie zestarzeją. */
export function buildProps(): PropsByFolder {
	const config = ts.readConfigFile(
		resolve(import.meta.dirname, "tsconfig.json"),
		ts.sys.readFile,
	);
	const { options } = ts.parseJsonConfigFileContent(
		config.config,
		ts.sys,
		import.meta.dirname,
	);
	const program = ts.createProgram(
		[resolve(import.meta.dirname, "src/index.ts")],
		options,
	);
	const checker = program.getTypeChecker();
	const isOurs = (node: ts.Node) =>
		!relative(COMPONENTS, node.getSourceFile().fileName).startsWith("..");
	const index = program.getSourceFile(
		resolve(import.meta.dirname, "src/index.ts"),
	)!;
	const exported = new Set(
		checker
			.getExportsOfModule(checker.getSymbolAtLocation(index)!)
			.map((item) => item.name),
	);

	const result: PropsByFolder = {};
	for (const folder of readdirSync(COMPONENTS)) {
		const files = program
			.getSourceFiles()
			.filter(({ fileName }) =>
				fileName.startsWith(`${join(COMPONENTS, folder)}/`),
			);
		const initials = initialsIn(files);
		const variants = variantInitials(files);
		const tables: PropTable[] = [];
		const types: string[] = [];

		for (const file of files)
			for (const node of file.statements) {
				if (
					!ts.isInterfaceDeclaration(node) &&
					!ts.isTypeAliasDeclaration(node)
				)
					continue;
				const name = node.name.text;
				if (!exported.has(name)) continue;
				if (!name.endsWith("Props")) {
					types.push(withoutComments(node.getText()));
					continue;
				}
				const rows = checker
					.getTypeAtLocation(node.name)
					.getProperties()
					.flatMap((symbol): PropRow[] => {
						const declaration = symbol.declarations?.[0];
						if (!declaration || !isOurs(declaration)) return [];
						const written =
							ts.isPropertySignature(declaration) &&
							declaration.type;
						const type = written
							? written.getText()
							: checker.typeToString(
									checker.getTypeOfSymbol(symbol),
									undefined,
									ts.TypeFormatFlags.NoTruncation,
								);
						return [
							{
								name: symbol.name,
								type: tidy(type),
								required: !(
									symbol.flags & ts.SymbolFlags.Optional
								),
								initial:
									initials.get(name)?.get(symbol.name) ??
									(written
										? undefined
										: variants.get(symbol.name)),
							},
						];
					});
				const parents = node.getText().split("{")[0];
				tables.push({
					name,
					rows,
					element: elements.find(([test]) => test.test(parents))?.[1],
				});
			}
		if (tables.length || types.length)
			result[folder] = { tables, types: types.join("\n\n") };
	}
	return result;
}

const MODULE = "virtual:props";

/** Moduł `virtual:props` z właściwościami komponentów. */
export function props(): Plugin {
	return {
		name: "cornui-props",
		resolveId: (id) => (id === MODULE ? `\0${MODULE}` : undefined),
		load(id) {
			if (id !== `\0${MODULE}`) return;
			const all = buildProps();
			for (const { tables } of Object.values(all))
				for (const table of tables)
					for (const { name } of table.rows)
						if (!propText(table.name, name))
							this.warn(`Brak opisu ${table.name}.${name}.`);
			return `export default ${JSON.stringify(all)}`;
		},
	};
}
