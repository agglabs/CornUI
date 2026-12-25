import { useState, type ReactNode } from "react";
import { Button } from "../components/Button";
import { Header } from "../components/Header";
import { banners } from "./banners";
import { agglabsLogo } from "./headerTemplates";
import { PreviewFrame } from "./PreviewFrame";

const links = ["Products", "Resources", "Company"].map((label) => ({
	label,
	href: "#banners",
}));

/** Mała strona z paskiem, headerem i treścią do przewijania. */
function Preview({
	title,
	description,
	children,
}: {
	title: string;
	description: string;
	children: (onDismiss: () => void) => ReactNode;
}) {
	const [round, setRound] = useState(0);
	const [dismissed, setDismissed] = useState(false);
	return (
		<section>
			<div className="flex min-h-9 items-center justify-between gap-4">
				<div>
					<h2 className="font-medium">{title}</h2>
					<p className="mt-1 text-sm text-muted-foreground">
						{description}
					</p>
				</div>
				{dismissed && (
					<Button
						variant="outline"
						size="sm"
						onClick={() => {
							setRound(round + 1);
							setDismissed(false);
						}}
					>
						Show again
					</Button>
				)}
			</div>
			<PreviewFrame
				label={`${title} preview`}
				height={300}
				className="mt-4"
			>
				{/* Klucz na całości: po „Show again” pasek zaczyna od nowa. */}
				<div key={round}>
					{children(() => setDismissed(true))}
					<Header
						logo={agglabsLogo}
						logoHref="#banners"
						logoLabel="agglabs"
						items={links}
						cta={<Button size="sm">Get in touch</Button>}
					/>
					<div aria-hidden="true" className="space-y-3 p-4 @3xl:p-6">
						{[
							"w-1/3",
							"w-2/3",
							"w-1/2",
							"w-3/5",
							"w-2/5",
							"w-3/4",
						].map((width) => (
							<div
								key={width}
								className={`${width} h-10 rounded-control bg-surface`}
							/>
						))}
					</div>
				</div>
			</PreviewFrame>
		</section>
	);
}

export function BannerTemplates() {
	return (
		<div className="space-y-14">
			{banners.map(({ value, title, description, render }) => (
				<Preview key={value} title={title} description={description}>
					{(onDismiss) => render({ href: "#banners", onDismiss })}
				</Preview>
			))}
		</div>
	);
}
