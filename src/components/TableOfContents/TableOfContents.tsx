import { useEffect, useRef, useState } from "react";
import { cn } from "../../lib/cn";

export interface TocItem {
	/** `id` nagłówka na stronie. */
	id: string;
	label: string;
	/** 3 to podpunkt. Domyślnie 2. */
	level?: 2 | 3;
}

export interface TableOfContentsProps {
	items: TocItem[];
	title?: string;
	className?: string;
}

/** Element, który przewija nagłówek. `null` to całe okno. */
function scrollerOf(element: HTMLElement): HTMLElement | null {
	for (
		let parent = element.parentElement;
		parent && parent !== document.body;
		parent = parent.parentElement
	)
		if (/auto|scroll/.test(getComputedStyle(parent).overflowY))
			return parent;
	return null;
}

/** Nagłówek, który właśnie się czyta: ostatni, który minął górę ekranu. */
function readingId(ids: string[]): string | undefined {
	const headings = ids
		.map((id) => document.getElementById(id))
		.filter((heading) => heading !== null);
	if (headings.length === 0) return undefined;
	const scroller = scrollerOf(headings[0]);
	const box = scroller ?? document.documentElement;
	const top = scroller?.getBoundingClientRect().top ?? 0;
	if (
		box.scrollTop > 0 &&
		box.scrollTop + box.clientHeight >= box.scrollHeight - 2
	)
		return headings[headings.length - 1].id;
	const passed = headings.filter((heading) => {
		const margin = parseFloat(getComputedStyle(heading).scrollMarginTop);
		return heading.getBoundingClientRect().top - top <= margin + 8;
	});
	return (passed[passed.length - 1] ?? headings[0]).id;
}

/** Spis nagłówków strony. Zaznacza ten, przy którym jest czytelnik. */
export function TableOfContents({
	items,
	title = "On this page",
	className,
}: TableOfContentsProps) {
	const [active, setActive] = useState<string>();
	/** Po kliknięciu zaznaczenie stoi, dopóki ktoś sam nie przewinie. */
	const clicked = useRef(false);
	const key = items.map(({ id }) => id).join(" ");

	useEffect(() => {
		const update = () => {
			if (!clicked.current) setActive(readingId(key.split(" ")));
		};
		const release = () => {
			clicked.current = false;
		};
		release();
		update();
		// `capture`, bo przewijać może też element w środku strony.
		const options = { capture: true, passive: true };
		const releases = ["wheel", "touchmove", "keydown", "pointerdown"];
		document.addEventListener("scroll", update, options);
		window.addEventListener("resize", update);
		for (const name of releases)
			document.addEventListener(name, release, options);
		return () => {
			document.removeEventListener("scroll", update, options);
			window.removeEventListener("resize", update);
			for (const name of releases)
				document.removeEventListener(name, release, options);
		};
	}, [key]);

	if (items.length === 0) return null;
	return (
		<nav aria-label={title} className={cn("text-sm", className)}>
			<div aria-hidden="true" className="mb-3 font-medium">
				{title}
			</div>
			<ul className="border-l border-border">
				{items.map(({ id, label, level = 2 }) => (
					<li key={id}>
						<a
							href={`#${id}`}
							aria-current={
								id === active ? "location" : undefined
							}
							onClick={() => {
								clicked.current = true;
								setActive(id);
							}}
							className={cn(
								"-ml-px block border-l border-transparent py-1 pr-2 text-pretty text-muted-foreground transition-colors hover:text-foreground",
								"aria-[current]:border-foreground aria-[current]:text-foreground",
								"focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary",
								level === 3 ? "pl-7" : "pl-4",
							)}
						>
							{label}
						</a>
					</li>
				))}
			</ul>
		</nav>
	);
}
