import { useCallback, useEffect, useRef, useState } from "react";
import type { TableSort } from "./Table";

export interface ServerTableRequest<F> {
	/** Strona liczona od 1. */
	page: number;
	pageSize: number;
	sort?: TableSort;
	filters: F;
	/** Przekaż do `fetch`, żeby przerwać zapytanie, które nie jest już potrzebne. */
	signal: AbortSignal;
}

export interface ServerTableResult<T> {
	/** Wiersze tylko z tej strony. */
	rows: T[];
	/** Liczba wszystkich wierszy pasujących do filtrów. */
	total: number;
}

export interface ServerTableOptions<T, F> {
	load: (request: ServerTableRequest<F>) => Promise<ServerTableResult<T>>;
	/** Wyszukiwanie i filtry. Zmiana wraca na pierwszą stronę i pobiera dane od nowa. */
	filters: F;
	pageSize?: number;
	defaultSort?: TableSort;
}

/** Tyle czekamy po zmianie filtra, żeby nie pytać serwera po każdej literze. */
const FILTER_DELAY = 250;

/**
 * Pobiera z serwera jedną stronę danych naraz. Pilnuje, żeby starsza odpowiedź nie nadpisała
 * nowszej. `tableProps` przekaż do Table, a `reload` wywołaj po zmianie danych.
 */
export function useServerTable<T, F = undefined>({
	load,
	filters,
	pageSize = 10,
	defaultSort,
}: ServerTableOptions<T, F>) {
	const filterKey = JSON.stringify(filters) ?? "";
	const [request, setRequest] = useState({
		page: 1,
		sort: defaultSort,
		filterKey,
		reloads: 0,
	});
	if (request.filterKey !== filterKey)
		setRequest({ ...request, filterKey, page: 1 });

	const [result, setResult] = useState<ServerTableResult<T>>({
		rows: [],
		total: 0,
	});
	const [loading, setLoading] = useState(true);
	const [failed, setFailed] = useState(false);

	const latest = useRef({ load, filters });
	useEffect(() => {
		latest.current = { load, filters };
	});

	const lastFilterKey = useRef(filterKey);
	useEffect(() => {
		const controller = new AbortController();
		const { signal } = controller;
		const delay =
			lastFilterKey.current === request.filterKey ? 0 : FILTER_DELAY;
		lastFilterKey.current = request.filterKey;
		setLoading(true);

		const run = async () => {
			try {
				const next = await latest.current.load({
					page: request.page,
					pageSize,
					sort: request.sort,
					filters: latest.current.filters,
					signal,
				});
				if (signal.aborted) return;
				const lastPage = Math.max(1, Math.ceil(next.total / pageSize));
				// Np. po usunięciu wszystkich wierszy z ostatniej strony.
				if (request.page > lastPage) {
					setRequest((prev) => ({ ...prev, page: lastPage }));
					return;
				}
				setResult(next);
				setFailed(false);
			} catch {
				if (signal.aborted) return;
				setFailed(true);
			}
			setLoading(false);
		};
		const timer = setTimeout(run, delay);
		return () => {
			clearTimeout(timer);
			controller.abort();
		};
	}, [request, pageSize]);

	const reload = useCallback(
		() => setRequest((prev) => ({ ...prev, reloads: prev.reloads + 1 })),
		[],
	);
	const onPageChange = useCallback(
		(page: number) => setRequest((prev) => ({ ...prev, page })),
		[],
	);
	const onSortChange = useCallback(
		(sort: TableSort | undefined) =>
			setRequest((prev) => ({ ...prev, sort, page: 1 })),
		[],
	);

	return {
		tableProps: {
			data: result.rows,
			rowCount: result.total,
			page: request.page,
			pageSize,
			sort: request.sort ?? null,
			loading,
			failed,
			onPageChange,
			onSortChange,
			onRetry: reload,
		},
		reload,
	};
}
