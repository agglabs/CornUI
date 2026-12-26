import { useState, type MouseEvent, type ReactNode } from "react";
import { Header } from "../../components/Header";
import { agglabsLogo } from "./header";
import { PreviewFrame } from "./PreviewFrame";

/** Kilka stron w jednym podglądzie, bez routera. Linki zmieniają stronę tylko w ramce. */
export function SitePreview({
	label,
	start,
	height,
	hasPage,
	children,
}: {
	label: string;
	/** Adres pierwszej strony. */
	start: string;
	height: number;
	/** Czy pod tym adresem jest strona. Inne linki nic nie robią. */
	hasPage: (path: string) => boolean;
	children: (path: string) => ReactNode;
}) {
	const [path, setPath] = useState(start);
	const onClick = (event: MouseEvent<HTMLDivElement>) => {
		const link = (event.target as HTMLElement).closest("a");
		const href = link?.getAttribute("href");
		if (!href) return;
		event.preventDefault();
		if (href.startsWith("#"))
			document.getElementById(href.slice(1))?.scrollIntoView();
		else if (hasPage(href)) {
			setPath(href);
			event.currentTarget
				.querySelector('[role="region"]')
				?.scrollTo({ top: 0 });
		}
	};
	return (
		<div onClick={onClick}>
			<PreviewFrame label={`${label} preview`} height={height}>
				<Header
					logo={agglabsLogo}
					logoHref={start}
					logoLabel="agglabs"
					items={[{ label, href: start }]}
				/>
				{children(path)}
			</PreviewFrame>
		</div>
	);
}
