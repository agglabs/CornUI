import { useState, type ElementType, type MouseEvent } from "react";
import { Alert } from "../../components/Alert";
import { ApiEndpoint } from "../../components/ApiEndpoint";
import { CodeBlock, type CodeFile } from "../../components/CodeBlock";
import {
	DocsHeading,
	DocsLayout,
	type DocsGroup,
} from "../../components/DocsLayout";
import { Header } from "../../components/Header";
import { Block } from "./Block";
import { agglabsLogo } from "./header";
import { PreviewFrame } from "./PreviewFrame";

const docsPath = "/docs";

const docsGroups: DocsGroup[] = [
	{
		title: "Start here",
		items: [
			{
				label: "Quickstart",
				href: docsPath,
				description: "Get your first answer from the API in minutes.",
				keywords: ["install", "start"],
			},
			{
				label: "API keys",
				href: `${docsPath}/api-keys`,
				description: "How the API knows that it is you.",
				keywords: ["token", "secret", "login"],
			},
		],
	},
	{
		title: "Guides",
		items: [
			{
				label: "Errors",
				href: `${docsPath}/errors`,
				description: "What each error means and what to do about it.",
				keywords: ["404", "401", "429", "limit"],
			},
		],
	},
	{
		title: "API reference",
		items: [
			{
				label: "Devices",
				href: `${docsPath}/devices`,
				description: "List, read and rename the devices on an account.",
				keywords: ["endpoint", "get", "patch"],
			},
		],
	},
];

const firstRequest: CodeFile[] = [
	{
		name: "JavaScript",
		language: "js",
		code: `const response = await fetch("https://api.example.com/v1/devices", {
  headers: { Authorization: \`Bearer \${process.env.API_KEY}\` },
});

console.log(await response.json());`,
	},
	{
		name: "cURL",
		language: "bash",
		code: `curl https://api.example.com/v1/devices \\
  -H "Authorization: Bearer $API_KEY"`,
	},
];

function QuickstartPage() {
	return (
		<>
			<p>
				You need an account and Node.js 20 or newer. Everything on this
				page is an example, so change it to your own API.
			</p>
			<DocsHeading>Save your key</DocsHeading>
			<p>
				Create a key in the panel and put it in a file named{" "}
				<code>.env</code> on your server.
			</p>
			<CodeBlock title=".env" language="bash" code="API_KEY=your-key" />
			<Alert icon="info">
				Never put the key in the code of a website. Anyone can read it
				there.
			</Alert>
			<DocsHeading>Send a request</DocsHeading>
			<p>This one asks for all devices on your account.</p>
			<CodeBlock files={firstRequest} />
			<DocsHeading>Read the answer</DocsHeading>
			<p>
				The answer is JSON. The devices are in <code>data</code>.
			</p>
			<CodeBlock
				language="json"
				code={`{
  "data": [{ "id": "dev_1", "name": "Front door", "online": true }]
}`}
			/>
			<DocsHeading>Next steps</DocsHeading>
			<ul>
				<li>
					Learn how to keep a key safe in{" "}
					<a href={`${docsPath}/api-keys`}>API keys</a>.
				</li>
				<li>
					See everything a device can do in{" "}
					<a href={`${docsPath}/devices`}>Devices</a>.
				</li>
			</ul>
		</>
	);
}

function ApiKeysPage() {
	return (
		<>
			<p>
				Every request needs a key in the <code>Authorization</code>{" "}
				header. Without it the answer is <code>401</code>.
			</p>
			<CodeBlock language="text" code="Authorization: Bearer your-key" />
			<DocsHeading>Create a key</DocsHeading>
			<ol>
				<li>Open Settings in the panel and go to API keys.</li>
				<li>Give the key a name, so you know where it is used.</li>
				<li>Copy it right away. You will see it only once.</li>
			</ol>
			<DocsHeading>Keep it safe</DocsHeading>
			<DocsHeading level={3}>Where to keep it</DocsHeading>
			<p>
				On a server, in an environment variable. Not in the code, not in
				Git and not in the browser.
			</p>
			<DocsHeading level={3}>When it leaks</DocsHeading>
			<p>
				Delete it in the panel and create a new one. The old key stops
				working right away.
			</p>
		</>
	);
}

function ErrorsPage() {
	return (
		<>
			<p>
				When something goes wrong, the status is 400 or higher and the
				answer says why.
			</p>
			<CodeBlock
				title="404"
				language="json"
				code={`{
  "error": { "code": "not_found", "message": "There is no such device." }
}`}
			/>
			<DocsHeading>Fix the request</DocsHeading>
			<p>Sending the same request again will not help here.</p>
			<ul>
				<li>
					<code>400</code> Something in the request is missing or
					wrong.
				</li>
				<li>
					<code>401</code> The key is missing or no longer works.
				</li>
				<li>
					<code>404</code> The thing you asked for does not exist.
				</li>
			</ul>
			<DocsHeading>Try again later</DocsHeading>
			<ul>
				<li>
					<code>429</code> Too many requests. Wait as many seconds as
					the <code>Retry-After</code> header says.
				</li>
				<li>
					<code>500</code> The problem is on our side.
				</li>
			</ul>
		</>
	);
}

const deviceJson = `{
  "id": "dev_1",
  "name": "Front door",
  "online": true
}`;

const missingJson = `{
  "error": { "code": "not_found", "message": "There is no such device." }
}`;

function DevicesPage() {
	return (
		<>
			<p>
				A device is anything connected to your account. All addresses
				start with <code>https://api.example.com</code>.
			</p>
			<ApiEndpoint
				title="List devices"
				method="GET"
				path="/v1/devices"
				description="All devices, the newest first."
				params={[
					{
						name: "limit",
						type: "number",
						description: "How many to return, up to 100.",
					},
					{
						name: "online",
						type: "boolean",
						description: "Only devices that are online now.",
					},
				]}
				request={firstRequest}
				response={[
					{
						name: "200",
						language: "json",
						code: `{
  "data": [{ "id": "dev_1", "name": "Front door", "online": true }]
}`,
					},
				]}
			/>
			<ApiEndpoint
				title="Get a device"
				method="GET"
				path="/v1/devices/{id}"
				description="One device by its ID."
				params={[
					{
						name: "id",
						type: "string",
						required: true,
						description: "The ID from the list of devices.",
					},
				]}
				response={[
					{ name: "200", language: "json", code: deviceJson },
					{ name: "404", language: "json", code: missingJson },
				]}
			/>
			<ApiEndpoint
				title="Rename a device"
				method="PATCH"
				path="/v1/devices/{id}"
				description="Changes only what you send."
				params={[
					{
						name: "name",
						type: "string",
						required: true,
						description: "The new name, up to 60 characters.",
					},
				]}
				request={[
					{
						name: "cURL",
						language: "bash",
						code: `curl -X PATCH https://api.example.com/v1/devices/dev_1 \\
  -H "Authorization: Bearer $API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{ "name": "Garden" }'`,
					},
				]}
				response={[
					{ name: "200", language: "json", code: deviceJson },
					{ name: "404", language: "json", code: missingJson },
				]}
			/>
		</>
	);
}

const docsContent: Record<string, ElementType> = {
	[docsPath]: QuickstartPage,
	[`${docsPath}/api-keys`]: ApiKeysPage,
	[`${docsPath}/errors`]: ErrorsPage,
	[`${docsPath}/devices`]: DevicesPage,
};

export function DocsPage({
	path = docsPath,
	linkComponent,
}: {
	path?: string;
	linkComponent?: ElementType;
}) {
	const Content = docsContent[path] ?? QuickstartPage;
	return (
		<DocsLayout
			groups={docsGroups}
			current={path}
			linkComponent={linkComponent}
		>
			<Content />
		</DocsLayout>
	);
}

/** Podgląd bez routera: linki zmieniają stronę tylko w ramce. */
export function DocsPreview({
	start = docsPath,
	height,
}: {
	start?: string;
	height: number;
}) {
	const [path, setPath] = useState(start);
	const onClick = (event: MouseEvent<HTMLDivElement>) => {
		const link = (event.target as HTMLElement).closest("a");
		const href = link?.getAttribute("href");
		if (!href) return;
		event.preventDefault();
		if (href.startsWith("#"))
			document.getElementById(href.slice(1))?.scrollIntoView();
		else if (href in docsContent) {
			setPath(href);
			event.currentTarget
				.querySelector('[role="region"]')
				?.scrollTo({ top: 0 });
		}
	};
	return (
		<div onClick={onClick}>
			<PreviewFrame label="Documentation preview" height={height}>
				<Header
					logo={agglabsLogo}
					logoHref={docsPath}
					logoLabel="agglabs"
					items={[{ label: "Documentation", href: docsPath }]}
				/>
				<DocsPage path={path} />
			</PreviewFrame>
		</div>
	);
}

export function DocsBlocks() {
	return (
		<Block
			title="Documentation"
			description="Click through the menu, or search. The header above comes from your own page."
			source="DocsPage"
			devices
		>
			<DocsPreview height={860} />
		</Block>
	);
}
