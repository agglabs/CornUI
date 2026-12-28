import type { FunctionComponent, ReactNode } from "react";
import { Loading } from "./Loading";

export interface WithLoading {
	/** Pokazuje szkielet zamiast danych. Puste dane mogą wtedy być `[]`. */
	loading?: boolean;
}

const isMissing = (value: unknown) =>
	value === undefined ||
	value === null ||
	value === "" ||
	(Array.isArray(value) && value.length === 0);

/**
 * Dodaje elementowi prop `loading`. Szkielet powstaje z `sample`, czyli przykładowych danych,
 * które zastępują tylko te brakujące. Nie widać ich i nie czyta ich czytnik ekranu.
 */
export function withLoading<Props extends object>(
	name: string,
	View: (props: Props) => ReactNode,
	sample: Partial<Props>,
): FunctionComponent<Props & WithLoading> {
	function Component({ loading = false, ...rest }: Props & WithLoading) {
		const props = rest as unknown as Props;
		if (!loading) return <View {...props} />;
		const missing = Object.entries(sample).filter(([key]) =>
			isMissing(props[key as keyof Props]),
		);
		return (
			<Loading>
				<View {...props} {...Object.fromEntries(missing)} />
			</Loading>
		);
	}
	Component.displayName = name;
	return Component;
}
