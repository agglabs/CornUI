import {
	useLayoutEffect,
	useRef,
	useState,
	type CSSProperties,
	type ReactNode,
} from "react";
import { cn } from "../../lib/cn";
import { LoadingContext } from "./context";
import { measure, type Shape } from "./measure";

export interface LoadingProps {
	/** Zamienia treść na szkielet. */
	loading?: boolean;
	/** Dowolne elementy. Podczas ładowania mogą mieć przykładowe dane, bo ich nie widać. */
	children: ReactNode;
	/** Klasy kontenera szkieletu, np. `w-full` w rzędzie flex. */
	className?: string;
}

/**
 * Szkielet dowolnego elementu. Mierzy jego teksty, przyciski i obrazki i rysuje w tych samych
 * miejscach szare kształty, więc po załadowaniu nic nie skacze. Elementy z danymi, np. Table,
 * Timeline i ProductCard, mają własny prop `loading` i nie potrzebują przykładowych danych.
 */
export function Loading({ loading = true, children, className }: LoadingProps) {
	if (!loading) return <>{children}</>;
	return <Placeholder className={className}>{children}</Placeholder>;
}

function Placeholder({ children, className }: Omit<LoadingProps, "loading">) {
	const content = useRef<HTMLDivElement>(null);
	const [shapes, setShapes] = useState<Shape[]>([]);

	useLayoutEffect(() => {
		const element = content.current;
		if (!element) return;
		// Przykładowej treści nie da się kliknąć ani odczytać.
		element.inert = true;
		let last = "";
		const update = () => {
			const next = measure(element);
			const key = JSON.stringify(next);
			if (key === last) return;
			last = key;
			setShapes(next);
		};
		update();
		const resize = new ResizeObserver(update);
		resize.observe(element);
		// Np. wykres rysuje się dopiero, gdy pozna swoją szerokość.
		const change = new MutationObserver(update);
		change.observe(element, {
			childList: true,
			characterData: true,
			subtree: true,
		});
		// Ramki mają kolory z motywu. Drugi raz, gdy skończą się przejścia między kolorami.
		let timer = 0;
		const theme = new MutationObserver(() => {
			update();
			window.clearTimeout(timer);
			timer = window.setTimeout(update, 400);
		});
		theme.observe(document.documentElement, {
			attributeFilter: ["data-theme"],
		});
		return () => {
			window.clearTimeout(timer);
			theme.disconnect();
			resize.disconnect();
			change.disconnect();
		};
	}, []);

	return (
		<div aria-busy="true" className={cn("min-w-0", className)}>
			<span className="sr-only">Loading…</span>
			{/* Kształty liczą się od treści, więc odstęp kontenera ich nie przesuwa. */}
			<div className="relative">
				<div
					ref={content}
					data-skeleton
					aria-hidden="true"
					className="opacity-0"
				>
					<LoadingContext.Provider value={true}>
						{children}
					</LoadingContext.Provider>
				</div>
				<div
					aria-hidden="true"
					className="pointer-events-none absolute inset-0"
				>
					{shapes.map(
						({ kind, x, y, width, height, style, html }, index) => (
							<div
								key={index}
								className={cn(
									"absolute box-border",
									kind !== "frame" &&
										kind !== "drawing" &&
										"animate-pulse bg-secondary motion-reduce:animate-none",
								)}
								dangerouslySetInnerHTML={
									html ? { __html: html } : undefined
								}
								style={
									{
										...style,
										left: x,
										top: y,
										width,
										height,
									} as CSSProperties
								}
							/>
						),
					)}
				</div>
			</div>
		</div>
	);
}
