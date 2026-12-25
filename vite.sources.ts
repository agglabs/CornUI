import { readdirSync, readFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import ts from "typescript";
import type { Plugin } from "vite";
import {
	extractSource,
	formatImport,
	listSources,
} from "./src/dev/extractSource";

const MODULE = "virtual:sources";
const DEV = resolve(import.meta.dirname, "src/dev");
const IMAGES = join(DEV, "blocks/images");
/** Stałe adresy obrazków, żeby skopiowany kod działał bez żadnych plików. */
const IMAGES_URL = "blocks";
const SITE = "https://cornui.dev";

/** Ten sam kod bez typów. Reszta zostaje co do znaku, więc formatowanie się nie zmienia. */
export function toJsx(code: string): string {
	const file = ts.createSourceFile(
		"example.tsx",
		code,
		ts.ScriptTarget.Latest,
		true,
		ts.ScriptKind.TSX,
	);
	const edits: { start: number; end: number; text: string }[] = [];
	const cut = (start: number, end: number, text = "") =>
		edits.push({ start, end, text });

	const visit = (node: ts.Node) => {
		if (
			ts.isInterfaceDeclaration(node) ||
			ts.isTypeAliasDeclaration(node)
		) {
			cut(node.getFullStart(), node.end);
			return;
		}
		if (ts.isImportDeclaration(node)) {
			const named = node.importClause?.namedBindings;
			if (!named || !ts.isNamedImports(named)) return;
			const values = named.elements.filter((item) => !item.isTypeOnly);
			const from = (node.moduleSpecifier as ts.StringLiteral).text;
			if (values.length === 0) cut(node.getFullStart(), node.end);
			else
				cut(
					node.getStart(),
					node.end,
					formatImport(
						values.map((item) => item.getText()),
						from,
					),
				);
			return;
		}
		if (ts.isParameter(node) || ts.isVariableDeclaration(node)) {
			if (node.type) cut(node.name.end, node.type.end);
			else if (ts.isParameter(node) && node.questionToken)
				cut(node.name.end, node.questionToken.end);
		} else if (ts.isFunctionLike(node) && node.type) {
			cut(code.lastIndexOf(":", node.type.getStart()), node.type.end);
		}
		if (ts.isAsExpression(node) || ts.isSatisfiesExpression(node))
			cut(node.expression.end, node.end);
		if (ts.isNonNullExpression(node)) cut(node.expression.end, node.end);
		if (
			ts.isParenthesizedExpression(node) &&
			ts.isAsExpression(node.expression) &&
			ts.isLeftHandSideExpression(node.expression.expression)
		) {
			cut(node.getStart(), node.expression.getStart());
			cut(node.expression.end, node.end);
		}
		const generic = node as {
			typeParameters?: ts.NodeArray<ts.Node>;
			typeArguments?: ts.NodeArray<ts.Node>;
		};
		for (const list of [generic.typeParameters, generic.typeArguments])
			if (list) cut(list.pos - 1, code.indexOf(">", list.end) + 1);
		ts.forEachChild(node, (child) => {
			if (!ts.isTypeNode(child) && !ts.isTypeParameterDeclaration(child))
				visit(child);
		});
	};
	visit(file);

	let result = code;
	for (const { start, end, text } of edits.sort((a, b) => b.start - a.start))
		result = result.slice(0, start) + text + result.slice(end);
	return `${result.trim()}\n`;
}

/** Kod wszystkich przykładów w TypeScript i JSX. */
export function buildSources() {
	const files: Record<string, string> = {};
	for (const path of readdirSync(DEV, { recursive: true }) as string[])
		if (path.endsWith(".tsx"))
			files[path] = readFileSync(join(DEV, path), "utf8");
	const imageUrl = (path: string) =>
		`${SITE}/${IMAGES_URL}/${basename(path)}`;
	return Object.fromEntries(
		listSources(files).map((request) => {
			const { name, code } = extractSource(files, request, imageUrl);
			return [request, { name, tsx: code, jsx: toJsx(code) }];
		}),
	);
}

/** Moduł `virtual:sources` z kodem przykładów i obrazki pod stałym adresem. */
export function sources(): Plugin {
	return {
		name: "cornui-sources",
		resolveId: (id) => (id === MODULE ? `\0${MODULE}` : undefined),
		load(id) {
			if (id !== `\0${MODULE}`) return;
			for (const path of readdirSync(DEV, {
				recursive: true,
			}) as string[])
				if (path.endsWith(".tsx")) this.addWatchFile(join(DEV, path));
			return `export default ${JSON.stringify(buildSources())}`;
		},
		generateBundle() {
			for (const image of readdirSync(IMAGES))
				this.emitFile({
					type: "asset",
					fileName: `${IMAGES_URL}/${image}`,
					source: readFileSync(join(IMAGES, image)),
				});
		},
	};
}
