/*
 * Data to tekst „RRRR-MM-DD”, bez godziny i strefy. Dzięki temu dzień nigdy nie przeskakuje,
 * a teksty można porównywać znakami < i >. Obliczenia idą w UTC.
 */

const DAY_MS = 86_400_000;

export const toDate = (iso: string) => new Date(`${iso}T00:00:00Z`);
const toIso = (date: Date) => date.toISOString().slice(0, 10);

/** Dzisiejszy dzień w strefie użytkownika. */
export function today(): string {
	const now = new Date();
	return toIso(
		new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())),
	);
}

export const addDays = (iso: string, days: number) =>
	toIso(new Date(toDate(iso).getTime() + days * DAY_MS));

/** Ten sam dzień w innym miesiącu; 31 stycznia plus miesiąc to ostatni dzień lutego. */
export function addMonths(iso: string, months: number): string {
	const date = toDate(iso);
	const day = date.getUTCDate();
	date.setUTCDate(1);
	date.setUTCMonth(date.getUTCMonth() + months);
	const last = new Date(
		Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0),
	).getUTCDate();
	date.setUTCDate(Math.min(day, last));
	return toIso(date);
}

export const startOfMonth = (iso: string) => `${iso.slice(0, 7)}-01`;

/** O ile dni `iso` jest po początku tygodnia. */
export const weekOffset = (iso: string, weekStartsOn: number) =>
	(toDate(iso).getUTCDay() - weekStartsOn + 7) % 7;

/** Zawsze 6 tygodni, więc kalendarz nie zmienia wysokości. */
export function monthGrid(month: string, weekStartsOn: number): string[][] {
	const first = startOfMonth(month);
	const start = addDays(first, -weekOffset(first, weekStartsOn));
	return Array.from({ length: 6 }, (_, week) =>
		Array.from({ length: 7 }, (_, day) => addDays(start, week * 7 + day)),
	);
}

/** Node i przeglądarki wstawiają różne wąskie spacje, a tekst z serwera musi być taki sam. */
const plainSpaces = (text: string) => text.replace(/[\u2009\u202f]/g, " ");

export const format = (
	iso: string,
	locale: string,
	options: Intl.DateTimeFormatOptions,
) =>
	plainSpaces(
		new Intl.DateTimeFormat(locale, { ...options, timeZone: "UTC" }).format(
			toDate(iso),
		),
	);

/** Np. „Jan 5 – 12, 2027”: powtarzające się części daty są pominięte. */
export const formatRange = (start: string, end: string, locale: string) =>
	plainSpaces(
		new Intl.DateTimeFormat(locale, {
			dateStyle: "medium",
			timeZone: "UTC",
		}).formatRange(toDate(start), toDate(end)),
	);
