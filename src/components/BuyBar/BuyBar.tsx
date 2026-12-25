import { useEffect, useState, type ReactNode, type RefObject } from "react";
import { cn } from "../../lib/cn";

export interface BuyBarProps {
	name: ReactNode;
	/** Małe zdjęcie produktu. */
	image?: ReactNode;
	/** Pod nazwą, np. wybrany kolor. */
	description?: ReactNode;
	/** Zwykle Price w rozmiarze `sm`. */
	price?: ReactNode;
	/** Przycisk zakupu. */
	children: ReactNode;
	/** Główny przycisk na stronie. Pasek pokazuje się, gdy go nie widać. Bez tego jest zawsze. */
	watch?: RefObject<HTMLElement | null>;
	className?: string;
}

/**
 * Pasek z ceną i przyciskiem przy dolnej krawędzi ekranu. Wstaw go na końcu tej części strony,
 * przy której ma zostać, wtedy nie zasłoni stopki.
 */
export function BuyBar({
	name,
	image,
	description,
	price,
	children,
	watch,
	className,
}: BuyBarProps) {
	const [visible, setVisible] = useState(!watch);

	useEffect(() => {
		const target = watch?.current;
		if (!target) {
			setVisible(true);
			return;
		}
		const observer = new IntersectionObserver(([entry]) =>
			setVisible(!entry.isIntersecting),
		);
		observer.observe(target);
		return () => observer.disconnect();
	}, [watch]);

	return (
		<div
			className={cn(
				"@container sticky bottom-0 z-20 w-full border-t border-border bg-background/90 text-foreground backdrop-blur-md",
				"transition-[translate,opacity,visibility] duration-300 ease-out motion-reduce:transition-none",
				// `invisible` zabiera też przycisk z klawiatury.
				!visible && "invisible translate-y-full opacity-0",
				className,
			)}
		>
			<div className="mx-auto flex max-w-page items-center gap-4 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] @4xl:px-6">
				{image && (
					<div className="hidden size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-surface @md:flex [&>img]:size-full [&>img]:object-cover">
						{image}
					</div>
				)}
				<div className="min-w-0 flex-1">
					<div className="truncate text-sm font-medium">{name}</div>
					{description && (
						<div className="hidden truncate text-sm text-muted-foreground @2xl:block">
							{description}
						</div>
					)}
					{price && <div className="@2xl:hidden">{price}</div>}
				</div>
				{price && <div className="hidden @2xl:block">{price}</div>}
				<div className="flex shrink-0 items-center gap-2">
					{children}
				</div>
			</div>
		</div>
	);
}
