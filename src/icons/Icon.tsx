import { createContext, useContext, type ReactNode } from "react";
import { lunicons, type IconShapes } from "./lunicons";

export type IconVariant = "outline" | "solid" | "two-tone";

const IconContext = createContext<IconVariant>("outline");

export interface IconProviderProps {
	/** Wygląd ikon we wszystkich komponentach w środku. Domyślnie outline. */
	variant?: IconVariant;
	children?: ReactNode;
}

/** Ustawia wygląd ikon wbudowanych w komponenty. */
export function IconProvider({
	variant = "outline",
	children,
}: IconProviderProps) {
	return (
		<IconContext.Provider value={variant}>{children}</IconContext.Provider>
	);
}

/** Zwraca wygląd ikon ustawiony przez `IconProvider`. */
export const useIconVariant = () => useContext(IconContext);

const shapes = {
	...lunicons,
	// Własne rysunki, bo nie ma ich wśród darmowych ikon.
	chevrons: { outline: "<path d='m8 9 4-4 4 4M8 15l4 4 4-4'/>" },
	exclamation: { outline: "<path d='M12 5v8M12 18.5h.01'/>" },
	sidebar: {
		outline:
			"<rect x='3' y='4' width='18' height='16' rx='3'/><path d='M9 4v16'/>",
		solid: "<path d='M8 3H6a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h2Z'/><path d='M10 3h8a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4h-8Z'/>",
		"two-tone":
			"<path d='M8 3H6a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h2Z'/><path opacity='0.4' d='M8 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H8Z'/>",
	},
} satisfies Record<string, IconShapes>;

export type IconName = keyof typeof shapes;

export interface IconSvgProps {
	className?: string;
	/** Grubość linii w `outline`. Domyślnie 2. */
	strokeWidth?: number;
}

/** Rysuje ikonę w wybranym wyglądzie, a gdy go nie ma, liniami. */
export function IconShape({
	shape,
	strokeWidth = 2,
	className,
}: IconSvgProps & { shape: IconShapes }) {
	const filled = shape[useIconVariant()];
	const isLine = !filled || filled === shape.outline;
	return (
		<svg
			viewBox="0 0 24 24"
			{...(isLine
				? {
						fill: "none",
						stroke: "currentColor",
						strokeWidth,
						strokeLinecap: "round",
						strokeLinejoin: "round",
					}
				: { fill: "currentColor" })}
			aria-hidden="true"
			className={className}
			dangerouslySetInnerHTML={{ __html: filled ?? shape.outline }}
		/>
	);
}

/** Ikona używana wewnątrz komponentów. */
export function Icon({ name, ...props }: IconSvgProps & { name: IconName }) {
	return <IconShape shape={shapes[name]} {...props} />;
}

/**
 * Tworzy ikonę z własnego rysunku, która zmienia wygląd razem z `IconProvider`.
 * Rysunek to zawartość `<svg viewBox="0 0 24 24">`. Nie podawaj w nim tekstu od użytkowników.
 */
export function createIcon(shape: IconShapes) {
	return function CustomIcon(props: IconSvgProps) {
		return <IconShape shape={shape} {...props} />;
	};
}
