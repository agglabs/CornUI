import { useEffect, useState, useSyncExternalStore } from "react";
import { CodeBlock } from "../components/CodeBlock";
import { Skeleton } from "../components/Skeleton";
import { Tabs } from "../components/Tabs";
import { type Source } from "virtual:sources";

export type View = "preview" | "code";

type Language = "jsx" | "tsx";

const LANGUAGE_KEY = "code-language";
const listeners = new Set<() => void>();
let language: Language = readLanguage();

function readLanguage(): Language {
	try {
		return localStorage.getItem(LANGUAGE_KEY) === "tsx" ? "tsx" : "jsx";
	} catch {
		return "jsx"; // zablokowana pamięć przeglądarki
	}
}

/** Jeden wybór dla wszystkich przykładów, pamiętany w przeglądarce. */
function setLanguage(next: Language) {
	language = next;
	try {
		localStorage.setItem(LANGUAGE_KEY, next);
	} catch {
		// Wybór działa do odświeżenia strony.
	}
	listeners.forEach((listener) => listener());
}

const useLanguage = () =>
	useSyncExternalStore(
		(listener) => {
			listeners.add(listener);
			return () => listeners.delete(listener);
		},
		() => language,
	);

/** Podgląd albo kod, a przy kodzie jeszcze język. */
export function ViewSwitch({
	label,
	view,
	onChange,
}: {
	label: string;
	view: View;
	onChange: (view: View) => void;
}) {
	const current = useLanguage();
	return (
		<div className="flex flex-wrap items-center gap-2">
			{view === "code" && (
				<Tabs
					aria-label={`${label}: language`}
					variant="pill"
					size="sm"
					value={current}
					onValueChange={(value) => setLanguage(value as Language)}
					items={[
						{ value: "jsx", label: "JSX" },
						{ value: "tsx", label: "TypeScript" },
					]}
				/>
			)}
			<Tabs
				aria-label={`${label}: preview or code`}
				variant="pill"
				size="sm"
				value={view}
				onValueChange={(value) => onChange(value as View)}
				items={[
					{ value: "preview", label: "Preview" },
					{ value: "code", label: "Code" },
				]}
			/>
		</div>
	);
}

/** Kod przykładu, prosto z jego pliku. Składa go vite.sources.ts, a wczytuje się dopiero tutaj. */
export function SourceCode({
	name,
	className,
}: {
	/** Nazwa funkcji albo `#id` strony. */
	name: string;
	className?: string;
}) {
	const current = useLanguage();
	const [source, setSource] = useState<Source>();
	const [failed, setFailed] = useState(false);
	useEffect(() => {
		let active = true;
		import("virtual:sources")
			.then(({ default: all }) => active && setSource(all[name]))
			.catch(() => active && setFailed(true));
		return () => {
			active = false;
		};
	}, [name]);

	if (failed)
		return (
			<p className="text-sm text-muted-foreground">
				The code did not load. Refresh the page and try again.
			</p>
		);
	if (!source) return <Skeleton className="h-80 w-full rounded-panel" />;
	return (
		<div className={className}>
			<CodeBlock
				title={`${source.name}.${current}`}
				code={source[current]}
				lineNumbers
				maxHeight={640}
			/>
		</div>
	);
}
