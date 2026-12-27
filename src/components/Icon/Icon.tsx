import { useId, type SVGProps } from "react";
import { icons, type IconDrawing } from "./icons";

export type IconName = keyof typeof icons;

/** Nazwy wszystkich ikon. */
export const iconNames = Object.keys(icons) as IconName[];

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
	name: IconName;
	/** `outline` to kontur, a `fill` pełny kształt, np. dla wybranej pozycji w menu. */
	variant?: "outline" | "fill";
}

/** Ikona o podanej nazwie. Rozmiar ustawia `className`, a kolor kolor tekstu. */
export function Icon({ name, variant = "outline", ...props }: IconProps) {
	const drawing: IconDrawing = icons[name];
	const filled = variant === "fill";
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			// Ikony z samych linii są w wersji `fill` grubsze.
			strokeWidth={filled && !drawing.body ? 2.5 : 1.75}
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
			{...props}
		>
			{filled ? <Filled {...drawing} /> : <Outline {...drawing} />}
		</svg>
	);
}

function Outline({
	body,
	outline = body,
	lines,
	cut,
	sign,
	solid,
	hole,
}: IconDrawing) {
	return (
		<>
			<path d={[outline, lines, cut, hole].filter(Boolean).join("")} />
			{(sign || solid) && (
				<path
					d={`${sign ?? ""}${solid ?? ""}`}
					fill="currentColor"
					stroke="none"
				/>
			)}
		</>
	);
}

function Filled({
	body,
	lines,
	cut,
	fillCut = cut,
	sign,
	solid,
	hole,
}: IconDrawing) {
	const id = useId();
	const cutsOut = Boolean(fillCut || sign || hole);
	return (
		<>
			{cutsOut && (
				// Wycięcia są przezroczyste, więc ikona pasuje do każdego tła.
				<mask
					id={id}
					maskUnits="userSpaceOnUse"
					x="0"
					y="0"
					width="24"
					height="24"
				>
					<path d="M0 0h24v24H0Z" fill="#fff" stroke="none" />
					{fillCut && <path d={fillCut} stroke="#000" />}
					<path
						d={`${sign ?? ""}${hole ?? ""}`}
						fill="#000"
						stroke="none"
					/>
				</mask>
			)}
			{body && (
				<path
					d={body}
					fill="currentColor"
					mask={cutsOut ? `url(#${id})` : undefined}
				/>
			)}
			{lines && <path d={lines} />}
			{solid && <path d={solid} fill="currentColor" stroke="none" />}
		</>
	);
}
