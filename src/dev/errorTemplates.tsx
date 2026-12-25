import { type ReactNode } from "react";
import { Button, buttonVariants } from "../components/Button";
import { EmptyState } from "../components/EmptyState";
import { Header } from "../components/Header";
import { type SketchName } from "../components/Sketch";
import { agglabsLogo } from "./headerTemplates";
import { PreviewFrame } from "./PreviewFrame";

const here = "#error-pages";

const errors: {
	name: string;
	sketch: SketchName;
	title: string;
	description: string;
	actions: ReactNode;
}[] = [
	{
		name: "Not found",
		sketch: "not-found",
		title: "This page is not here",
		description: "The link may be old, or the page has moved.",
		actions: (
			<>
				<a href={here} className={buttonVariants()}>
					Go to homepage
				</a>
				<a
					href={here}
					className={buttonVariants({ variant: "outline" })}
				>
					Contact us
				</a>
			</>
		),
	},
	{
		name: "No access",
		sketch: "lock",
		title: "You can’t open this page",
		description: "Ask the owner to give your account access.",
		actions: <Button>Request access</Button>,
	},
	{
		name: "Offline",
		sketch: "plug",
		title: "You are offline",
		description: "Check your connection and try again.",
		actions: <Button>Try again</Button>,
	},
];

export function ErrorTemplates() {
	return (
		<div className="space-y-14">
			{errors.map(({ name, ...error }) => (
				<section key={name} aria-label={name}>
					<h2 className="font-medium">{name}</h2>
					<PreviewFrame
						label={`${name} preview`}
						height={580}
						className="mt-4"
					>
						<div className="flex min-h-full flex-col">
							<Header
								logo={agglabsLogo}
								logoHref={here}
								logoLabel="agglabs"
								cta={<Button size="sm">Get in touch</Button>}
							/>
							<EmptyState
								size="lg"
								className="flex-1 py-10"
								{...error}
							/>
						</div>
					</PreviewFrame>
				</section>
			))}
		</div>
	);
}
