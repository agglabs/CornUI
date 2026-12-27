import { useEffect, useState, type ReactNode } from "react";
import { cn } from "../../lib/cn";

export interface LoadingScreenProps {
	/** Zmiana na `false` płynnie chowa ekran. Domyślnie `true`. */
	open?: boolean;
	/**
	 * `fill`: samo logo jest paskiem postępu. `underline`: logo i linia tej samej szerokości.
	 * `edge`: logo na środku i linia na dolnej krawędzi ekranu.
	 * `radar`: kręgi rozchodzące się od logo. `orbit`: logo z krążącym światłem.
	 * `line`: logo i cienka linia. `pixels`: fala po siatce kwadratów, bez logo.
	 * `counter`: duży napis na dole i linia na całą szerokość.
	 */
	variant?:
		| "fill"
		| "underline"
		| "edge"
		| "radar"
		| "orbit"
		| "line"
		| "pixels"
		| "counter";
	/** Znak albo pełny napis jako SVG. W `fill` jest rysowany dwa razy, więc nie może mieć `id`. */
	logo?: ReactNode;
	/** Wysokość logo. Domyślnie `sm`: 22 px, tyle co w Sidebar. `lg` rośnie z ekranem. */
	logoSize?: "sm" | "md" | "lg";
	/** Tekst na ekranie i nazwa dla czytnika ekranu. */
	label?: string;
	/** Czy tekst i procenty widać. Czytnik ekranu zna go zawsze. */
	showLabel?: boolean;
	/** Postęp od 0 do 100. Bez niego ekran pokazuje samo oczekiwanie. */
	value?: number;
	/** `false` wypełnia najbliższy element z `relative` zamiast całego ekranu. */
	fullScreen?: boolean;
	className?: string;
}

/** Czas znikania w ms. Ten sam co `--animate-overlay-out` w theme.css. */
const closeTime = 220;
const gridSize = 5;

/** Cienka linia: z postępem rośnie, bez niego przesuwa się po niej światło. */
function Line({ value, className }: { value?: number; className?: string }) {
	return (
		<div className={cn("h-px overflow-hidden bg-border", className)}>
			{value === undefined ? (
				<div className="h-full w-1/3 animate-loader-slide bg-linear-to-r from-transparent via-foreground to-transparent motion-reduce:mx-auto motion-reduce:animate-none" />
			) : (
				<div
					className="h-full bg-foreground transition-[width] duration-300 ease-out motion-reduce:transition-none"
					style={{ width: `${value}%` }}
				/>
			)}
		</div>
	);
}

const logoSizes = {
	sm: "[&_svg]:h-5.5",
	md: "[&_svg]:h-10",
	lg: "[&_svg]:h-[clamp(2.75rem,8vw,6.5rem)]",
} as const;

/** Logo, które samo pokazuje postęp. Bez postępu przechodzi po nim światło. */
function Fill({ logo, value }: { logo: ReactNode; value?: number }) {
	return (
		<div className="relative">
			<div className="opacity-15">{logo}</div>
			<div
				className={cn(
					"absolute inset-0",
					value === undefined
						? "animate-loader-shine [mask-image:linear-gradient(100deg,transparent_35%,#000_50%,transparent_65%)] [mask-position:50%_0] [mask-size:300%_100%] motion-reduce:animate-none"
						: "transition-[clip-path] duration-300 ease-out motion-reduce:transition-none",
				)}
				style={
					value === undefined
						? undefined
						: { clipPath: `inset(0 ${100 - value}% 0 0)` }
				}
			>
				{logo}
			</div>
		</div>
	);
}

function Radar({ logo }: { logo: ReactNode }) {
	return (
		<div className="relative flex size-40 items-center justify-center">
			{[0, 1, 2].map((ring) => (
				<span
					key={ring}
					className="absolute inset-0 animate-loader-ring rounded-full border border-foreground/50 motion-reduce:animate-none"
					style={{
						// Ujemne opóźnienie: kręgi są rozłożone już w pierwszej klatce.
						animationDelay: `${ring * -1.2}s`,
						// Bez ruchu zostają trzy stałe kręgi.
						scale: `${1 - ring * 0.25}`,
						opacity: 0.25 + ring * 0.2,
					}}
				/>
			))}
			{logo}
		</div>
	);
}

function Orbit({ logo }: { logo: ReactNode }) {
	return (
		<div className="relative flex size-20 items-center justify-center">
			<span className="absolute inset-0 rounded-full border border-border" />
			<span className="absolute inset-0 animate-spin [animation-duration:2.4s] motion-reduce:animate-none">
				{/* Ogon światła: stożek przycięty do cienkiego pierścienia. */}
				<span className="absolute inset-0 rounded-full bg-[conic-gradient(transparent_50%,var(--color-foreground))] [mask:radial-gradient(farthest-side,transparent_calc(100%-1.5px),#000_calc(100%-1px))]" />
				<span className="absolute left-1/2 top-0 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground shadow-[0_0_12px_var(--color-foreground)]" />
			</span>
			{logo}
		</div>
	);
}

function Pixels() {
	const middle = (gridSize - 1) / 2;
	return (
		<div className="grid grid-cols-5 gap-1.5">
			{Array.from({ length: gridSize ** 2 }, (_, index) => {
				const x = (index % gridSize) - middle;
				const y = Math.floor(index / gridSize) - middle;
				return (
					<span
						key={index}
						className="size-3 animate-loader-pixel bg-foreground motion-reduce:animate-none"
						style={{
							animationDelay: `${Math.hypot(x, y) * 0.22 - 2}s`,
							opacity: 0.8 - Math.hypot(x, y) * 0.22,
						}}
					/>
				);
			})}
		</div>
	);
}

/**
 * Ekran ładowania na całą stronę, np. zanim aplikacja sprawdzi logowanie. Nie używa portalu,
 * więc działa też w HTML z serwera, ale trzymaj go wysoko w drzewie, poza elementami
 * z `transform`. Przy włączonym ograniczeniu ruchu stoi w miejscu.
 */
export function LoadingScreen({
	open = true,
	variant = "fill",
	logo: logoNode,
	logoSize = "sm",
	label = "Loading",
	showLabel = true,
	value: rawValue,
	fullScreen = true,
	className,
}: LoadingScreenProps) {
	const [shown, setShown] = useState(open);
	if (open && !shown) setShown(true);

	useEffect(() => {
		if (open) return;
		const timer = setTimeout(() => setShown(false), closeTime);
		return () => clearTimeout(timer);
	}, [open]);

	if (!open && !shown) return null;

	const logo = logoNode && (
		<div
			className={cn(
				"relative flex items-center justify-center [&_svg]:w-auto",
				logoSizes[logoSize],
			)}
		>
			{logoNode}
		</div>
	);

	const value =
		rawValue === undefined
			? undefined
			: Math.round(Math.min(100, Math.max(0, rawValue)));

	return (
		<div
			role="progressbar"
			aria-label={label}
			aria-valuemin={0}
			aria-valuemax={100}
			aria-valuenow={value}
			className={cn(
				"inset-0 overflow-hidden bg-background text-foreground",
				fullScreen ? "fixed z-50" : "absolute",
				!open &&
					"pointer-events-none animate-overlay-out motion-reduce:animate-none motion-reduce:opacity-0",
				className,
			)}
		>
			{variant === "counter" ? (
				<div className="flex h-full flex-col justify-between">
					<div className="flex p-6 sm:p-10">{logo}</div>
					<div>
						<div className="flex items-end justify-between gap-6 px-6 pb-6 sm:px-10 sm:pb-8">
							{showLabel && (
								<span
									className={
										value === undefined
											? "text-5xl font-medium leading-none tracking-tighter"
											: "text-sm text-muted-foreground"
									}
								>
									{label}
								</span>
							)}
							{value !== undefined && (
								<span className="ml-auto text-8xl font-medium leading-[0.8] tracking-tighter tabular-nums">
									{value}
								</span>
							)}
						</div>
						<Line value={value} className="h-0.5" />
					</div>
				</div>
			) : (
				<div className="flex h-full flex-col items-center justify-center gap-8 p-6">
					{variant === "fill" && <Fill logo={logo} value={value} />}
					{variant === "underline" && (
						<div className="grid gap-4">
							{logo}
							<Line value={value} />
						</div>
					)}
					{variant === "edge" && (
						<>
							{logo}
							<Line
								value={value}
								className="absolute inset-x-0 bottom-0 h-0.5 bg-transparent"
							/>
						</>
					)}
					{variant === "radar" && <Radar logo={logo} />}
					{variant === "orbit" && <Orbit logo={logo} />}
					{variant === "pixels" && <Pixels />}
					{variant === "line" && (
						<>
							{logo}
							<Line value={value} className="w-48" />
						</>
					)}
					{showLabel && (
						<div className="flex gap-2 text-sm text-muted-foreground">
							<span>{label}</span>
							{value !== undefined && (
								<span className="tabular-nums text-foreground">
									{value}%
								</span>
							)}
						</div>
					)}
				</div>
			)}
		</div>
	);
}
