import { type ElementType, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { type MoneyFormat } from "../../lib/money";
import { Price } from "../Price";
import { withLoading } from "../Loading";
import { Skeleton } from "../Skeleton";

export interface ProductCardProps extends MoneyFormat {
	name: string;
	/** Strona produktu. Klika się cała karta. */
	href: string;
	/** `<img>` albo Sketch. */
	image: ReactNode;
	/** Jedno krótkie zdanie. */
	description?: ReactNode;
	price: number;
	/** Cena przed obniżką. */
	was?: number;
	/** Najniższa z kilku cen: dopisuje „From”. */
	from?: boolean;
	/** Etykieta na zdjęciu, np. „New” albo „Preorder”. */
	badge?: ReactNode;
	/** Przygasza zdjęcie i zamiast etykiety pokazuje „Sold out”. */
	soldOut?: boolean;
	/** Kolory, w jakich jest produkt. */
	colors?: { name: string; value: string }[];
	/** Przycisk pod ceną, np. dodanie do koszyka. */
	action?: ReactNode;
	/** Poziom nagłówka z nazwą. */
	headingLevel?: 2 | 3 | 4;
	/** Komponent linku z routera, który przyjmuje `href`, np. `Link` z Next.js. */
	linkComponent?: ElementType;
	className?: string;
}

/** Ile kółek z kolorami mieści się pod nazwą. */
const MAX_COLORS = 5;

function ProductCardView({
	name,
	href,
	image,
	description,
	price,
	was,
	from,
	currency,
	locale,
	badge,
	soldOut = false,
	colors = [],
	action,
	headingLevel = 3,
	linkComponent: Link = "a",
	className,
}: ProductCardProps) {
	const Heading = `h${headingLevel}` as const;
	const label = soldOut ? "Sold out" : badge;
	return (
		<article
			className={cn(
				"group/product relative flex h-full flex-col text-foreground",
				className,
			)}
		>
			<div
				className={cn(
					"relative flex aspect-square items-center justify-center overflow-hidden rounded-panel bg-surface",
					"[&>img]:size-full [&>img]:object-cover [&>svg]:h-1/2 [&>svg]:max-w-none",
					"[&>img]:transition-transform [&>img]:duration-500 [&>img]:ease-out group-hover/product:[&>img]:scale-103 motion-reduce:[&>img]:transition-none",
					"group-has-[a:focus-visible]/product:outline-2 group-has-[a:focus-visible]/product:outline-offset-2 group-has-[a:focus-visible]/product:outline-primary",
					soldOut && "[&>img]:opacity-40 [&>svg]:opacity-40",
				)}
			>
				{image}
				{label && (
					<span className="absolute left-3 top-3 rounded-full bg-background/85 px-2.5 py-1 text-xs font-medium backdrop-blur-sm">
						{label}
					</span>
				)}
			</div>
			<div className="flex flex-1 flex-col pt-4">
				<Heading className="font-medium">
					<Link
						href={href}
						// Link przykrywa całą kartę, a przycisk leży nad nim.
						className="outline-none after:absolute after:inset-0 after:content-['']"
					>
						{name}
					</Link>
				</Heading>
				{description && (
					<p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
						{description}
					</p>
				)}
				{colors.length > 0 && (
					<ul
						aria-label="Colors"
						className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground"
					>
						{colors.slice(0, MAX_COLORS).map((color) => (
							<li
								key={color.name}
								className="size-3.5 rounded-full shadow-[inset_0_0_0_1px_var(--color-border-control)]"
								style={{ background: color.value }}
							>
								<span className="sr-only">{color.name}</span>
							</li>
						))}
						{colors.length > MAX_COLORS && (
							<li>+{colors.length - MAX_COLORS}</li>
						)}
					</ul>
				)}
				<Price
					amount={price}
					was={was}
					from={from}
					currency={currency}
					locale={locale}
					size="sm"
					className="mt-2"
				/>
				{action && (
					<div className="relative z-1 mt-auto w-fit pt-4">
						{action}
					</div>
				)}
			</div>
		</article>
	);
}

/** Produkt na liście: zdjęcie, nazwa i cena. */
export const ProductCard = withLoading<ProductCardProps>(
	"ProductCard",
	ProductCardView,
	{
		name: "Product name",
		description: "Short description",
		price: 100,
		image: <Skeleton className="size-full rounded-none" />,
	},
);
