import { Fragment, type ReactNode } from "react";
import readme from "../../README.md?raw";
import { CodeBlock, type CodeLanguage } from "../components/CodeBlock";
import { DocsHeading } from "../components/DocsLayout";
import { REPO_URL } from "./github";

/** Części README według nagłówka drugiego poziomu. Dokumentacja i README mają więc ten sam tekst. */
const sections = new Map(
	readme
		.split(/^## /m)
		.slice(1)
		.map((part): [string, string] => {
			const end = part.indexOf("\n");
			return [part.slice(0, end).trim(), part.slice(end).trim()];
		}),
);

/** `kod`, **pogrubienie** i [link](adres). */
const inline = (text: string): ReactNode =>
	text
		.split(/(`[^`]+`|\*\*[^*]+\*\*|\[(?:[^\]]+)\]\([^)]+\))/)
		.map((part, index) => {
			const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
			if (link) {
				const href = /^https?:/.test(link[2])
					? link[2]
					: `${REPO_URL}/blob/main/${link[2]}`;
				return (
					<a key={index} href={href} target="_blank" rel="noreferrer">
						{inline(link[1])}
					</a>
				);
			}
			if (part.startsWith("`"))
				return <code key={index}>{part.slice(1, -1)}</code>;
			if (part.startsWith("**"))
				return (
					<strong key={index} className="font-medium text-foreground">
						{part.slice(2, -2)}
					</strong>
				);
			return <Fragment key={index}>{part}</Fragment>;
		});

/** Jedna część README: akapity, listy, nagłówki i kod. */
export function Readme({ name }: { name: string }) {
	const text = sections.get(name);
	if (!text) throw new Error(`README nie ma części „${name}”.`);
	return text
		.split(/(^```[\s\S]*?^```$)/m)
		.flatMap((part) =>
			part.startsWith("```") ? part : part.split(/\n\n+/),
		)
		.map((part) => part.trim())
		.filter(Boolean)
		.map((part, index) => {
			const code = /^```(\w*)\n([\s\S]*?)\n?```$/.exec(part);
			if (code)
				return (
					<CodeBlock
						key={index}
						language={(code[1] || "text") as CodeLanguage}
						code={code[2]}
					/>
				);
			if (part.startsWith("### "))
				return (
					<DocsHeading key={index} level={3}>
						{part.slice(4)}
					</DocsHeading>
				);
			if (part.startsWith("- "))
				return (
					<ul key={index}>
						{part.split(/\n(?=- )/).map((item) => (
							<li key={item}>{inline(item.slice(2))}</li>
						))}
					</ul>
				);
			return <p key={index}>{inline(part)}</p>;
		});
}
