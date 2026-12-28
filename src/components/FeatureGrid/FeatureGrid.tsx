import { type ElementType, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Icon } from "../Icon";
import { Sketch, type SketchName } from "../Sketch";
import { withLoading } from "../Loading";
import { Skeleton } from "../Skeleton";

export interface Feature {
	title: string;
	description?: ReactNode;
	/** Cały kafelek staje się linkiem. */
	href?: string;
	/** Zdjęcie na cały kafelek, z tekstem na dole. */
	image?: string;
	/** Rysunek nad tekstem. */
	sketch?: SketchName;
	/** Mała ikona nad tekstem. */
	icon?: ReactNode;
	/** Cokolwiek innego nad tekstem, np. wykres. */
	media?: ReactNode;
	/** `wide` zajmuje dwie kolumny, a `large` dwie kolumny i dwa rzędy. */
	size?: "small" | "wide" | "large";
}

export interface FeatureGridProps {
	items: Feature[];
	/** Kolumny na szerokim ekranie. */
	columns?: 2 | 3 | 4;
	/** Poziom nagłówka w kafelku. Domyślnie 3, bo nad siatką stoi SectionHeader. */
	headingLevel?: 2 | 3 | 4;
	/** Komponent linku z routera, który przyjmuje `href`. */
	linkComponent?: ElementType;
	className?: string;
}

const columnClass = {
	2: "@2xl:grid-cols-2",
	3: "@2xl:grid-cols-2 @4xl:grid-cols-3",
	4: "@2xl:grid-cols-2 @4xl:grid-cols-4",
};

const sizeClass = {
	small: "",
	wide: "@2xl:col-span-2",
	large: "@2xl:col-span-2 @2xl:row-span-2",
};

function FeatureGridView({
	items,
	columns = 3,
	headingLevel = 3,
	linkComponent: Link = "a",
	className,
}: FeatureGridProps) {
	const Heading = `h${headingLevel}` as const;

	const renderItem = (item: Feature) => {
		const { title, description, href, image, sketch, icon, size } = item;
		const large = size === "large";
		const picture =
			item.media ??
			(sketch && (
				<Sketch
					name={sketch}
					className={large ? "h-64" : "h-32 @4xl:h-36"}
				/>
			));
		return (
			<li
				key={title}
				data-theme={image ? "dark" : undefined}
				className={cn(
					"group/feature relative flex min-w-0 flex-col overflow-hidden rounded-panel border border-border bg-surface",
					sizeClass[size ?? "small"],
					image && "min-h-80 justify-end border-0 bg-black",
					href && [
						"transition-colors hover:border-border-control",
						"has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-primary",
					],
				)}
			>
				{image && (
					<>
						<img
							src={image}
							alt=""
							className={cn(
								"absolute inset-0 size-full object-cover",
								href &&
									"transition-transform duration-700 group-hover/feature:scale-103 motion-reduce:transition-none",
							)}
						/>
						<div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
					</>
				)}
				{!image && picture && (
					<div className="flex min-h-48 min-w-0 flex-1 items-center justify-center px-6 pt-6">
						{picture}
					</div>
				)}
				<div
					className={cn(
						// Bez `relative`: pole linku ma objąć cały kafelek.
						"z-1 p-6",
						large && "@4xl:p-8",
						!image && !picture && "flex flex-1 flex-col",
					)}
				>
					{icon && (
						<span className="mb-10 flex [&_svg]:size-6">
							{icon}
						</span>
					)}
					<Heading
						className={cn(
							"flex items-center gap-1 font-medium tracking-tight",
							large ? "text-2xl" : "text-lg",
							image && "text-white",
							!image && !picture && "mt-auto",
						)}
					>
						{href ? (
							<Link
								href={href}
								className="outline-none after:absolute after:inset-0"
							>
								{title}
							</Link>
						) : (
							title
						)}
						{href && (
							<Icon
								name="chevron-right"
								className="size-4 shrink-0 transition-transform group-hover/feature:translate-x-0.5 motion-reduce:transition-none"
							/>
						)}
					</Heading>
					{description && (
						<p
							className={cn(
								"mt-1.5 max-w-xl leading-relaxed text-pretty",
								image
									? "text-white/75"
									: "text-muted-foreground",
							)}
						>
							{description}
						</p>
					)}
				</div>
			</li>
		);
	};

	return (
		<div className={cn("@container w-full text-foreground", className)}>
			<ul className={cn("grid gap-4", columnClass[columns])}>
				{items.map(renderItem)}
			</ul>
		</div>
	);
}

/** Kafelki różnej wielkości: funkcje produktu albo same produkty. */
export const FeatureGrid = withLoading<FeatureGridProps>(
	"FeatureGrid",
	FeatureGridView,
	{
		items: Array.from({ length: 3 }, (_, index) => ({
			title: `Feature title ${index + 1}`,
			description: "A short sentence that describes this feature.",
			icon: <Skeleton className="size-5" />,
		})),
	},
);
