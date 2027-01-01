export interface PropRow {
	name: string;
	type: string;
	required: boolean;
	/** Wartość domyślna, taka jak w kodzie. */
	initial?: string;
}

export interface PropTable {
	/** Np. `ButtonProps`. */
	name: string;
	rows: PropRow[];
	/** Znacznik, którego atrybuty też działają, np. `button`. */
	element?: string;
}

/** Folder w `src/components`, a w nim tabele i dodatkowe typy. */
export type PropsByFolder = Record<
	string,
	{ tables: PropTable[]; types: string }
>;
