import { Button, buttonVariants } from "../../components/Button";
import { EmptyState } from "../../components/EmptyState";
import { Header } from "../../components/Header";
import { Block } from "./Block";
import { agglabsLogo } from "./header";
import { PreviewFrame } from "./PreviewFrame";

const here = "#error-pages";

export function NotFoundPage() {
	return (
		<EmptyState
			size="lg"
			headingLevel={2}
			sketch="not-found"
			title="This page is not here"
			description="The link may be old, or the page has moved."
			actions={
				<>
					<a href={here} className={buttonVariants()}>
						Go to homepage
					</a>
					<a
						href={here}
						className={buttonVariants({ variant: "secondary" })}
					>
						Contact us
					</a>
				</>
			}
		/>
	);
}

export function NoAccessPage() {
	return (
		<EmptyState
			size="lg"
			headingLevel={2}
			sketch="lock"
			title="You can’t open this page"
			description="Ask the owner to give your account access."
			actions={<Button>Request access</Button>}
		/>
	);
}

export function OfflinePage() {
	return (
		<EmptyState
			size="lg"
			headingLevel={2}
			sketch="plug"
			title="You are offline"
			description="Check your connection and try again."
			actions={<Button>Try again</Button>}
		/>
	);
}

const errors = [
	{
		title: "Not found",
		description: "For links that lead nowhere.",
		source: "NotFoundPage",
		Page: NotFoundPage,
	},
	{
		title: "No access",
		description: "For pages that need permission.",
		source: "NoAccessPage",
		Page: NoAccessPage,
	},
	{
		title: "Offline",
		description: "For when nothing can load.",
		source: "OfflinePage",
		Page: OfflinePage,
	},
];

export function ErrorBlocks() {
	return (
		<div className="space-y-14">
			{errors.map(({ Page, ...block }) => (
				<Block key={block.title} {...block}>
					<PreviewFrame label={`${block.title} preview`} height={580}>
						<div className="flex min-h-full flex-col">
							<Header
								logo={agglabsLogo}
								logoHref={here}
								logoLabel="agglabs"
								cta={<Button size="sm">Get in touch</Button>}
							/>
							<div className="flex flex-1 items-center">
								<Page />
							</div>
						</div>
					</PreviewFrame>
				</Block>
			))}
		</div>
	);
}
