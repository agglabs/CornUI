import { useEffect, useState } from "react";

/** Rok dopiero w przeglądarce, żeby strona zbudowana wcześniej nie pokazywała starego. */
export function useYear() {
	const [year, setYear] = useState<number>();
	useEffect(() => setYear(new Date().getFullYear()), []);
	return year;
}
