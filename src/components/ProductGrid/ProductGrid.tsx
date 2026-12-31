import { useState, type ElementType, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { type MoneyFormat } from "../../lib/money";
import { Button } from "../Button";
import { Checkbox } from "../Checkbox";
import { EmptyState } from "../EmptyState";
import { Icon } from "../Icon";
import { ProductCard, type ProductCardProps } from "../ProductCard";
import { Select } from "../Select";
import {
	Sheet,
	SheetBody,
	SheetClose,
	SheetFooter,
	SheetHeader,
	SheetTitle,
} from "../Sheet";
import { withLoading } from "../Loading";
import { Skeleton } from "../Skeleton";

export interface ProductGridItem extends Omit<
	ProductCardProps,
	"headingLevel" | "linkComponent" | "className"
> {
	id: string;
	/** Cechy do filtrowania według `id` filtra, np. `{ type: "Camera" }`. */
	tags?: Record<string, string | string[]>;
}

export interface ProductFilter {
	id: string;
	label: string;
	/** Kolejność opcji. Bez niej są w kolejności produktów. */
	options?: string[];
}

export type ProductSort = "featured" | "price-low" | "price-high" | "name";

export interface ProductGridProps extends MoneyFormat {
	/** W kolejności „Featured”. */
	products: ProductGridItem[];
	filters?: ProductFilter[];
	/** Wybór kolejności. */
	sortable?: boolean;
	defaultSort?: ProductSort;
	/** Pokazuje się, gdy nie ma żadnego produktu. */
	empty?: ReactNode;
	/** Komponent linku z routera, który przyjmuje `href`, np. `Link` z Next.js. */
	linkComponent?: ElementType;
	className?: string;
}

const sortOptions: { value: ProductSort; label: string }[] = [
	{ value: "featured", label: "Featured" },
	{ value: "price-low", label: "Price, low to high" },
	{ value: "price-high", label: "Price, high to low" },
	{ value: "name", label: "Name" },
];

const compare: Record<
	Exclude<ProductSort, "featured">,
	(a: ProductGridItem, b: ProductGridItem) => number
> = {
	"price-low": (a, b) => a.price - b.price,
	"price-high": (a, b) => b.price - a.price,
	name: (a, b) => a.name.localeCompare(b.name),
};

const tagsOf = (product: ProductGridItem, id: string) =>
	[product.tags?.[id] ?? []].flat();

type Selection = Record<string, string[]>;

/** W jednym filtrze wystarczy jedna z zaznaczonych opcji, ale każdy filtr musi pasować. */
const matches = (
	product: ProductGridItem,
	selection: Selection,
	except?: string,
) =>
	Object.entries(selection).every(
		([id, values]) =>
			id === except ||
			values.length === 0 ||
			tagsOf(product, id).some((tag) => values.includes(tag)),
	);

function ProductGridView({
	products,
	filters = [],
	sortable = true,
	defaultSort = "featured",
	currency,
	locale,
	empty,
	linkComponent,
	className,
}: ProductGridProps) {
	const [selection, setSelection] = useState<Selection>({});
	const [sort, setSort] = useState<ProductSort>(defaultSort);
	const [open, setOpen] = useState(false);

	const visible = products.filter((product) => matches(product, selection));
	if (sort !== "featured") visible.sort(compare[sort]);
	const active = Object.values(selection).flat().length;
	const amount = `${visible.length} ${visible.length === 1 ? "product" : "products"}`;
	const clear = () => setSelection({});

	const toggle = (id: string, option: string) =>
		setSelection((current) => {
			const values = current[id] ?? [];
			return {
				...current,
				[id]: values.includes(option)
					? values.filter((value) => value !== option)
					: [...values, option],
			};
		});

	const filterList = (
		<div className="space-y-8">
			{filters.map(({ id, label, options }) => {
				const all = options ?? [
					...new Set(
						products.flatMap((product) => tagsOf(product, id)),
					),
				];
				return (
					<fieldset key={id}>
						<legend className="mb-3 text-sm font-medium">
							{label}
						</legend>
						<div className="grid gap-3">
							{all.map((option) => {
								const count = products.filter(
									(product) =>
										matches(product, selection, id) &&
										tagsOf(product, id).includes(option),
								).length;
								const checked =
									selection[id]?.includes(option) ?? false;
								return (
									<Checkbox
										key={option}
										size="sm"
										checked={checked}
										disabled={count === 0 && !checked}
										onChange={() => toggle(id, option)}
										label={
											<span className="font-normal">
												{option}{" "}
												<span className="tabular-nums text-muted-foreground">
													{count}
												</span>
											</span>
										}
									/>
								);
							})}
						</div>
					</fieldset>
				);
			})}
		</div>
	);

	return (
		<div className={cn("@container w-full text-foreground", className)}>
			<div className="flex flex-wrap items-center gap-3">
				{filters.length > 0 && (
					<Button
						variant="secondary"
						leftIcon={<Icon name="sliders" />}
						aria-haspopup="dialog"
						onClick={() => setOpen(true)}
						className="@4xl:hidden"
					>
						Filters
						{active > 0 && (
							<span className="tabular-nums text-muted-foreground">
								{active}
							</span>
						)}
					</Button>
				)}
				<p
					role="status"
					className="text-sm tabular-nums text-muted-foreground"
				>
					{amount}
				</p>
				{sortable && (
					<div className="ml-auto">
						<Select
							aria-label="Sort products"
							options={sortOptions}
							value={sort}
							onValueChange={(value) =>
								setSort(value as ProductSort)
							}
						/>
					</div>
				)}
			</div>

			<div
				className={cn(
					"mt-6",
					filters.length > 0 &&
						"@4xl:grid @4xl:grid-cols-[11rem_minmax(0,1fr)] @4xl:gap-10",
				)}
			>
				{filters.length > 0 && (
					<div className="hidden @4xl:block">
						{filterList}
						{active > 0 && (
							<Button
								variant="secondary"
								size="sm"
								className="mt-8"
								onClick={clear}
							>
								Clear filters
							</Button>
						)}
					</div>
				)}
				{visible.length > 0 ? (
					<ul className="grid grid-cols-2 gap-x-4 gap-y-10 @2xl:grid-cols-3">
						{visible.map(({ id, tags: _, ...product }) => (
							<li key={id}>
								<ProductCard
									currency={currency}
									locale={locale}
									linkComponent={linkComponent}
									{...product}
								/>
							</li>
						))}
					</ul>
				) : (
					(empty ?? (
						<EmptyState
							sketch="search"
							title="No products found"
							description="Try fewer filters."
							actions={
								active > 0 && (
									<Button size="sm" onClick={clear}>
										Clear filters
									</Button>
								)
							}
						/>
					))
				)}
			</div>

			<Sheet open={open} onOpenChange={setOpen} side="left" size="sm">
				<SheetHeader>
					<SheetTitle>Filters</SheetTitle>
				</SheetHeader>
				<SheetClose />
				<SheetBody>{filterList}</SheetBody>
				<SheetFooter>
					<Button
						variant="secondary"
						disabled={active === 0}
						onClick={clear}
					>
						Clear
					</Button>
					<Button onClick={() => setOpen(false)}>
						Show {amount}
					</Button>
				</SheetFooter>
			</Sheet>
		</div>
	);
}

/**
 * Lista produktów z filtrami i kolejnością. Filtry stoją z boku, a w wąskim miejscu otwierają
 * się w panelu.
 */
export const ProductGrid = withLoading<ProductGridProps>(
	"ProductGrid",
	ProductGridView,
	{
		products: Array.from({ length: 6 }, (_, index) => ({
			id: `${index}`,
			name: "Product name",
			href: "#",
			description: "Short description",
			price: 100,
			image: <Skeleton className="size-full rounded-none" />,
		})),
	},
);
