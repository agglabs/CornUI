import {
	Fragment,
	useId,
	useMemo,
	useState,
	type MouseEvent,
	type ReactNode,
} from "react";
import { cn } from "../../lib/cn";
import { Button } from "../Button";
import { Checkbox } from "../Checkbox";
import { Icon } from "../Icon";
import { Pagination } from "../Pagination";
import { Skeleton } from "../Skeleton";
import { Sketch, type SketchName } from "../Sketch";
import { Tooltip } from "../Tooltip";

type SortValue = string | number | Date | boolean | null | undefined;

export interface TableColumn<T> {
	/** Klucz pola w wierszu albo dowolna nazwa, gdy kolumna ma własne `cell`. */
	key: string;
	header: ReactNode;
	/** Wyjaśnienie kolumny. Pokazuje się po najechaniu na pytajnik przed nagłówkiem. */
	hint?: { content: ReactNode; description?: ReactNode };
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
	/**
	 * Miejsce na wąskim ekranie. Pierwsza kolumna jest zawsze nazwą wiersza, a obok niej stoi
	 * jedna `value`, domyślnie druga kolumna. Reszta to `details`: widać je po rozwinięciu wiersza.
	 * `actions` stoi pod nimi na całą szerokość i bez podpisu.
	 */
	phone?: "value" | "details" | "actions";
	/** Inna treść po rozwinięciu wiersza na wąskim ekranie, np. przyciski zamiast menu. */
	phoneCell?: (row: T) => ReactNode;
}

/** Pytajnik przed nagłówkiem. */
function Hint({
	content,
	description,
}: NonNullable<TableColumn<never>["hint"]>) {
	return (
		<span className="mr-1.5 inline-flex align-middle">
			<Tooltip content={content} description={description}>
				<button
					type="button"
					aria-label="More information"
					className="flex cursor-help rounded-full transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary"
				>
					<Icon name="question" className="size-4" />
				</button>
			</Tooltip>
		</span>
	);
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

const detailSizes = {
	sm: "px-4 text-xs",
	md: "px-5 text-sm",
	lg: "px-6 text-base",
} as const;

const alignText = {
	left: "text-left",
	center: "text-center",
	right: "text-right tabular-nums",
} as const;

/**
 * Linia nad wierszem. Każdy wiersz ma własną: sklejone (`border-collapse`) dzielą się na pół
 * między sąsiadów i na niektórych ekranach mają różną grubość.
 */
const line = "[&>td]:border-t [&>td]:border-border";

/** Od tej szerokości widać całą tabelę. Liczy się miejsce na tabelę, a nie okno. */
const wide = "@max-md/table:hidden";
const narrow = "@md/table:hidden";

/** Dzieli kolumny na te, które na wąskim ekranie widać od razu, i te po rozwinięciu. */
function splitColumns<T>(columns: TableColumn<T>[]) {
	const [title, ...others] = columns;
	const value =
		others.find(({ phone }) => phone === "value") ??
		others.find(({ phone }) => !phone);
	const hidden = others.filter((column) => column !== value);
	return {
		title,
		value,
		hidden: new Set(hidden),
		details: hidden.filter(({ phone }) => phone !== "actions"),
		actions: hidden.filter(({ phone }) => phone === "actions"),
	};
}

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
 * Na wąskim ekranie zostają nazwa i jedna wartość, a dotknięcie wiersza rozwija resztę.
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
	// Rozwinięty wiersz na wąskim ekranie. Raz otwarte zostają w DOM, żeby zwijały się płynnie.
	const [expanded, setExpanded] = useState<string>();
	const [visited, setVisited] = useState<string[]>([]);
	const tableId = useId();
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

	const cellOf = (column: TableColumn<T>, row: T) =>
		column.cell ? column.cell(row) : String(field(row, column.key) ?? "—");

	const { title, value, hidden, details, actions } = splitColumns(columns);
	const expandable = hidden.size > 0;
	const allColumns =
		columns.length + (selectable ? 1 : 0) + (expandable ? 1 : 0);
	const hiddenClass = (column: TableColumn<T>) => hidden.has(column) && wide;

	const toggleRow = (id: string) => {
		setExpanded(expanded === id ? undefined : id);
		setVisited((ids) => (ids.includes(id) ? ids : [...ids, id]));
	};
	/** Rozwija wiersz po dotknięciu go w dowolnym miejscu, poza linkami i przyciskami. */
	const onRowClick = (event: MouseEvent<HTMLElement>, id: string) => {
		const target = event.target as Element;
		const button = event.currentTarget.querySelector("[data-expand]");
		if (
			button?.getClientRects().length &&
			event.currentTarget.contains(target) &&
			!target.closest("a, button, input, label")
		)
			toggleRow(id);
	};

	const cellClass = cellSizes[size];
	const checkClass = cn(cellClass, "w-px pr-0");
	const showFooter =
		showRows &&
		((rows.length > 0 && (pageSize !== undefined || selectable)) ||
			selected.size > 0);

	return (
		<div
			className={cn(
				"@container/table w-full overflow-hidden rounded-panel border border-border bg-surface text-foreground",
				className,
			)}
		>
			<div className="relative overflow-x-auto">
				<table
					aria-label={ariaLabel}
					aria-busy={loading || undefined}
					className="w-full border-separate border-spacing-0"
				>
					<thead>
						<tr className="[&>th]:border-b [&>th]:border-border">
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
											column === value &&
												expandable &&
												"@max-md/table:pl-0 @max-md/table:text-right",
											hiddenClass(column),
											column.className,
										)}
									>
										{column.hint && (
											<Hint {...column.hint} />
										)}
										{column.sortable ? (
											<button
												type="button"
												onClick={() =>
													toggleSort(column.key)
												}
												className={cn(
													"-mx-2 inline-flex cursor-pointer items-center align-middle gap-1.5 rounded-control px-2 py-1 transition-colors hover:text-foreground",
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
							{expandable && (
								<th scope="col" className={cn("w-px", narrow)}>
									<span className="sr-only">Details</span>
								</th>
							)}
						</tr>
					</thead>
					<tbody
						className={cn(
							"transition-opacity duration-200",
							refreshing && "opacity-40",
						)}
					>
						{showError && (
							<tr>
								<td
									colSpan={allColumns}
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
										className={i > 0 ? line : undefined}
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
													hiddenClass(column),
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
										{expandable && (
											<td className={narrow} />
										)}
									</tr>
								),
							)}
						{showRows && rows.length === 0 && (
							<tr>
								<td
									colSpan={allColumns}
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
							rows.map((row, index) => {
								const id = getRowId(row);
								const isSelected = selected.has(id);
								const isExpanded =
									expandable && expanded === id;
								const detailsId = `${tableId}-${id}`;
								return (
									<Fragment key={id}>
										<tr
											onClick={
												expandable
													? (event) =>
															onRowClick(
																event,
																id,
															)
													: undefined
											}
											className={cn(
												index > 0 && line,
												"transition-colors hover:bg-foreground/[0.03]",
												isSelected &&
													"bg-foreground/[0.06] hover:bg-foreground/[0.08]",
												expandable &&
													"@max-md/table:cursor-pointer",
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
															column.align ??
																"left"
														],
														expandable &&
															column === title &&
															"@max-md/table:w-full @max-md/table:max-w-0 @max-md/table:truncate",
														expandable &&
															column === value &&
															"@max-md/table:pl-0 @max-md/table:text-right",
														hiddenClass(column),
														column.className,
													)}
												>
													{cellOf(column, row)}
												</td>
											))}
											{expandable && (
												<td
													className={cn(
														"w-px pr-3",
														narrow,
													)}
												>
													<button
														type="button"
														data-expand
														aria-label={`Details: ${rowLabel(row)}`}
														aria-expanded={
															isExpanded
														}
														aria-controls={
															visited.includes(id)
																? detailsId
																: undefined
														}
														onClick={() =>
															toggleRow(id)
														}
														className="-ml-2 flex size-9 cursor-pointer items-center justify-center rounded-control text-muted-foreground focus-visible:outline-2 focus-visible:outline-primary"
													>
														<Icon
															name="chevron-down"
															strokeWidth={2}
															className={cn(
																"size-4 transition-[rotate] duration-200 motion-reduce:transition-none",
																isExpanded &&
																	"rotate-180",
															)}
														/>
													</button>
												</td>
											)}
										</tr>
										{expandable && visited.includes(id) && (
											<tr
												id={detailsId}
												className={narrow}
											>
												<td
													colSpan={allColumns}
													className="p-0"
												>
													<div
														className={cn(
															"grid transition-[grid-template-rows,visibility] duration-250 ease-out motion-reduce:transition-none",
															// `invisible` wyłącza zwiniętą treść z klawiatury i czytnika ekranu.
															isExpanded
																? "grid-rows-[1fr] starting:grid-rows-[0fr]"
																: "invisible grid-rows-[0fr]",
														)}
													>
														<div className="min-h-0 overflow-hidden">
															<div
																className={cn(
																	"space-y-5 pb-5 pt-1",
																	detailSizes[
																		size
																	],
																)}
															>
																{details.length >
																	0 && (
																	<dl className="grid gap-3">
																		{details.map(
																			(
																				column,
																			) => (
																				<div
																					key={
																						column.key
																					}
																					className="flex items-center justify-between gap-4"
																				>
																					<dt className="shrink-0 text-muted-foreground">
																						{
																							column.header
																						}
																					</dt>
																					<dd className="min-w-0 text-right tabular-nums wrap-anywhere">
																						{column.phoneCell?.(
																							row,
																						) ??
																							cellOf(
																								column,
																								row,
																							)}
																					</dd>
																				</div>
																			),
																		)}
																	</dl>
																)}
																{actions.map(
																	(
																		column,
																	) => (
																		<div
																			key={
																				column.key
																			}
																		>
																			{column.phoneCell?.(
																				row,
																			) ??
																				cellOf(
																					column,
																					row,
																				)}
																		</div>
																	),
																)}
															</div>
														</div>
													</div>
												</td>
											</tr>
										)}
									</Fragment>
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
