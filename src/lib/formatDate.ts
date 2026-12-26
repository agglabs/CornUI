/** „2026-12-26” → „26 December 2026”, tak samo w każdej strefie czasowej. */
export const formatDate = (date: string, locale = "en-GB") =>
	new Date(`${date}T00:00:00Z`).toLocaleDateString(locale, {
		day: "numeric",
		month: "long",
		year: "numeric",
		timeZone: "UTC",
	});
