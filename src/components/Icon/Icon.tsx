import { type SVGProps } from "react";
import { icons } from "./icons";

export type IconName = keyof typeof icons;

/** Nazwy wszystkich ikon. */
export const iconNames = Object.keys(icons) as IconName[];

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
	name: IconName;
}

/** Ikona o podanej nazwie. Rozmiar ustawia `className`, a kolor kolor tekstu. */
export function Icon({ name, ...props }: IconProps) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth={1.75}
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
			{...props}
		>
			<path d={icons[name]} />
		</svg>
	);
}
