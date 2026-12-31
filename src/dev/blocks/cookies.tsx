import { useState, type ComponentType } from "react";
import { Button } from "../../components/Button";
import {
	CookieConsent,
	type Consent,
	type CookieCategory,
	type CookieConsentProps,
} from "../../components/CookieConsent";
import { Header } from "../../components/Header";
import { Sketch } from "../../components/Sketch";
import { Block } from "./Block";
import { agglabsLogo } from "./header";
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

type ConsentProps = Pick<
	CookieConsentProps,
	"open" | "onOpenChange" | "onConsent" | "storageKey"
>;

export function CardConsent(props: ConsentProps) {
	return (
		<CookieConsent categories={categories} policyHref={here} {...props} />
	);
}

export function SketchConsent(props: ConsentProps) {
	return (
		<CookieConsent
			categories={categories}
			policyHref={here}
			description="Not this kind. Ours only remember your choices and, if you agree, show us how the site is used."
			image={
				<div className="flex justify-center overflow-hidden rounded-xl border border-border bg-background py-3">
					<Sketch name="cookie" className="h-32" />
				</div>
			}
			{...props}
		/>
	);
}

export function BarConsent(props: ConsentProps) {
	return (
		<CookieConsent
			layout="bar"
			categories={categories}
			policyHref={here}
			{...props}
		/>
	);
}

export function PillConsent(props: ConsentProps) {
	return (
		<CookieConsent
			layout="pill"
			categories={categories}
			policyHref={here}
			description="We use cookies to improve this site."
			{...props}
		/>
	);
}

export function WindowConsent(props: ConsentProps) {
	return (
		<CookieConsent
			layout="modal"
			categories={categories}
			policyHref={here}
			{...props}
		/>
	);
}

/** Zgoda na małej stronie. Niczego nie zapisuje w przeglądarce. */
function ConsentBlock({
	title,
	description,
	source,
	height = 420,
	startOpen = true,
	Consent: Example,
}: {
	title: string;
	description: string;
	source: string;
	height?: number;
	startOpen?: boolean;
	Consent: ComponentType<ConsentProps>;
}) {
	const [open, setOpen] = useState(startOpen);
	const [saved, setSaved] = useState<Consent>();
	const allowed = categories.filter(({ id }) => saved?.[id]);
	return (
		<Block
			title={title}
			description={
				saved && !open
					? `Allowed: ${allowed.map(({ label }) => label).join(", ")}`
					: description
			}
			source={source}
			actions={
				!open && (
					<Button
						variant="secondary"
						size="sm"
						onClick={() => setOpen(true)}
					>
						{saved ? "Show again" : "Show"}
					</Button>
				)
			}
		>
			<PreviewFrame label={`${title} preview`} height={height}>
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
				<Example
					storageKey={null}
					open={open}
					onOpenChange={setOpen}
					onConsent={setSaved}
				/>
			</PreviewFrame>
		</Block>
	);
}

export function CookieBlocks() {
	return (
		<div className="space-y-14">
			<ConsentBlock
				title="Card"
				description="In the corner, so people can keep reading."
				source="CardConsent"
				Consent={CardConsent}
			/>
			<ConsentBlock
				title="Card with a sketch"
				description="The same card with a drawing on top."
				source="SketchConsent"
				Consent={SketchConsent}
				height={520}
			/>
			<ConsentBlock
				title="Bar"
				description="Across the whole width at the bottom."
				source="BarConsent"
				Consent={BarConsent}
			/>
			<ConsentBlock
				title="Pill"
				description="One short line. Good for a simple site."
				source="PillConsent"
				Consent={PillConsent}
			/>
			<ConsentBlock
				title="Window"
				description="Covers the page until someone chooses."
				source="WindowConsent"
				Consent={WindowConsent}
				startOpen={false}
				height={520}
			/>
		</div>
	);
}
