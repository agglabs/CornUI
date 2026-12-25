import { CodeBlock } from "../components/CodeBlock";
import { NumberInput } from "../components/NumberInput";
import { TagInput, type TagPerson } from "../components/TagInput";
import { Example } from "./Example";

export function NumberInputDemo() {
	return (
		<div className="space-y-14">
			<Example title="With limits, units and decimals">
				<div className="grid max-w-3xl gap-6 sm:grid-cols-3">
					<NumberInput
						label="Devices"
						hint="From 1 to 20"
						defaultValue={2}
						min={1}
						max={20}
					/>
					<NumberInput
						label="Altitude"
						hint="Steps of 50"
						defaultValue={400}
						min={0}
						max={2000}
						step={50}
						unit="m"
					/>
					<NumberInput
						label="Exposure"
						hint="Also below zero"
						defaultValue={0}
						min={-3}
						max={3}
						step={0.1}
						unit="EV"
					/>
				</div>
			</Example>
			<Example title="Sizes">
				<div className="grid max-w-3xl items-center gap-6 sm:grid-cols-3">
					<NumberInput
						aria-label="Small"
						size="sm"
						defaultValue={1}
					/>
					<NumberInput aria-label="Medium" defaultValue={1} />
					<NumberInput
						aria-label="Large"
						size="lg"
						defaultValue={1}
					/>
				</div>
			</Example>
			<Example title="Error and disabled">
				<div className="grid max-w-3xl items-start gap-6 sm:grid-cols-3">
					<NumberInput
						label="Seats"
						placeholder="0"
						error="Enter how many people"
						min={0}
					/>
					<NumberInput
						label="Plan limit"
						defaultValue={10}
						disabled
					/>
				</div>
			</Example>
		</div>
	);
}

const people: Record<string, TagPerson> = {
	"anna@example.com": {
		name: "Anna Kowalska",
		src: "https://i.pravatar.cc/150?img=47",
	},
	"jan@example.com": {
		name: "Jan Nowak",
		src: "https://i.pravatar.cc/150?img=12",
	},
	"ewa@example.com": { name: "Ewa Lis" },
};

const checkEmail = (tag: string) =>
	/^\S+@\S+\.\S+$/.test(tag) ? undefined : `“${tag}” is not an email address`;

export function TagInputDemo() {
	return (
		<div className="max-w-xl space-y-14">
			<Example title="Any text">
				<TagInput
					label="Tags"
					hint="Press Enter or a comma to add one"
					placeholder="Add a tag"
					defaultValue={["drone", "camera", "outdoor"]}
				/>
			</Example>
			<Example title="People with pictures">
				<TagInput
					label="Invite people"
					hint="Without a picture you see initials. You can paste a whole list."
					placeholder="name@example.com"
					validate={checkEmail}
					getPerson={(email) => people[email]}
					defaultValue={Object.keys(people)}
				/>
			</Example>
			<Example title="At most three">
				<TagInput
					label="Favorite devices"
					max={3}
					defaultValue={["XR-1", "M5Stick"]}
				/>
			</Example>
			<Example title="Sizes and disabled">
				<div className="grid gap-4">
					<TagInput
						aria-label="Small"
						size="sm"
						defaultValue={["small", "one"]}
					/>
					<TagInput
						aria-label="Large"
						size="lg"
						defaultValue={["large", "two"]}
					/>
					<TagInput
						aria-label="Disabled"
						disabled
						defaultValue={["locked"]}
					/>
				</div>
			</Example>
		</div>
	);
}

const example = `import { useState } from "react";
import { Button, NumberInput } from "cornui";

// Asks how many devices to add.
export function AddDevices({ onAdd }) {
	const [count, setCount] = useState(1);

	return (
		<>
			<NumberInput
				label="Devices"
				min={1}
				max={20}
				value={count}
				onValueChange={setCount}
			/>
			<Button onClick={() => onAdd(count)}>Add</Button>
		</>
	);
}`;

export function CodeBlockDemo() {
	return (
		<div className="space-y-14">
			<Example title="Title, line numbers and marked lines">
				<CodeBlock
					title="AddDevices.tsx"
					code={example}
					lineNumbers
					highlightLines={[6, 14, 15]}
				/>
			</Example>
			<Example title="Several files">
				<CodeBlock
					files={[
						{
							name: "npm",
							language: "bash",
							code: "npm install github:agglabs/CornUI",
						},
						{
							name: "pnpm",
							language: "bash",
							code: "pnpm add github:agglabs/CornUI",
						},
						{
							name: "yarn",
							language: "bash",
							code: "yarn add cornui@github:agglabs/CornUI",
						},
					]}
				/>
			</Example>
			<Example title="Only code">
				<CodeBlock
					language="json"
					code={`{
	"name": "XR-1",
	"online": true,
	"battery": 82
}`}
				/>
			</Example>
			<Example title="Long code scrolls inside">
				<CodeBlock
					title="AddDevices.tsx"
					code={example}
					maxHeight={200}
				/>
			</Example>
		</div>
	);
}
