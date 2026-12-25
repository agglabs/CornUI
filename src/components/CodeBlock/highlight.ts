export type CodeLanguage =
	"js" | "ts" | "jsx" | "tsx" | "json" | "css" | "bash" | "text";

export type TokenKind = "comment" | "string" | "keyword" | "plain";

export interface Token {
	kind: TokenKind;
	text: string;
}

const strings = String.raw`"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'`;

const script = {
	comment: String.raw`\/\/[^\n]*|\/\*[\s\S]*?\*\/`,
	string: `${strings}|${"`"}(?:\\\\.|[^${"`"}\\\\])*${"`"}`,
	keyword: String.raw`\b(?:as|async|await|break|case|catch|class|const|continue|default|delete|do|else|enum|export|extends|false|finally|for|from|function|if|implements|import|in|instanceof|interface|let|new|null|of|return|satisfies|static|super|switch|this|throw|true|try|type|typeof|undefined|var|void|while|yield)\b`,
};

const rules: Record<
	CodeLanguage,
	{ comment?: string; string?: string; keyword?: string }
> = {
	js: script,
	ts: script,
	jsx: script,
	tsx: script,
	// Klucze jak słowa kluczowe, wartości jak tekst.
	json: {
		keyword: String.raw`"(?:\\.|[^"\\\n])*"(?=\s*:)|\b(?:true|false|null)\b`,
		string: strings,
	},
	css: {
		comment: String.raw`\/\*[\s\S]*?\*\/`,
		string: strings,
		keyword: String.raw`@[\w-]+|--[\w-]+(?=\s*:)`,
	},
	bash: {
		comment: String.raw`(?<=^|\s)#[^\n]*`,
		string: strings,
		// Nazwa programu na początku linii.
		keyword: String.raw`(?<=^|\n|&& |\| )[\w./-]+`,
	},
	text: {},
};

/**
 * Dzieli kod na linie z oznaczonymi komentarzami, tekstami i słowami kluczowymi. Celowo
 * proste: wystarcza do przykładów, a nie dokłada osobnej biblioteki.
 */
export function highlight(code: string, language: CodeLanguage): Token[][] {
	const { comment, string, keyword } = rules[language];
	const parts = [
		comment && `(?<comment>${comment})`,
		keyword && language === "json" && `(?<keyword>${keyword})`,
		string && `(?<string>${string})`,
		keyword && language !== "json" && `(?<keyword>${keyword})`,
	].filter(Boolean);

	const lines: Token[][] = [[]];
	const push = (kind: TokenKind, text: string) =>
		text.split("\n").forEach((part, index) => {
			if (index > 0) lines.push([]);
			if (part) lines[lines.length - 1].push({ kind, text: part });
		});

	let end = 0;
	if (parts.length > 0) {
		for (const match of code.matchAll(new RegExp(parts.join("|"), "g"))) {
			push("plain", code.slice(end, match.index));
			const kind = Object.entries(match.groups ?? {}).find(
				([, text]) => text !== undefined,
			)?.[0] as TokenKind;
			push(kind, match[0]);
			end = match.index + match[0].length;
		}
	}
	push("plain", code.slice(end));
	return lines;
}
