import { useState } from "react";
import { Button } from "../components/Button";
import {
	CookieConsent,
	type Consent,
	type CookieCategory,
	type CookieConsentProps,
} from "../components/CookieConsent";
import { Header } from "../components/Header";
import { Sketch } from "../components/Sketch";
import { agglabsLogo } from "./headerTemplates";
import { PreviewFrame } from "./PreviewFrame";

const here = "#cookies";

const categories: CookieCategory[] = [
	{
		id: "necessary",
		label: "Necessary",
		description: "Sign-in and security. Always on.",
		required: true,
	},
	{
		id: "analytics",
		label: "Analytics",
		description: "Shows us which pages people read.",
	},
	{
		id: "marketing",
		label: "Marketing",
		description: "Measures our ads on other sites.",
	},
];

function Preview({
	title,
	hint,
	height = 420,
	startOpen = true,
	...consent
}: Omit<CookieConsentProps, "title" | "categories"> & {
	title: string;
	hint: string;
	height?: number;
	startOpen?: boolean;
}) {
	const [open, setOpen] = useState(startOpen);
	const [saved, setSaved] = useState<Consent>();
	const allowed = categories.filter(({ id }) => saved?.[id]);
	return (
		<section aria-label={title}>
			<div className="flex min-h-9 items-center justify-between gap-4">
				<div>
					<h2 className="font-medium">{title}</h2>
					<p className="mt-1 text-sm text-muted-foreground">
						{saved && !open
							? `Allowed: ${allowed.map(({ label }) => label).join(", ")}`
							: hint}
					</p>
				</div>
				{!open && (
					<Button
						variant="outline"
						size="sm"
						onClick={() => setOpen(true)}
					>
						{saved ? "Show again" : "Show"}
					</Button>
				)}
			</div>
			<PreviewFrame
				label={`${title} preview`}
				height={height}
				className="mt-4"
			>
				<Header
					logo={agglabsLogo}
					logoHref={here}
					logoLabel="agglabs"
					cta={<Button size="sm">Get in touch</Button>}
				/>
				<div
					aria-hidden="true"
					className="mx-auto grid max-w-page grid-cols-2 gap-4 p-4 @4xl:px-6"
				>
					{[0, 1, 2, 3].map((tile) => (
						<div
							key={tile}
							className="h-44 rounded-panel border border-border bg-surface"
						/>
					))}
				</div>
				<CookieConsent
					categories={categories}
					policyHref={here}
					storageKey={null}
					open={open}
					onOpenChange={setOpen}
					onConsent={setSaved}
					{...consent}
				/>
			</PreviewFrame>
		</section>
	);
}

export function CookieTemplates() {
	return (
		<div className="space-y-14">
			<Preview
				title="Card"
				hint="In the corner, so people can keep reading."
			/>
			<Preview
				title="Card with a sketch"
				hint="The same card with a drawing on top."
				image={
					<div className="flex justify-center overflow-hidden rounded-xl border border-border bg-background py-3">
						<Sketch name="cookie" className="h-32" />
					</div>
				}
				description="Not this kind. Ours only remember your choices and, if you agree, show us how the site is used."
				height={520}
			/>
			<Preview
				title="Bar"
				hint="Across the whole width at the bottom."
				layout="bar"
			/>
			<Preview
				title="Pill"
				hint="One short line. Good for a simple site."
				layout="pill"
				description="We use cookies to improve this site."
			/>
			<Preview
				title="Window"
				hint="Covers the page until someone chooses."
				layout="modal"
				startOpen={false}
				height={520}
			/>
		</div>
	);
}
