import { Badge } from "../components/Badge";
import { Card } from "../components/Card";
import { CodeBlock } from "../components/CodeBlock";
import { DocsHeading } from "../components/DocsLayout";
import { Icon } from "../components/Icon";
import { Readme } from "./Markdown";
import { areas } from "./pages";
import { hrefOf } from "./links";
import { Tokens } from "./tokens";

/** Strona główna: czym jest biblioteka i co w niej jest. */
export function Introduction() {
	return (
		<>
			<CodeBlock
				language="bash"
				code="npm install github:agglabs/CornUI"
			/>
			<p>
				Works with React 18 and 19, in Vite and Next.js, with or without
				Tailwind in your app. Start with the{" "}
				<a href={hrefOf("installation")}>installation</a>, or open any
				component below. Each one has an example, its code and a list of
				props.
			</p>
			{areas.map((area) => (
				<section key={area.name}>
					<DocsHeading>{area.name}</DocsHeading>
					<p className="mt-2">{area.description}</p>
					<div className="mt-6 grid gap-4 @4xl:grid-cols-2">
						{area.categories.map((category) => (
							<Group
								key={category.name}
								name={category.name}
								icon={category.icon}
								pages={category.pages}
							/>
						))}
						{area.blocks.length > 0 && (
							<Group
								name="Blocks"
								icon="layers"
								pages={area.blocks}
							/>
						)}
					</div>
				</section>
			))}
		</>
	);
}

function Group({
	name,
	icon,
	pages,
}: {
	name: string;
	icon: (typeof areas)[number]["categories"][number]["icon"];
	pages: { id: string; name: string }[];
}) {
	return (
		<Card className="gap-4 p-6">
			<h3 className="flex items-center gap-3 font-medium text-foreground">
				<Icon name={icon} className="size-5 shrink-0" />
				{name}
			</h3>
			<div className="flex flex-wrap gap-1.5">
				{pages.map((page) => (
					<Badge
						key={page.id}
						variant="secondary"
						href={hrefOf(page.id)}
					>
						{page.name}
					</Badge>
				))}
			</div>
		</Card>
	);
}

export function Installation() {
	return (
		<>
			<DocsHeading>Install</DocsHeading>
			<Readme name="Install" />
			<DocsHeading>Add the styles</DocsHeading>
			<Readme name="Add the styles" />
			<DocsHeading>Use it</DocsHeading>
			<Readme name="Use it" />
			<DocsHeading>Good to know</DocsHeading>
			<Readme name="Good to know" />
		</>
	);
}

export function Theming() {
	return (
		<>
			<DocsHeading>Light and dark</DocsHeading>
			<Readme name="Light and dark" />
			<DocsHeading>Change the look</DocsHeading>
			<Readme name="Change the look" />
			<DocsHeading>Colors</DocsHeading>
			<Tokens />
		</>
	);
}
