import { type ReactNode } from "react";
import { solidClass } from "../Blueprint/solid";
import { cn } from "../../lib/cn";

export interface HeroProps {
	/** Mały tekst nad tytułem, np. nazwa produktu albo data artykułu. */
	eyebrow?: ReactNode;
	title: ReactNode;
	/** Jedno albo dwa zdania. */
	description?: ReactNode;
	/** Zwykle jeden główny przycisk i jeden dodatkowy. */
	actions?: ReactNode;
	/** Obrazek, film albo Sketch. */
	media?: ReactNode;
	/**
	 * `center`: strona główna. `left`: podstrona albo artykuł. `split`: tekst obok obrazka,
	 * np. produkt. `cover`: tekst na obrazku, np. premiera.
	 */
	layout?: "center" | "left" | "split" | "cover";
	/** Tło pod tekstem, np. Blueprint. W `cover` tłem jest `media`. */
	background?: ReactNode;
	/** Na cały ekran pod headerem. Tekst stoi na środku wysokości. */
	fullHeight?: boolean;
	/** Poziom nagłówka. Domyślnie 1, bo to tytuł całej strony. */
	headingLevel?: 1 | 2 | 3;
	className?: string;
}

const titleSizes = {
	center: "text-5xl @3xl:text-7xl",
	left: "text-4xl @3xl:text-6xl",
	split: "text-4xl @3xl:text-5xl @5xl:text-6xl",
	cover: "text-5xl @3xl:text-7xl",
};

/** Wysokość ekranu bez headera i paska nad nim. */
const screenClass =
	"min-h-[calc(var(--viewport-height,100dvh)-4rem-var(--banner-height,0px))]";

/** Duży tytuł na samej górze strony internetowej. Jeden na stronę. */
export function Hero({
	eyebrow,
	title,
	description,
	actions,
	media,
	background,
	layout = "center",
	fullHeight = false,
	headingLevel = 1,
	className,
}: HeroProps) {
	const Heading = `h${headingLevel}` as const;
	const center = layout === "center";
	const cover = layout === "cover";
	const split = layout === "split";

	const text = (
		<div className={cn("min-w-0", center && "flex flex-col items-center")}>
			{eyebrow && (
				<div
					className={cn(
						"mb-5 text-sm",
						cover ? "text-white/75" : "text-muted-foreground",
					)}
				>
					{eyebrow}
				</div>
			)}
			<Heading
				className={cn(
					"max-w-4xl font-medium leading-[1.05] tracking-tighter text-balance",
					titleSizes[layout],
				)}
			>
				{title}
			</Heading>
			{description && (
				<p
					className={cn(
						"mt-6 max-w-xl leading-relaxed text-pretty @3xl:text-lg",
						cover ? "text-white/75" : "text-muted-foreground",
					)}
				>
					{description}
				</p>
			)}
			{actions && (
				<div
					className={cn(
						"mt-8 flex flex-wrap items-center gap-3",
						center && "justify-center",
					)}
				>
					{actions}
				</div>
			)}
		</div>
	);

	if (cover)
		return (
			// Zdjęcie jest zawsze przyciemnione, więc tekst zostaje biały.
			<section
				data-theme="dark"
				className={cn(
					"@container relative w-full overflow-hidden bg-black text-white",
					className,
				)}
			>
				<div className="absolute inset-0 *:size-full *:object-cover">
					{media}
				</div>
				<div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/35 to-black/10" />
				<div
					className={cn(
						"relative mx-auto flex max-w-page flex-col justify-end px-4 pb-12 pt-32 @4xl:px-6 @4xl:pb-16",
						fullHeight
							? screenClass
							: "min-h-[min(44rem,var(--viewport-height,100dvh))]",
					)}
				>
					{text}
				</div>
			</section>
		);

	return (
		<section
			className={cn(
				"@container relative w-full overflow-hidden text-foreground",
				background && solidClass,
				className,
			)}
		>
			{background}
			<div
				className={cn(
					"relative mx-auto max-w-page px-4 py-16 @4xl:px-6 @4xl:py-24",
					center && "text-center",
					split && "grid items-center gap-12 @3xl:grid-cols-2",
					fullHeight && [
						screenClass,
						!split && "flex flex-col justify-center",
					],
				)}
			>
				{text}
				{media && (
					<div
						className={cn(
							"min-w-0 [&>img]:w-full [&>img]:rounded-panel [&>img]:object-cover [&>video]:w-full [&>video]:rounded-panel",
							"[&>svg]:mx-auto",
							split
								? "[&>img]:aspect-square"
								: "mt-14 [&>img]:aspect-[2/1]",
						)}
					>
						{media}
					</div>
				)}
			</div>
		</section>
	);
}
