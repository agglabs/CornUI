import { useEffect, useState } from "react";
import { CodeBlock, type CodeFile } from "../components/CodeBlock";
import { Skeleton } from "../components/Skeleton";
import { Tabs } from "../components/Tabs";

export type View = "preview" | "code";

/** Podgląd albo kod. */
export function ViewSwitch({
	label,
	view,
	onChange,
}: {
	label: string;
	view: View;
	onChange: (view: View) => void;
}) {
	return (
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
	);
}

/** Kod przykładu, prosto z jego pliku. Pliki wczytują się dopiero tutaj. */
export function SourceCode({
	name,
	className,
}: {
	/** Nazwa funkcji albo `#id` strony. */
	name: string;
	className?: string;
}) {
	const [files, setFiles] = useState<CodeFile[]>();
	const [failed, setFailed] = useState(false);
	useEffect(() => {
		let current = true;
		import("./sources")
			.then(({ getSource }) => current && setFiles(getSource(name)))
			.catch(() => current && setFailed(true));
		return () => {
			current = false;
		};
	}, [name]);

	if (failed)
		return (
			<p className="text-sm text-muted-foreground">
				The code did not load. Refresh the page and try again.
			</p>
		);
	if (!files) return <Skeleton className="h-80 w-full rounded-panel" />;
	return (
		<div className={className}>
			<CodeBlock
				{...(files.length > 1
					? { files }
					: { title: files[0].name, code: files[0].code })}
				lineNumbers
				maxHeight={640}
			/>
		</div>
	);
}
