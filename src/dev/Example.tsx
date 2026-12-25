import { type ReactNode } from "react";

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
			<h2 className="mb-5 font-medium">{title}</h2>
			{children}
		</section>
	);
}
