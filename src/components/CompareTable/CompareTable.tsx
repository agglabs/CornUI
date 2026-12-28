import { useState, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Icon } from "../Icon";
import { Switch } from "../Switch";
import { withLoading } from "../Loading";

export interface CompareProduct {
	id: string;
	name: ReactNode;
	image?: ReactNode;
	/** Zwykle Price w rozmiarze `sm`. */
	price?: ReactNode;
	/** Przycisk pod nazwą. */
	action?: ReactNode;
}

export interface CompareRow {
	label: string;
	/** Wartości w kolejności produktów. `true` i `false` to znak zamiast tekstu. */
	values: (string | number | boolean)[];
}

export interface CompareTableProps {
	products: CompareProduct[];
	rows: CompareRow[];
	/** Przełącznik, który chowa takie same wiersze. */
	differences?: boolean;
	/** Nazwa tabeli dla czytników ekranu. */
	"aria-label"?: string;
	className?: string;
}

const show = (value: string | number | boolean) =>
	typeof value === "boolean" ? (
		<>
			<Icon
				name={value ? "check" : "minus"}
				strokeWidth={2}
				className={cn("size-4", !value && "text-muted-foreground")}
			/>
			<span className="sr-only">{value ? "Yes" : "No"}</span>
		</>
	) : (
		value
	);

function CompareTableView({
	products,
	rows,
	differences = false,
	"aria-label": ariaLabel = "Compare products",
	className,
}: CompareTableProps) {
	const [onlyDifferent, setOnlyDifferent] = useState(false);
	const visible = onlyDifferent
		? rows.filter(({ values }) => new Set(values).size > 1)
		: rows;
	const stickyClass =
		"sticky left-0 z-1 w-28 min-w-28 bg-background pr-4 @2xl:w-48 @2xl:min-w-48";

	return (
		<div className={cn("@container w-full text-foreground", className)}>
			{differences && (
				<Switch
					size="sm"
					label="Only differences"
					checked={onlyDifferent}
					onChange={(event) => setOnlyDifferent(event.target.checked)}
					className="mb-6"
				/>
			)}
			<div
				tabIndex={0}
				role="region"
				aria-label={ariaLabel}
				className="overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
			>
				<table className="w-full border-separate border-spacing-0 text-left text-sm">
					<thead>
						<tr>
							<td className={stickyClass} />
							{products.map((product) => (
								<th
									key={product.id}
									scope="col"
									className="min-w-40 pb-6 pr-4 align-top font-normal last:pr-0"
								>
									{product.image && (
										<div className="mb-4 flex aspect-square max-w-52 items-center justify-center overflow-hidden rounded-panel bg-surface [&>img]:size-full [&>img]:object-cover [&>svg]:h-1/2 [&>svg]:max-w-none">
											{product.image}
										</div>
									)}
									<div className="font-medium">
										{product.name}
									</div>
									{product.price && (
										<div className="mt-1">
											{product.price}
										</div>
									)}
									{product.action && (
										<div className="mt-4">
											{product.action}
										</div>
									)}
								</th>
							))}
						</tr>
					</thead>
					<tbody className="[&>tr>*]:border-t [&>tr>*]:border-border [&>tr>*]:py-3.5">
						{visible.map(({ label, values }) => (
							<tr key={label}>
								<th
									scope="row"
									className={cn(
										stickyClass,
										"align-top font-normal text-muted-foreground",
									)}
								>
									{label}
								</th>
								{products.map((product, index) => (
									<td
										key={product.id}
										className="pr-4 align-top tabular-nums last:pr-0"
									>
										{show(values[index] ?? "–")}
									</td>
								))}
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	);
}

/** Porównanie produktów obok siebie. W wąskim miejscu przewija się w bok, a nazwy cech zostają. */
export const CompareTable = withLoading<CompareTableProps>(
	"CompareTable",
	CompareTableView,
	{
		products: Array.from({ length: 3 }, (_, index) => ({
			id: `${index}`,
			name: "Product name",
		})),
		rows: Array.from({ length: 5 }, (_, index) => ({
			label: `Property ${index}`,
			values: ["Value", "Value", "Value"],
		})),
	},
);
