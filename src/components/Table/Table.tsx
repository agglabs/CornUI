import { useMemo, useState, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Button } from "../Button";
import { Checkbox } from "../Checkbox";
import { Pagination } from "../Pagination";
import { Skeleton } from "../Skeleton";
import { Sketch, type SketchName } from "../Sketch";

type SortValue = string | number | Date | boolean | null | undefined;

export interface TableColumn<T> {
	/** Klucz pola w wierszu albo dowolna nazwa, gdy kolumna ma własne `cell`. */
	key: string;
	header: ReactNode;
	/** Własna treść komórki. Domyślnie wartość pola `key`. */
	cell?: (row: T) => ReactNode;
	/** Kliknięcie w nagłówek sortuje: rosnąco, malejąco, bez sortowania. */
	sortable?: boolean;
	/** Wartość do sortowania, gdy inna niż pole `key`. */
	sortValue?: (row: T) => SortValue;
	/** `right` pasuje do liczb. */
	align?: "left" | "center" | "right";
	/** Klasy dla nagłówka i komórek kolumny, np. szerokość. */
	className?: string;
}

export interface TableSort {
	key: string;
	direction: "asc" | "desc";
}

export interface TableProps<T> {
	columns: TableColumn<T>[];
	data: T[];
	/** Stałe id wiersza. Potrzebne do zaznaczania i Reacta. */
	getRowId: (row: T) => string;
	/** Nazwa tabeli dla czytnika ekranu. */
	"aria-label": string;
	/** Sortowanie na start. */
	defaultSort?: TableSort;
	/** Sortowanie trzymane przez rodzica; `null` to brak sortowania. */
	sort?: TableSort | null;
	onSortChange?: (sort: TableSort | undefined) => void;
	/** Strona trzymana przez rodzica, liczona od 1. */
	page?: number;
	onPageChange?: (page: number) => void;
	/**
	 * Liczba wszystkich wierszy na serwerze. Podanie wyłącza sortowanie i strony
	 * w przeglądarce: `data` to wtedy tylko bieżąca strona. Najprościej przez `useServerTable`.
	 */
	rowCount?: number;
	/** Liczba wierszy na stronie. Bez niej widać wszystkie. */
	pageSize?: number;
	/** Id zaznaczonych wierszy. Podanie włącza kolumnę z checkboxami. */
	selectedIds?: string[];
	onSelectionChange?: (ids: string[]) => void;
	/** Przyciski dla zaznaczonych wierszy, np. „Delete”. Widać je pod tabelą. */
	selectionActions?: ReactNode;
	/** Nazwa wiersza przy checkboxie. Domyślnie wartość pierwszej kolumny. */
	getRowLabel?: (row: T) => string;
	/** Pokazuje szare wiersze. Dane z serwera, które już są, zostają przygaszone. */
	loading?: boolean;
	/** Nie udało się pobrać danych. Zamiast wierszy widać komunikat. */
	failed?: boolean;
	/** Przycisk „Try again” przy błędzie. */
	onRetry?: () => void;
	errorMessage?: ReactNode;
	/** Treść, gdy nie ma danych. Własny element, np. EmptyState, zastępuje też rysunek. */
	emptyMessage?: ReactNode;
	/** Rysunek nad tekstem z `emptyMessage`. */
	emptySketch?: SketchName;
	size?: "sm" | "md" | "lg";
	className?: string;
}

const cellSizes = {
	sm: "h-10 px-4 text-xs",
	md: "h-14 px-5 text-sm",
	lg: "h-16 px-6 text-base",
} as const;

const alignText = {
	left: "text-left",
	center: "text-center",
	right: "text-right tabular-nums",
} as const;

const field = (row: unknown, key: string) =>
	(row as Record<string, unknown>)[key];

function compare(a: SortValue, b: SortValue): number {
	if (typeof a === "string" && typeof b === "string")
		return a.localeCompare(b, undefined, { numeric: true });
	return Number(a) - Number(b);
}

function SortIcon({ direction }: { direction?: "asc" | "desc" }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth={2.5}
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
			className="size-3.5 shrink-0"
		>
			<path
				d="M7.5 9.5L12 5l4.5 4.5"
				opacity={direction === "asc" ? 1 : direction ? 0.25 : 0.5}
			/>
			<path
				d="M7.5 14.5L12 19l4.5-4.5"
				opacity={direction === "desc" ? 1 : direction ? 0.25 : 0.5}
			/>
		</svg>
	);
}

/**
 * Tabela danych z sortowaniem, zaznaczaniem i stronami. Domyślnie sortuje i dzieli na strony
 * w przeglądarce, więc `data` to wszystkie wiersze. Z `rowCount` robi to serwer.
 * Na wąskim ekranie przewija się w bok.
 */
export function Table<T>({
	columns,
	data,
	getRowId,
	"aria-label": ariaLabel,
	defaultSort,
	sort: sortProp,
	onSortChange,
	page: pageProp,
	onPageChange,
	rowCount,
	pageSize,
	selectedIds,
	onSelectionChange,
	selectionActions,
	getRowLabel,
	loading = false,
	failed = false,
	onRetry,
	errorMessage = "The data did not load.",
	emptyMessage = "No results",
	emptySketch = "search",
	size = "md",
	className,
}: TableProps<T>) {
	const [internalSort, setInternalSort] = useState<TableSort | undefined>(
		defaultSort,
	);
	const [internalPage, setInternalPage] = useState(1);
	const server = rowCount !== undefined;
	const sort =
		sortProp === undefined ? internalSort : (sortProp ?? undefined);
	const requestedPage = pageProp ?? internalPage;

	const setPage = (next: number) => {
		setInternalPage(next);
		if (next !== requestedPage) onPageChange?.(next);
	};

	const sorted = useMemo(() => {
		const column = columns.find((c) => c.key === sort?.key);
		if (server || !sort || !column) return data;
		const valueOf = (row: T) =>
			column.sortValue
				? column.sortValue(row)
				: (field(row, column.key) as SortValue);
		const sign = sort.direction === "asc" ? 1 : -1;
		return [...data].sort((rowA, rowB) => {
			const a = valueOf(rowA);
			const b = valueOf(rowB);
			// Puste wartości zawsze na końcu, niezależnie od kierunku.
			if (a == null || b == null)
				return Number(a == null) - Number(b == null);
			return sign * compare(a, b);
		});
	}, [data, columns, sort, server]);

	const total = rowCount ?? sorted.length;
	const pageCount = pageSize ? Math.max(1, Math.ceil(total / pageSize)) : 1;
	// Po odfiltrowaniu danych obecna strona może już nie istnieć.
	const page = Math.min(requestedPage, pageCount);
	const start = pageSize ? (page - 1) * pageSize : 0;
	const rows =
		pageSize && !server ? sorted.slice(start, start + pageSize) : sorted;
	// Przy zmianie strony stare wiersze zostają, więc tabela nie skacze.
	const refreshing = loading && server && rows.length > 0 && !failed;
	const placeholder = loading && !refreshing;
	const showError = failed && !loading;
	const showRows = !placeholder && !showError;

	const toggleSort = (key: string) => {
		const next: TableSort | undefined =
			sort?.key !== key
				? { key, direction: "asc" }
				: sort.direction === "asc"
					? { key, direction: "desc" }
					: undefined;
		setPage(1);
		setInternalSort(next);
		onSortChange?.(next);
	};

	const selectable = selectedIds !== undefined;
	const selected = new Set(selectedIds);
	const pageIds = rows.map(getRowId);
	const selectedOnPage = pageIds.filter((id) => selected.has(id)).length;
	const allOnPage = rows.length > 0 && selectedOnPage === rows.length;

	const setSelected = (ids: string[], on: boolean) => {
		const next = new Set(selected);
		for (const id of ids) {
			if (on) next.add(id);
			else next.delete(id);
		}
		onSelectionChange?.([...next]);
	};

	const rowLabel = (row: T) =>
		getRowLabel?.(row) ?? String(field(row, columns[0]?.key ?? "") ?? "");

	const cellClass = cellSizes[size];
	const checkClass = cn(cellClass, "w-px pr-0");
	const showFooter =
		showRows &&
		((rows.length > 0 && (pageSize !== undefined || selectable)) ||
			selected.size > 0);

	return (
		<div
			className={cn(
				"w-full overflow-hidden rounded-panel border border-border bg-surface text-foreground",
				className,
			)}
		>
			<div className="relative overflow-x-auto">
				<table
					aria-label={ariaLabel}
					aria-busy={loading || undefined}
					className="w-full border-collapse"
				>
					<thead>
						<tr className="border-b border-border">
							{selectable && (
								<th scope="col" className={checkClass}>
									<Checkbox
										size="sm"
										aria-label="Select all rows on this page"
										className="align-middle"
										checked={allOnPage}
										indeterminate={
											selectedOnPage > 0 && !allOnPage
										}
										disabled={
											!showRows || rows.length === 0
										}
										onChange={() =>
											setSelected(pageIds, !allOnPage)
										}
									/>
								</th>
							)}
							{columns.map((column) => {
								const direction =
									sort?.key === column.key
										? sort.direction
										: undefined;
								return (
									<th
										key={column.key}
										scope="col"
										aria-sort={
											direction &&
											(direction === "asc"
												? "ascending"
												: "descending")
										}
										className={cn(
											cellClass,
											"h-11 whitespace-nowrap text-xs font-medium text-muted-foreground",
											alignText[column.align ?? "left"],
											column.className,
										)}
									>
										{column.sortable ? (
											<button
												type="button"
												onClick={() =>
													toggleSort(column.key)
												}
												className={cn(
													"-mx-2 inline-flex cursor-pointer items-center gap-1.5 rounded-control px-2 py-1 transition-colors hover:text-foreground",
													"focus-visible:outline-2 focus-visible:outline-primary",
													direction &&
														"text-foreground",
												)}
											>
												{column.header}
												<SortIcon
													direction={direction}
												/>
											</button>
										) : (
											column.header
										)}
									</th>
								);
							})}
						</tr>
					</thead>
					<tbody
						className={cn(
							"transition-opacity duration-200 [&>tr:last-child]:border-b-0",
							refreshing && "opacity-40",
						)}
					>
						{showError && (
							<tr>
								<td
									colSpan={
										columns.length + (selectable ? 1 : 0)
									}
									className="h-40 px-5 text-center text-sm"
								>
									<div role="alert">{errorMessage}</div>
									{onRetry && (
										<Button
											variant="outline"
											size="sm"
											className="mt-4"
											onClick={onRetry}
										>
											Try again
										</Button>
									)}
								</td>
							</tr>
						)}
						{placeholder &&
							Array.from(
								{ length: Math.min(pageSize ?? 5, 10) },
								(_, i) => (
									<tr
										key={i}
										className="border-b border-border"
									>
										{selectable && (
											<td className={checkClass}>
												<Skeleton className="size-4 rounded-md" />
											</td>
										)}
										{columns.map((column) => (
											<td
												key={column.key}
												className={cn(
													cellClass,
													column.className,
												)}
											>
												<Skeleton
													className={cn(
														"h-3 w-2/3 min-w-12",
														column.align ===
															"right" &&
															"ml-auto",
														column.align ===
															"center" &&
															"mx-auto",
													)}
												/>
											</td>
										))}
									</tr>
								),
							)}
						{showRows && rows.length === 0 && (
							<tr>
								<td
									colSpan={
										columns.length + (selectable ? 1 : 0)
									}
									className="h-40 px-5 text-center text-sm text-muted-foreground"
								>
									{typeof emptyMessage === "string" ? (
										<div className="py-8">
											<Sketch
												name={emptySketch}
												className="mx-auto mb-4 h-20"
											/>
											{emptyMessage}
										</div>
									) : (
										emptyMessage
									)}
								</td>
							</tr>
						)}
						{showRows &&
							rows.map((row) => {
								const id = getRowId(row);
								const isSelected = selected.has(id);
								return (
									<tr
										key={id}
										className={cn(
											"border-b border-border transition-colors hover:bg-foreground/[0.03]",
											isSelected &&
												"bg-foreground/[0.06] hover:bg-foreground/[0.08]",
										)}
									>
										{selectable && (
											<td className={checkClass}>
												<Checkbox
													size="sm"
													aria-label={`Select ${rowLabel(row)}`}
													className="align-middle"
													checked={isSelected}
													onChange={() =>
														setSelected(
															[id],
															!isSelected,
														)
													}
												/>
											</td>
										)}
										{columns.map((column) => (
											<td
												key={column.key}
												className={cn(
													cellClass,
													"whitespace-nowrap",
													alignText[
														column.align ?? "left"
													],
													column.className,
												)}
											>
												{column.cell
													? column.cell(row)
													: String(
															field(
																row,
																column.key,
															) ?? "—",
														)}
											</td>
										))}
									</tr>
								);
							})}
					</tbody>
				</table>
			</div>
			{showFooter && (
				<div className="flex min-h-14 flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-border px-5 py-2.5">
					<div className="flex flex-wrap items-center gap-2">
						<p
							aria-live="polite"
							className="mr-1 text-sm tabular-nums text-muted-foreground"
						>
							{selectable && selected.size > 0
								? `${selected.size} selected`
								: `${start + 1}–${start + rows.length} of ${total}`}
						</p>
						{selected.size > 0 && selectionActions && (
							<>
								{selectionActions}
								<Button
									variant="ghost"
									size="sm"
									onClick={() => onSelectionChange?.([])}
								>
									Clear
								</Button>
							</>
						)}
					</div>
					{pageCount > 1 && (
						<Pagination
							size="sm"
							aria-label={`${ariaLabel} pages`}
							page={page}
							pageCount={pageCount}
							onPageChange={setPage}
							className="-mr-2"
						/>
					)}
				</div>
			)}
		</div>
	);
}
