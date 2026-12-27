import {
	useCallback,
	useEffect,
	useId,
	useRef,
	useState,
	type ReactNode,
} from "react";
import { cn } from "../../lib/cn";
import { useModal } from "../../lib/useModal";
import { Button } from "../Button";
import { Switch } from "../Switch";

/** Zgoda na każdą kategorię, np. `{ necessary: true, analytics: false }`. */
export type Consent = Record<string, boolean>;

export interface CookieCategory {
	id: string;
	label: string;
	description?: string;
	/** Potrzebne do działania strony, więc nie da się ich wyłączyć. */
	required?: boolean;
}

export interface CookieConsentLabels {
	accept: string;
	reject: string;
	customize: string;
	save: string;
	policy: string;
}

export interface CookieConsentProps {
	categories: CookieCategory[];
	/** Wybór użytkownika: od razu po zapisaniu i przy każdym wejściu na stronę. */
	onConsent?: (consent: Consent) => void;
	/** `modal` zasłania stronę, aż do wyboru. */
	layout?: "card" | "bar" | "pill" | "modal";
	title?: ReactNode;
	description?: ReactNode;
	/** Rysunek nad tytułem. */
	image?: ReactNode;
	policyHref?: string;
	/** Otwiera okno ponownie, np. z linku „Cookie settings” w stopce. */
	open?: boolean;
	onOpenChange?: (open: boolean) => void;
	/** Klucz w localStorage. `null` niczego nie zapisuje. */
	storageKey?: string | null;
	/** Własne teksty, np. po polsku. */
	labels?: Partial<CookieConsentLabels>;
	className?: string;
}

const defaultLabels: CookieConsentLabels = {
	accept: "Accept all",
	reject: "Reject all",
	customize: "Customize",
	save: "Save choices",
	policy: "Cookie policy",
};

const DEFAULT_KEY = "cookie-consent";

/** Zapisany wybór albo `null`, gdy użytkownik jeszcze nie wybrał. */
export function readConsent(storageKey = DEFAULT_KEY): Consent | null {
	try {
		const saved: unknown = JSON.parse(
			localStorage.getItem(storageKey) ?? "null",
		);
		return saved && typeof saved === "object" ? (saved as Consent) : null;
	} catch {
		return null; // np. zablokowane ciasteczka
	}
}

const layoutClass = {
	card: "@2xl:w-96",
	bar: "",
	pill: "@3xl:w-fit",
	modal: "relative max-w-md",
};

/**
 * Zgoda na ciasteczka. Pokazuje się, dopóki użytkownik nie wybierze, a po dodaniu nowej
 * kategorii pyta jeszcze raz. „Reject all” jest tak samo widoczne jak „Accept all”, a zgody
 * są na start wyłączone, bo tego wymaga prawo w Unii.
 */
export function CookieConsent({
	categories,
	onConsent,
	layout = "card",
	title = "Cookies",
	description = "We use cookies to run this site and, if you agree, to see how it is used.",
	image,
	policyHref,
	open: openProp,
	onOpenChange,
	storageKey = DEFAULT_KEY,
	labels,
	className,
}: CookieConsentProps) {
	const id = useId();
	const panelRef = useRef<HTMLDivElement>(null);
	const [internal, setInternal] = useState(false);
	const [custom, setCustom] = useState(false);
	const [choice, setChoice] = useState<Consent>({});
	const text = { ...defaultLabels, ...labels };
	const open = openProp ?? internal;

	const optional = categories.filter((category) => !category.required);
	const ids = optional.map((category) => category.id).join();

	// Dopiero w przeglądarce, bo serwer nie zna zapisanego wyboru.
	const onConsentRef = useRef(onConsent);
	useEffect(() => {
		onConsentRef.current = onConsent;
	});
	useEffect(() => {
		const saved = storageKey === null ? null : readConsent(storageKey);
		if (saved && ids.split(",").every((key) => !key || key in saved))
			onConsentRef.current?.(saved);
		else setInternal(true);
	}, [storageKey, ids]);

	useEffect(() => {
		if (!open) return;
		setCustom(false);
		setChoice((storageKey !== null && readConsent(storageKey)) || {});
	}, [open, storageKey]);

	const modal = layout === "modal";
	// Bez wyboru okna nie da się zamknąć.
	const stay = useCallback(() => {}, []);
	useModal(open && modal, panelRef, stay);

	if (!open) return null;

	const save = (allowed: (category: CookieCategory) => boolean) => {
		const consent = Object.fromEntries(
			categories.map((category) => [
				category.id,
				Boolean(category.required) || allowed(category),
			]),
		);
		if (storageKey !== null) {
			try {
				localStorage.setItem(storageKey, JSON.stringify(consent));
			} catch {
				// Pytanie wróci po odświeżeniu.
			}
		}
		setInternal(false);
		onOpenChange?.(false);
		onConsent?.(consent);
	};

	const wide = layout === "bar" || layout === "pill";
	const inRow = wide && !custom;

	const panel = (
		<div
			ref={panelRef}
			role={modal ? "dialog" : "region"}
			aria-modal={modal || undefined}
			aria-labelledby={`${id}-title`}
			aria-describedby={`${id}-text`}
			tabIndex={modal ? -1 : undefined}
			className={cn(
				"pointer-events-auto w-full max-h-[calc(var(--viewport-height,100dvh)-2rem)] overflow-y-auto border-border-control bg-surface text-sm text-foreground outline-none",
				"animate-dialog-in motion-reduce:animate-none",
				layoutClass[layout],
				layout === "bar"
					? "border-t pb-[env(safe-area-inset-bottom)]"
					: "rounded-panel border shadow-[0_24px_60px_-12px_var(--color-shadow)]",
				layout === "pill" && custom && "@3xl:w-md",
				className,
			)}
		>
			<div
				className={cn(
					"flex flex-col gap-5 p-5",
					layout === "bar" && "mx-auto max-w-page @4xl:px-6",
					inRow &&
						"@3xl:flex-row @3xl:items-center @3xl:justify-between @3xl:gap-8",
					layout === "pill" &&
						inRow &&
						"@3xl:gap-6 @3xl:py-2.5 @3xl:pr-2.5",
				)}
			>
				{image && !custom && <div aria-hidden="true">{image}</div>}
				<div className={cn("min-w-0", inRow && "max-w-xl")}>
					<h2
						id={`${id}-title`}
						className={cn(
							"font-medium tracking-tight",
							modal ? "text-xl" : "text-base",
							// W jednym rzędzie wystarczy samo zdanie.
							layout === "pill" && inRow && "@3xl:sr-only",
						)}
					>
						{title}
					</h2>
					<p
						id={`${id}-text`}
						className={cn(
							"mt-1.5 leading-relaxed text-pretty text-muted-foreground",
							layout === "pill" && inRow && "@3xl:mt-0",
						)}
					>
						{description}
						{policyHref && (
							<>
								{" "}
								<a
									href={policyHref}
									className="rounded-sm text-foreground underline decoration-dotted underline-offset-4 hover:decoration-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
								>
									{text.policy}
								</a>
							</>
						)}
					</p>
				</div>
				{custom && (
					<ul
						className={cn(
							"grid gap-5 border-y border-border py-5",
							layout === "bar" && "@3xl:grid-cols-3 @3xl:gap-10",
						)}
					>
						{categories.map((category) => (
							<li key={category.id}>
								<Switch
									reverse
									size="sm"
									label={category.label}
									description={category.description}
									checked={
										category.required ||
										Boolean(choice[category.id])
									}
									disabled={category.required}
									onChange={(event) =>
										setChoice({
											...choice,
											[category.id]: event.target.checked,
										})
									}
								/>
							</li>
						))}
					</ul>
				)}
				<div
					className={cn(
						"grid shrink-0 grid-cols-2 gap-2",
						wide && "@3xl:flex",
						wide && custom && "@3xl:justify-end",
					)}
				>
					{optional.length > 0 && (
						<Button
							size="sm"
							variant={custom ? "primary" : "ghost"}
							className={cn(
								"order-last col-span-2",
								wide && !custom && "@3xl:order-first",
							)}
							onClick={() => {
								if (custom)
									save(({ id }) => Boolean(choice[id]));
								else setCustom(true);
							}}
						>
							{custom ? text.save : text.customize}
						</Button>
					)}
					<Button
						size="sm"
						variant={custom ? "secondary" : "primary"}
						onClick={() => save(() => false)}
					>
						{text.reject}
					</Button>
					<Button
						size="sm"
						variant={custom ? "secondary" : "primary"}
						onClick={() => save(() => true)}
					>
						{text.accept}
					</Button>
				</div>
			</div>
		</div>
	);

	return modal ? (
		<div className="fixed inset-0 z-50 flex items-center justify-center p-4">
			<div
				aria-hidden="true"
				className="absolute inset-0 animate-overlay-in bg-overlay backdrop-blur-sm motion-reduce:animate-none"
			/>
			{panel}
		</div>
	) : (
		// Kliknięcia obok okna trafiają w stronę pod spodem.
		<div
			className={cn(
				"@container pointer-events-none fixed inset-x-0 bottom-0 z-40",
				layout !== "bar" && "p-4",
			)}
		>
			<div
				className={cn(
					"flex",
					layout === "card" ? "justify-end" : "justify-center",
				)}
			>
				{panel}
			</div>
		</div>
	);
}
