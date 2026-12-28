import type { CSSProperties } from "react";

/**
 * Jeden kształt szkieletu. `frame` to ramka albo tło karty, które zostaje bez zmian,
 * a `drawing` to gotowy rysunek szkieletu, np. linia wykresu, przepisany z `html`.
 */
export interface Shape {
	kind: "text" | "solid" | "frame" | "drawing";
	x: number;
	y: number;
	width: number;
	height: number;
	style: CSSProperties;
	html?: string;
}

interface Area {
	left: number;
	top: number;
	right: number;
	bottom: number;
}

/** Widoczny obszar. `radius` to zaokrąglenie elementu, który przycina treść. */
interface Clip extends Area {
	radius?: string;
}

/** Zawsze jeden pełny kształt, bez zaglądania do środka. */
const SOLID =
	"img, video, canvas, svg, input, textarea, select, [role=switch], [role=checkbox], [role=radio], [role=slider], [role=progressbar]";
/** Wyższe elementy z tłem to karty: zostaje ich ramka, a szkielet dostaje treść. */
const TALLEST = 64;

const isClear = (color: string) =>
	color === "transparent" || /[,/]\s*0(\.0+)?%?\)$/.test(color);

function overlap(a: Area, b: Area): Area {
	return {
		left: Math.max(a.left, b.left),
		top: Math.max(a.top, b.top),
		right: Math.min(a.right, b.right),
		bottom: Math.min(a.bottom, b.bottom),
	};
}

/** Rogi, które pokrywają się z rogami przycinającego elementu, mają jego zaokrąglenie. */
function cutCorners(area: Area, clip: Clip, radius: string): string {
	if (!clip.radius) return radius;
	const near = (a: number, b: number) => Math.abs(a - b) < 2;
	const top = near(area.top, clip.top);
	const bottom = near(area.bottom, clip.bottom);
	const left = near(area.left, clip.left);
	const right = near(area.right, clip.right);
	const corners = [
		top && left,
		top && right,
		bottom && right,
		bottom && left,
	];
	return corners.some(Boolean)
		? corners.map((cut) => (cut ? clip.radius : radius)).join(" ")
		: radius;
}

const isEmpty = ({ left, top, right, bottom }: Area) =>
	right - left < 1 || bottom - top < 1;

/** Łączy kawałki tekstu z jednego wiersza, np. gdy część jest pogrubiona. */
function joinLines(shapes: Shape[]): Shape[] {
	const result: Shape[] = [];
	for (const shape of shapes) {
		const last = result[result.length - 1];
		const gap = last ? shape.x - (last.x + last.width) : 0;
		if (
			last?.kind === "text" &&
			shape.kind === "text" &&
			Math.abs(last.y + last.height / 2 - shape.y - shape.height / 2) <
				3 &&
			gap > -2 &&
			gap < 7
		) {
			last.width = shape.x + shape.width - last.x;
			continue;
		}
		result.push({ ...shape });
	}
	return result;
}

/** Zwraca kształty wszystkiego, co widać w elemencie, względem jego lewego górnego rogu. */
export function measure(root: HTMLElement): Shape[] {
	const shapes: Shape[] = [];
	const origin = root.getBoundingClientRect();

	const add = (kind: Shape["kind"], area: Area, style: CSSProperties) =>
		shapes.push({
			kind,
			x: Math.round((area.left - origin.left) * 2) / 2,
			y: Math.round((area.top - origin.top) * 2) / 2,
			width: Math.round((area.right - area.left) * 2) / 2,
			height: Math.round((area.bottom - area.top) * 2) / 2,
			style,
		});

	function addText(node: Text, clip: Clip) {
		if (!node.data.trim()) return;
		const range = document.createRange();
		range.selectNodeContents(node);
		for (const line of range.getClientRects()) {
			// Pasek jest niższy niż wiersz, żeby między wierszami został odstęp.
			const inset = line.height * 0.2;
			const area = overlap(clip, {
				left: line.left,
				right: line.right,
				top: line.top + inset,
				bottom: line.bottom - inset,
			});
			if (!isEmpty(area)) add("text", area, { borderRadius: 6 });
		}
	}

	function visit(element: Element, clip: Clip) {
		const style = getComputedStyle(element);
		if (
			style.display === "none" ||
			style.visibility !== "visible" ||
			(element !== root && Number(style.opacity) === 0)
		)
			return;

		const box = element.getBoundingClientRect();
		const area = overlap(clip, box);
		const isPart = style.display !== "contents" && element !== root;
		// Tekst tylko dla czytnika ekranu ma 1 px.
		if (isPart && box.width <= 1 && box.height <= 1) return;

		if (element.matches("svg[data-drawing]")) {
			add("drawing", box, {});
			shapes[shapes.length - 1].html = element.outerHTML;
			return;
		}

		if (isPart) {
			const sides = [
				style.borderTopWidth,
				style.borderRightWidth,
				style.borderBottomWidth,
				style.borderLeftWidth,
			].filter((width) => parseFloat(width) > 0).length;
			const isFilled =
				!isClear(style.backgroundColor) ||
				style.backgroundImage !== "none";
			// Pusta komórka tabeli to dalej tło, a nie treść.
			const isLeaf =
				element.childNodes.length === 0 && !element.matches("td, th");
			const isLine = box.height <= 2 || box.width <= 2;
			const isShort =
				box.height <= TALLEST && parseFloat(style.borderRadius) > 0;
			const isSolid =
				element.matches(SOLID) ||
				((isFilled || sides === 4) && !isLine && (isLeaf || isShort));

			if (isSolid) {
				if (isEmpty(area)) return;
				add("solid", area, {
					borderRadius:
						element.tagName === "svg"
							? Math.min(24, box.height / 4)
							: cutCorners(area, clip, style.borderTopLeftRadius),
				});
				return;
			}
			if ((isFilled || sides > 0) && !isEmpty(area))
				add("frame", area, {
					// Kreski, np. pod wybraną zakładką, tracą kolor.
					backgroundColor:
						isFilled && isLine
							? "var(--color-border)"
							: style.backgroundColor,
					borderColor: style.borderColor,
					borderStyle: style.borderStyle,
					borderWidth: style.borderWidth,
					borderRadius: cutCorners(
						area,
						clip,
						style.borderTopLeftRadius,
					),
				});
		}

		const inside: Clip =
			isPart && style.overflow !== "visible"
				? { ...area, radius: style.borderTopLeftRadius }
				: clip;
		for (const child of element.childNodes) {
			if (child instanceof Text) addText(child, inside);
			else if (child instanceof Element) visit(child, inside);
		}
	}

	visit(root, {
		left: -Infinity,
		top: -Infinity,
		right: Infinity,
		bottom: Infinity,
	});
	return joinLines(shapes);
}
