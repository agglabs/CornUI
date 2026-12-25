import { extractSource } from "./extractSource";

const files = import.meta.glob<string>("./**/*.tsx", {
	query: "?raw",
	import: "default",
	eager: true,
});

export const getSource = (name: string) => extractSource(files, name);
