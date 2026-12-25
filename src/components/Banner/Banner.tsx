import {
	useEffect,
	useLayoutEffect,
	useRef,
	useState,
	type HTMLAttributes,
	type ReactNode,
} from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/cn";
import { Icon } from "../Icon";

/** Tyle trwa zwijanie paska po zamknięciu. */
const CLOSE_TIME = 250;

// Na serwerze useLayoutEffect tylko wypisuje ostrzeżenie.
const useBrowserLayoutEffect =
	typeof window === "undefined" ? useEffect : useLayoutEffect;

export const bannerVariants = cva(
	"@container text-sm [&_svg]:size-4 [&_svg]:shrink-0",
	{
		variants: {
			variant: {
				primary:
					"border-transparent bg-primary text-primary-foreground",
				secondary:
					"border-border bg-secondary text-secondary-foreground",
				outline: "border-border bg-background text-foreground",
				destructive:
					"border-transparent bg-destructive text-destructive-foreground",
			},
			/** `true`: zaokrąglony pasek z odstępem od krawędzi. */
			floating: {
				true: "rounded-panel border",
				false: "border-b",
			},
		},
		defaultVariants: { variant: "primary", floating: false },
	},
);

export interface BannerProps
	extends HTMLAttributes<HTMLElement>, VariantProps<typeof bannerVariants> {
	icon?: ReactNode;
	/** Zamienia treść w link. */
	href?: string;
	/** Element obok treści, np. przycisk. */
	action?: ReactNode;
	align?: "left" | "center";
	/** Przypięty na stałe do góry ekranu. Domyślnie `true`. Wyłączony odjeżdża razem ze stroną. */
	fixed?: boolean;
	/** Pokazuje przycisk zamykania. */
	dismissible?: boolean;
	/** Zapamiętuje zamknięcie w przeglądarce. Nowy komunikat to nowy klucz. */
	storageKey?: string;
	onDismiss?: () => void;
}

function wasDismissed(key: string): boolean {
	try {
		return localStorage.getItem(key) === "dismissed";
	} catch {
		return false; // np. zablokowane ciasteczka
	}
}

function saveDismissed(key: string) {
	try {
		localStorage.setItem(key, "dismissed");
	} catch {
		// Pasek wróci po odświeżeniu.
	}
}

/**
 * Pasek z komunikatem nad headerem. Swoją wysokość zapisuje w elemencie nadrzędnym
 * jako `--banner-height`, więc przypięty header stoi pod nim: `fixed top-(--banner-height,0px)`.
 */
export function Banner({
	variant,
	floating,
	icon,
	href,
	action,
	align = "left",
	fixed = true,
	dismissible = false,
	storageKey,
	onDismiss,
	className,
	children,
	...props
}: BannerProps) {
	const spaceRef = useRef<HTMLDivElement>(null);
	const rootRef = useRef<HTMLElement>(null);
	const [state, setState] = useState<"open" | "closing" | "closed">("open");
	const closed = state === "closed";

	useBrowserLayoutEffect(() => {
		if (storageKey && wasDismissed(storageKey)) setState("closed");
	}, [storageKey]);

	useBrowserLayoutEffect(() => {
		const root = rootRef.current;
		const parent = spaceRef.current?.parentElement;
		if (!root || !parent || !fixed) return;
		const update = () =>
			parent.style.setProperty(
				"--banner-height",
				getComputedStyle(root).height,
			);
		update();
		const observer = new ResizeObserver(update);
		observer.observe(root);
		return () => {
			observer.disconnect();
			parent.style.removeProperty("--banner-height");
		};
	}, [fixed, closed]);

	useEffect(() => {
		if (state !== "closing") return;
		const timer = setTimeout(() => setState("closed"), CLOSE_TIME);
		return () => clearTimeout(timer);
	}, [state]);

	if (closed) return null;

	const dismiss = () => {
		if (storageKey) saveDismissed(storageKey);
		setState("closing");
		onDismiss?.();
	};

	return (
		// Puste miejsce pod paskiem, żeby nie zasłaniał początku strony.
		<div
			ref={spaceRef}
			className={cn("shrink-0", fixed && "h-(--banner-height,2.8125rem)")}
		>
			<section
				ref={rootRef}
				aria-label="Announcement"
				inert={state === "closing"}
				className={cn(
					"z-40 grid w-full shrink-0 transition-[grid-template-rows,opacity] duration-250 ease-out motion-reduce:transition-none",
					state === "closing"
						? "grid-rows-[0fr] opacity-0"
						: "grid-rows-[1fr]",
					fixed && "fixed inset-x-0 top-0",
					floating && "bg-background",
				)}
				{...props}
			>
				<div className="min-h-0 overflow-hidden">
					<div className={cn(floating && "p-2")}>
						<div
							className={cn(
								bannerVariants({ variant, floating }),
								className,
							)}
						>
							<div className="relative mx-auto max-w-page">
								<div
									className={cn(
										"flex min-h-11 flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2 @3xl:px-6",
										align === "center" &&
											"@xl:justify-center",
										dismissible && "pr-12 @3xl:pr-14",
										dismissible &&
											align === "center" &&
											"@xl:px-14",
									)}
								>
									<div className="flex min-w-0 items-center gap-2.5">
										{icon}
										{href ? (
											<a
												href={href}
												className="rounded-sm text-pretty underline decoration-dotted underline-offset-4 hover:decoration-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
											>
												{children}
											</a>
										) : (
											<div className="min-w-0 text-pretty">
												{children}
											</div>
										)}
									</div>
									{action}
								</div>
								{dismissible && (
									<button
										type="button"
										aria-label="Dismiss announcement"
										onClick={dismiss}
										className="absolute right-2 top-1.5 flex size-8 cursor-pointer items-center justify-center rounded-control opacity-70 transition-opacity hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current @3xl:right-4"
									>
										<Icon name="x" />
									</button>
								)}
							</div>
						</div>
					</div>
				</div>
			</section>
		</div>
	);
}
