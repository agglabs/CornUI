import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Button } from "../Button";
import { Icon } from "../Icon";
import { Tabs } from "../Tabs";
import { highlight, type CodeLanguage, type TokenKind } from "./highlight";
import { withLoading } from "../Loading";

export type { CodeLanguage };

export interface CodeFile {
	/** Nazwa zakładki, np. „npm” albo „App.tsx”. */
	name: string;
	code: string;
	language?: CodeLanguage;
}

export interface CodeBlockProps {
	/** Kod do pokazania. Przy kilku plikach użyj `files`. */
	code?: string;
	language?: CodeLanguage;
	/** Nazwa pliku albo opis nad kodem. */
	title?: ReactNode;
	/** Kilka plików w zakładkach, zamiast `code`. */
	files?: CodeFile[];
	lineNumbers?: boolean;
	/** Wyróżnione linie, liczone od 1. */
	highlightLines?: number[];
	/** Dłuższy kod przewija się w środku. W px. */
	maxHeight?: number;
	className?: string;
}

/** Bez kolorów, jak reszta biblioteki: różni się jasność i grubość. */
const tokenClass: Record<TokenKind, string> = {
	plain: "text-foreground/75",
	keyword: "font-medium text-foreground",
	string: "text-chart-2",
	comment: "text-foreground/45 italic",
};

function CopyButton({ code, className }: { code: string; className?: string }) {
	const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
	const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
	useEffect(() => () => clearTimeout(timer.current), []);

	const copy = async () => {
		try {
			// Bez https `navigator.clipboard` nie istnieje i też rzuca błąd.
			await navigator.clipboard.writeText(code);
			setState("copied");
		} catch {
			setState("failed");
		}
		clearTimeout(timer.current);
		timer.current = setTimeout(() => setState("idle"), 2000);
	};

	return (
		<>
			<Button
				variant="ghost"
				size="icon"
				aria-label="Copy code"
				onClick={copy}
				className={cn("size-8 text-muted-foreground", className)}
			>
				<Icon
					name={
						state === "copied"
							? "check"
							: state === "failed"
								? "x"
								: "copy"
					}
				/>
			</Button>
			<span role="status" className="sr-only">
				{state === "copied"
					? "Copied"
					: state === "failed"
						? "Could not copy"
						: ""}
			</span>
		</>
	);
}

function CodeBlockView({
	code = "",
	language = "tsx",
	title,
	files,
	lineNumbers = false,
	highlightLines = [],
	maxHeight,
	className,
}: CodeBlockProps) {
	const [selected, setSelected] = useState(files?.[0]?.name);
	const file = files?.find(({ name }) => name === selected) ?? files?.[0];
	const text = (file?.code ?? code).replace(/\n+$/, "");
	const kind = file?.language ?? language;
	const lines = useMemo(() => highlight(text, kind), [text, kind]);
	const hasBar = Boolean(files || title);

	return (
		<div
			className={cn(
				"group/code relative w-full min-w-0 overflow-hidden rounded-panel border border-border bg-surface text-foreground",
				className,
			)}
		>
			{hasBar && (
				<div className="flex h-12 items-center gap-3 border-b border-border pl-5 pr-2">
					{files ? (
						<Tabs
							aria-label="Files"
							size="sm"
							value={file?.name}
							onValueChange={setSelected}
							items={files.map(({ name }) => ({
								value: name,
								label: name,
							}))}
							className="-ml-3 flex-1 [&>div]:shadow-none"
						/>
					) : (
						<div className="min-w-0 flex-1 truncate text-sm text-muted-foreground">
							{title}
						</div>
					)}
					<CopyButton code={text} />
				</div>
			)}
			<pre
				tabIndex={0}
				style={{ maxHeight }}
				className="overflow-auto py-4 font-mono text-[13px] leading-6 [scrollbar-width:thin] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
			>
				<code className="block w-max min-w-full">
					{lines.map((line, index) => (
						<span
							key={index}
							className={cn(
								"block px-5",
								!hasBar && "pr-14",
								highlightLines.includes(index + 1) &&
									"bg-foreground/7 shadow-[inset_2px_0_0_var(--color-foreground)]",
							)}
						>
							{lineNumbers && (
								<span
									aria-hidden="true"
									className="mr-5 inline-block select-none text-right tabular-nums text-foreground/35"
									style={{
										width: `${String(lines.length).length}ch`,
									}}
								>
									{index + 1}
								</span>
							)}
							{line.map((token, part) => (
								<span
									key={part}
									className={tokenClass[token.kind]}
								>
									{token.text}
								</span>
							))}
							{"\n"}
						</span>
					))}
				</code>
			</pre>
			{!hasBar && (
				<CopyButton
					code={text}
					className="absolute right-2 top-3 bg-surface"
				/>
			)}
		</div>
	);
}

/** Kod z przyciskiem kopiowania. Może mieć tytuł, zakładki, numery i wyróżnione linie. */
export const CodeBlock = withLoading<CodeBlockProps>(
	"CodeBlock",
	CodeBlockView,
	{
		code: [
			'import { client } from "library";',
			"",
			"const result = await client.list({",
			"\tlimit: 10,",
			"});",
			"console.log(result);",
		].join("\n"),
	},
);
