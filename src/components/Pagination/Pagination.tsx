import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/cn";

export const paginationItemVariants = cva(
	[
		"inline-flex cursor-pointer items-center justify-center rounded-control font-medium tabular-nums text-muted-foreground transition-colors",
		"hover:bg-secondary hover:text-foreground aria-[current=page]:bg-accent aria-[current=page]:text-foreground",
		"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
		"aria-disabled:cursor-not-allowed aria-disabled:opacity-40 aria-disabled:hover:bg-transparent aria-disabled:hover:text-muted-foreground",
		"[&_svg]:size-4",
	],
	{
		variants: {
			size: {
				sm: "h-8 min-w-8 px-2 text-xs",
				md: "h-9 min-w-9 px-2.5 text-sm",
				lg: "h-11 min-w-11 px-3 text-base",
			},
		},
		defaultVariants: { size: "md" },
	},
);

const range = (from: number, to: number) =>
	Array.from({ length: Math.max(0, to - from + 1) }, (_, i) => from + i);

/**
 * Numery stron do pokazania; `null` to przerwa „…”. Liczba miejsc jest stała,
 * więc przyciski nie skaczą przy przechodzeniu między stronami.
 */
export function getPageItems(
	page: number,
	pageCount: number,
	siblingCount = 1,
): (number | null)[] {
	const slots = siblingCount * 2 + 5;
	if (pageCount <= slots) return range(1, pageCount);

	const edge = slots - 2;
	if (page <= edge - siblingCount)
		return [...range(1, edge), null, pageCount];
	if (page > pageCount - edge + siblingCount)
		return [1, null, ...range(pageCount - edge + 1, pageCount)];
	return [
		1,
		null,
		...range(page - siblingCount, page + siblingCount),
		null,
		pageCount,
	];
}

export interface PaginationProps extends VariantProps<
	typeof paginationItemVariants
> {
	/** Obecna strona, liczona od 1. */
	page: number;
	pageCount: number;
	onPageChange: (page: number) => void;
	/** Ile numerów pokazać po każdej stronie obecnej strony. Domyślnie 1. */
	siblingCount?: number;
	"aria-label"?: string;
	className?: string;
}

function Arrow({ d }: { d: string }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth={2}
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
		>
			<path d={d} />
		</svg>
	);
}

/** Przechodzenie między stronami. Na wąskim ekranie zamiast numerów jest „3 / 12”. */
export function Pagination({
	page,
	pageCount,
	onPageChange,
	siblingCount = 1,
	size,
	"aria-label": ariaLabel = "Pagination",
	className,
}: PaginationProps) {
	const itemClass = paginationItemVariants({ size });
	const isFirst = page <= 1;
	const isLast = page >= pageCount;

	// aria-disabled zamiast disabled: fokus zostaje na strzałce po dojściu do skraju.
	return (
		<nav aria-label={ariaLabel} className={className}>
			<ul className="flex items-center gap-1">
				<li>
					<button
						type="button"
						aria-label="Previous page"
						aria-disabled={isFirst || undefined}
						onClick={() => !isFirst && onPageChange(page - 1)}
						className={itemClass}
					>
						<Arrow d="m15 18-6-6 6-6" />
					</button>
				</li>
				<li className="px-2 text-sm tabular-nums text-muted-foreground sm:hidden">
					<span className="text-foreground">{page}</span> /{" "}
					{pageCount}
				</li>
				{getPageItems(page, pageCount, siblingCount).map(
					(item, index) => (
						<li key={index} className="max-sm:hidden">
							{item === null ? (
								<span
									aria-hidden="true"
									className={cn(
										itemClass,
										"pointer-events-none",
									)}
								>
									…
								</span>
							) : (
								<button
									type="button"
									aria-label={`Page ${item}`}
									aria-current={
										item === page ? "page" : undefined
									}
									onClick={() =>
										item !== page && onPageChange(item)
									}
									className={itemClass}
								>
									{item}
								</button>
							)}
						</li>
					),
				)}
				<li>
					<button
						type="button"
						aria-label="Next page"
						aria-disabled={isLast || undefined}
						onClick={() => !isLast && onPageChange(page + 1)}
						className={itemClass}
					>
						<Arrow d="m9 18 6-6-6-6" />
					</button>
				</li>
			</ul>
		</nav>
	);
}
