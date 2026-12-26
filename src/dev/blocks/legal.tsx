import { type ElementType } from "react";
import {
	LegalPage,
	type LegalPageProps,
	type LegalSection,
} from "../../components/LegalPage";
import { Table } from "../../components/Table";
import { Block } from "./Block";
import { SitePreview } from "./SitePreview";

const legalPath = "/legal";
const termsPath = `${legalPath}/terms-of-service`;
const privacyPath = `${legalPath}/privacy-policy`;
const cookiesPath = `${legalPath}/cookie-policy`;
const processingPath = `${legalPath}/data-processing-agreement`;
const gdprPath = `${legalPath}/gdpr-compliance`;

const legalCompany = "[Company name]";
const legalAddress = "[street, city, country]";
const legalNumber = "[company number]";
const legalEmail = "privacy@example.com";

const mailLink = <a href={`mailto:${legalEmail}`}>{legalEmail}</a>;

const legalDocuments = [
	{ label: "Terms of Service", href: termsPath },
	{ label: "Privacy Policy", href: privacyPath },
	{ label: "Cookie Policy", href: cookiesPath },
	{ label: "Data Processing", href: processingPath },
	{ label: "GDPR", href: gdprPath },
];

const termsSections: LegalSection[] = [
	{
		title: "Who we are",
		content: (
			<p>
				These terms are an agreement between you and {legalCompany},{" "}
				{legalAddress}, registered under {legalNumber}. By creating an
				account you accept them.
			</p>
		),
	},
	{
		title: "Your account",
		content: (
			<ul>
				<li>You need to be at least [18] years old.</li>
				<li>Give us correct details and keep them up to date.</li>
				<li>
					Keep your password to yourself. Tell us right away when you
					think someone else is using your account.
				</li>
			</ul>
		),
	},
	{
		title: "Using the service",
		content: (
			<>
				<p>You can use the service for anything legal. Do not:</p>
				<ul>
					<li>break into other accounts or our systems,</li>
					<li>send content that is illegal or harms others,</li>
					<li>overload the service on purpose,</li>
					<li>resell it without our written consent.</li>
				</ul>
			</>
		),
	},
	{
		title: "Prices and payments",
		content: (
			<>
				<p>
					You see the full price with tax before you pay. A
					subscription renews every [month] until you cancel it.
				</p>
				<p>
					When you cancel, the service works until the end of the time
					you have paid for. We tell you about a new price at least
					[30 days] ahead.
				</p>
			</>
		),
	},
	{
		title: "Right to withdraw",
		content: (
			<p>
				If you are a consumer in the European Union, you can withdraw
				within 14 days of the purchase without giving a reason. Write to
				us and we return the money within 14 days. [Describe the
				exceptions that apply to your product.]
			</p>
		),
	},
	{
		title: "Your content",
		content: (
			<p>
				What you put in the service stays yours. You let us store and
				show it only as far as we need to run the service for you.
			</p>
		),
	},
	{
		title: "Our content",
		content: (
			<p>
				The software, the name and the logo belong to {legalCompany}.
				Parts released as open source follow their own license.
			</p>
		),
	},
	{
		title: "When something does not work",
		content: (
			<>
				<p>
					We do our best to keep the service running, but breaks
					happen. Report a problem to {mailLink} and we answer within
					[14 days].
				</p>
				<p>
					[Describe your liability here.] Nothing in these terms takes
					away the rights that consumers have by law.
				</p>
			</>
		),
	},
	{
		title: "Closing an account",
		content: (
			<p>
				You can close your account at any time in Settings. We can close
				it when someone breaks these terms, and we say why. Except for
				serious cases, we give a warning first.
			</p>
		),
	},
	{
		title: "Changes to the terms",
		content: (
			<p>
				We tell you about important changes by email at least [30 days]
				ahead. If you do not agree, you can close your account before
				they start.
			</p>
		),
	},
	{
		title: "Law and disputes",
		content: (
			<p>
				These terms follow the law of [country]. If you are a consumer,
				you also keep the protection of the law where you live.
			</p>
		),
	},
];

const privacySections: LegalSection[] = [
	{
		title: "Who is responsible",
		content: (
			<p>
				The controller of your data is {legalCompany}, {legalAddress}.
				In any matter about your data write to {mailLink}.
			</p>
		),
	},
	{
		title: "What we collect and why",
		content: (
			<Table
				size="sm"
				aria-label="Data we collect"
				getRowId={(row) => row.data}
				columns={[
					{ key: "data", header: "Data" },
					{ key: "why", header: "Why" },
					{ key: "basis", header: "Legal basis" },
				]}
				data={[
					{
						data: "Name and email",
						why: "To run your account",
						basis: "Contract",
					},
					{
						data: "Payment details",
						why: "Invoices and taxes",
						basis: "Legal duty",
					},
					{
						data: "IP address and logs",
						why: "Security",
						basis: "Legitimate interest",
					},
					{
						data: "Pages you visit",
						why: "To make the site better",
						basis: "Your consent",
					},
				]}
			/>
		),
	},
	{
		title: "How long we keep it",
		content: (
			<ul>
				<li>Account data: until you close the account.</li>
				<li>Invoices: [as many years as the tax law requires].</li>
				<li>Security logs: [90 days].</li>
				<li>Statistics: until you take back your consent.</li>
			</ul>
		),
	},
	{
		title: "Who we share it with",
		content: (
			<>
				<p>
					We do not sell your data. Only companies that help us run
					the service get what they need:
				</p>
				<ul>
					<li>[hosting company], servers in [country],</li>
					<li>[payment company], payments,</li>
					<li>[email company], messages from us.</li>
				</ul>
			</>
		),
	},
	{
		title: "Data outside the EU",
		content: (
			<p>
				[Say whether data leaves the European Economic Area. If it does,
				name the country and the protection, for example standard
				contractual clauses.]
			</p>
		),
	},
	{
		title: "Your rights",
		content: (
			<>
				<p>You can ask us to:</p>
				<ul>
					<li>show you your data and give you a copy,</li>
					<li>correct it or delete it,</li>
					<li>limit how we use it, or stop using it,</li>
					<li>move it to another company.</li>
				</ul>
				<p>
					You can take back your consent at any time. We answer within
					one month. You can also complain to the data protection
					authority in your country.
				</p>
			</>
		),
	},
	{
		title: "Automated decisions",
		content: (
			<p>
				[Say whether you make decisions about people without a human,
				including profiling. If not, write that you do not.]
			</p>
		),
	},
	{
		title: "Cookies",
		content: (
			<p>
				All cookies and how to change your choice are in the{" "}
				<a href={cookiesPath}>Cookie Policy</a>.
			</p>
		),
	},
];

const cookieSections: LegalSection[] = [
	{
		title: "What cookies are",
		content: (
			<p>
				Small files that a website saves in your browser. We also use
				the memory of the browser in the same way, so this page is about
				both.
			</p>
		),
	},
	{
		title: "What we use",
		content: (
			<Table
				size="sm"
				aria-label="Cookies we use"
				getRowId={(row) => row.name}
				columns={[
					{ key: "name", header: "Name" },
					{ key: "why", header: "What for" },
					{ key: "time", header: "How long" },
				]}
				data={[
					{
						name: "[session]",
						why: "Keeps you signed in",
						time: "[30 days]",
					},
					{
						name: "cookie-consent",
						why: "Remembers your choice",
						time: "Until you clear it",
					},
					{
						name: "[analytics]",
						why: "Counts visits",
						time: "[13 months]",
					},
				]}
			/>
		),
	},
	{
		title: "What needs your consent",
		content: (
			<p>
				Necessary cookies are always on, because the site does not work
				without them. Everything else is off until you agree. Saying no
				does not limit the site.
			</p>
		),
	},
	{
		title: "Changing your mind",
		content: (
			<p>
				[Say where to open the settings again, for example a link in the
				footer.] You can also delete cookies in your browser.
			</p>
		),
	},
];

const processingSections: LegalSection[] = [
	{
		title: "Who this is for",
		content: (
			<p>
				This agreement is for companies that keep personal data of other
				people in our service. You are the controller, and{" "}
				{legalCompany} is the processor.
			</p>
		),
	},
	{
		title: "What we process",
		content: (
			<ul>
				<li>Whose data: [your customers and employees].</li>
				<li>Which data: [names, emails, device data].</li>
				<li>What for: running the service for you.</li>
				<li>How long: as long as you use the service.</li>
			</ul>
		),
	},
	{
		title: "What we promise",
		content: (
			<ul>
				<li>We use the data only on your written instructions.</li>
				<li>People with access have to keep it secret.</li>
				<li>
					We help you answer requests from people about their data.
				</li>
				<li>
					We give you what you need to check that we keep this
					agreement, and allow audits.
				</li>
			</ul>
		),
	},
	{
		title: "Security",
		content: (
			<p>
				[List what you really do, for example encryption, backups and
				limited access.]
			</p>
		),
	},
	{
		title: "Other companies we use",
		content: (
			<p>
				You agree to the companies on the list in our{" "}
				<a href={privacyPath}>Privacy Policy</a>. We tell you about a
				new one at least [30 days] ahead, and you can object. They
				follow the same rules as we do.
			</p>
		),
	},
	{
		title: "When data leaks",
		content: (
			<p>
				We tell you without undue delay after we find out, and within
				[48 hours] at the latest. We say what happened, whose data it is
				and what we are doing.
			</p>
		),
	},
	{
		title: "When you leave",
		content: (
			<p>
				You choose whether we return the data or delete it. We do it
				within [30 days], unless the law tells us to keep it.
			</p>
		),
	},
];

const gdprSections: LegalSection[] = [
	{
		title: "What GDPR is",
		content: (
			<p>
				The law of the European Union that protects personal data. This
				page shows how we follow it in practice.
			</p>
		),
	},
	{
		title: "What we do",
		content: (
			<ul>
				<li>We collect only what we need.</li>
				<li>We ask for consent before anything optional.</li>
				<li>We write down what we process and why.</li>
				<li>[Add what else you really do.]</li>
			</ul>
		),
	},
	{
		title: "How to use your rights",
		content: (
			<ol>
				<li>Write to {mailLink} from the email of your account.</li>
				<li>Say what you need, for example a copy of your data.</li>
				<li>We answer within one month, free of charge.</li>
			</ol>
		),
	},
	{
		title: "Who to ask",
		content: (
			<p>
				[Name the data protection officer, or say that you do not need
				one.] You can also complain to the authority in your country.
			</p>
		),
	},
];

const legalContent: Record<
	string,
	Pick<LegalPageProps, "title" | "updated" | "description" | "sections">
> = {
	[termsPath]: {
		title: "Terms of Service",
		updated: "2026-12-26",
		description: "The rules for using our products and website.",
		sections: termsSections,
	},
	[privacyPath]: {
		title: "Privacy Policy",
		updated: "2026-12-26",
		description: "What we know about you, why, and what you can do.",
		sections: privacySections,
	},
	[cookiesPath]: {
		title: "Cookie Policy",
		updated: "2026-12-26",
		description: "What this website saves in your browser.",
		sections: cookieSections,
	},
	[processingPath]: {
		title: "Data Processing Agreement",
		updated: "2026-12-26",
		description: "For companies that keep data of other people with us.",
		sections: processingSections,
	},
	[gdprPath]: {
		title: "GDPR Compliance",
		updated: "2026-12-26",
		description: "How we protect personal data in the European Union.",
		sections: gdprSections,
	},
};

export function LegalDocumentPage({
	path = termsPath,
	linkComponent,
}: {
	path?: string;
	linkComponent?: ElementType;
}) {
	return (
		<main>
			<LegalPage
				{...(legalContent[path] ?? legalContent[termsPath])}
				documents={legalDocuments}
				current={path}
				linkComponent={linkComponent}
				contact={
					<p>
						Questions? Write to {mailLink} or to {legalCompany},{" "}
						{legalAddress}.
					</p>
				}
			/>
		</main>
	);
}

export function LegalBlocks() {
	return (
		<Block
			title="Legal"
			description="Replace everything in square brackets, and let a lawyer read it before you publish."
			source="LegalDocumentPage"
			devices
		>
			<SitePreview
				label="Legal"
				start={termsPath}
				height={900}
				hasPage={(path) => path in legalContent}
			>
				{(path) => <LegalDocumentPage path={path} />}
			</SitePreview>
		</Block>
	);
}
