import { type ReactNode } from "react";
import { DocsHeading } from "../components/DocsLayout";

/** Jeden przykład z nagłówkiem na stronie komponentu. */
export function Example({
	title,
	children,
}: {
	title: string;
	children: ReactNode;
}) {
	return (
		<section>
			<DocsHeading level={3} className="mb-5">
				{title}
			</DocsHeading>
			{children}
		</section>
	);
}
