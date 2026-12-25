/** Bez wielkości liter i znaków diakrytycznych: „Łódź” pasuje do „lodz”. */
export const normalize = (text: string) =>
	text
		.toLowerCase()
		.normalize("NFD")
		.replace(/\p{Diacritic}/gu, "")
		.replace(/ł/g, "l")
		.trim();
