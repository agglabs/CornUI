/// <reference types="vite/client" />

/** Kod przykładów, zob. vite.sources.ts. */
declare module "virtual:sources" {
	export interface Source {
		name: string;
		tsx: string;
		jsx: string;
	}
	const sources: Record<string, Source>;
	export default sources;
}

/** Właściwości komponentów, zob. vite.props.ts. */
declare module "virtual:props" {
	const props: import("./dev/propTypes").PropsByFolder;
	export default props;
}
