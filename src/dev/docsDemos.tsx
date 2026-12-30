import { type ReactNode } from "react";
import { ApiEndpoint } from "../components/ApiEndpoint";
import { AskAi } from "../components/AskAi";
import { DocsHeading, DocsLayout } from "../components/DocsLayout";
import { TableOfContents } from "../components/TableOfContents";
import { PreviewFrame } from "./blocks/PreviewFrame";

function DocsLayoutDemo() {
	return (
		<PreviewFrame label="DocsLayout preview" height={620}>
			<DocsLayout
				top="0px"
				searchKeybind={null}
				current="#docs-layout"
				actions={
					<AskAi
						prompt="Read https://cornui.dev and help me with it."
						copyText="Put your text between the tags."
					/>
				}
				groups={[
					{
						title: "Start here",
						items: [
							{
								label: "Introduction",
								href: "#docs-layout",
								description: "What it is and who it is for.",
							},
							{ label: "Installation", href: "#installation" },
						],
					},
					{
						title: "Devices",
						items: [
							{ label: "How it works", href: "#how-it-works" },
							{
								label: "ESP32",
								items: [
									{ label: "Connect", href: "#connect" },
									{ label: "Buttons", href: "#buttons" },
								],
							},
						],
					},
				]}
			>
				<p>
					Put your text between the tags. Paragraphs, lists and{" "}
					<code>code</code> already look right.
				</p>
				<DocsHeading>A heading</DocsHeading>
				<p>It shows up in the list on the right by itself.</p>
				<DocsHeading level={3}>A smaller one</DocsHeading>
				<ul>
					<li>Every heading has its own link.</li>
					<li>Previous and Next come from the menu.</li>
				</ul>
			</DocsLayout>
		</PreviewFrame>
	);
}

function TableOfContentsDemo() {
	return (
		<div className="flex gap-12">
			<div className="min-w-0 flex-1 space-y-4 text-sm text-muted-foreground">
				<DocsHeading>Before you start</DocsHeading>
				<p>The list marks the heading you are reading now.</p>
				<DocsHeading>Set it up</DocsHeading>
				<p>
					Give each heading an ID, and use the same one in the list.
				</p>
				<DocsHeading level={3}>On a phone</DocsHeading>
				<p>Hide the list there, the text needs the whole width.</p>
			</div>
			<TableOfContents
				items={[
					{ id: "before-you-start", label: "Before you start" },
					{ id: "set-it-up", label: "Set it up" },
					{ id: "on-a-phone", label: "On a phone", level: 3 },
				]}
				className="w-40 shrink-0"
			/>
		</div>
	);
}

function ApiEndpointDemo() {
	return (
		<ApiEndpoint
			title="Delete a device"
			method="DELETE"
			path="/v1/devices/{id}"
			description="Removes the device from the account. This cannot be undone."
			params={[
				{
					name: "id",
					type: "string",
					required: true,
					description: "The ID from the list of devices.",
				},
			]}
			request={[
				{
					name: "JavaScript",
					language: "js",
					code: `await fetch("https://api.example.com/v1/devices/dev_1", {
  method: "DELETE",
  headers: { Authorization: \`Bearer \${process.env.API_KEY}\` },
});`,
				},
				{
					name: "cURL",
					language: "bash",
					code: `curl -X DELETE https://api.example.com/v1/devices/dev_1 \\
  -H "Authorization: Bearer $API_KEY"`,
				},
			]}
			response={[
				{
					name: "200",
					language: "json",
					code: `{ "deleted": true }`,
				},
			]}
		/>
	);
}

export const docsComponents: {
	id: string;
	name: string;
	description: string;
	render: () => ReactNode;
}[] = [
	{
		id: "docs-layout",
		name: "DocsLayout",
		description:
			"The frame of a documentation page: menu, search, text, list of headings and links to the next page.",
		render: () => <DocsLayoutDemo />,
	},
	{
		id: "ask-ai",
		name: "AskAi",
		description:
			"Opens ChatGPT, Claude or Grok with a question that you prepared. It can also copy the page.",
		render: () => (
			<AskAi
				prompt="Read https://cornui.dev and help me build a page with it."
				copyText="Everything on this page as plain text."
			/>
		),
	},
	{
		id: "table-of-contents",
		name: "TableOfContents",
		description: "Headings of a long page. Marks the one you are reading.",
		render: () => <TableOfContentsDemo />,
	},
	{
		id: "api-endpoint",
		name: "ApiEndpoint",
		description:
			"One address of an API with its parameters, request and answer.",
		render: () => <ApiEndpointDemo />,
	},
];
