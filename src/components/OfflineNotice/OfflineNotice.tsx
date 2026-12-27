import { useCallback, useEffect, useRef, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { useModal } from "../../lib/useModal";
import { useOnline } from "../../lib/useOnline";
import { Card, CardDescription } from "../Card";
import { EmptyState } from "../EmptyState";
import { Sketch } from "../Sketch";
import { toast } from "../Toast";

export interface OfflineNoticeProps {
	/** `card`: małe okno na dole, strona działa dalej. `screen`: zasłania całą stronę. */
	layout?: "card" | "screen";
	title?: string;
	description?: ReactNode;
	/** Toast po powrocie połączenia. Wymaga `<Toaster />`, a `null` go wyłącza. */
	backTitle?: string | null;
	/** Własny stan połączenia. Domyślnie z przeglądarki. */
	online?: boolean;
	/** `false`: `screen` wypełnia najbliższy element z `relative` zamiast całego ekranu. */
	fullScreen?: boolean;
	className?: string;
}

/** Stałe id: szybkie zmiany połączenia nie układają stosu toastów. */
const TOAST_ID = "offline-notice";

/** Pokazuje się sam, gdy zniknie internet, i sam się chowa. Wystarczy raz w aplikacji. */
export function OfflineNotice({
	layout = "card",
	title = "You are offline",
	description = "Check your internet connection.",
	backTitle = "Back online",
	online: onlineProp,
	fullScreen = true,
	className,
}: OfflineNoticeProps) {
	const browserOnline = useOnline();
	const online = onlineProp ?? browserOnline;
	const wasOffline = useRef(false);
	const panelRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (!online) {
			wasOffline.current = true;
			toast.dismiss(TOAST_ID);
		} else if (wasOffline.current) {
			wasOffline.current = false;
			if (backTitle !== null) toast.success(backTitle, { id: TOAST_ID });
		}
	}, [online, backTitle]);

	const screen = layout === "screen";
	// Ekran znika dopiero z powrotem połączenia, więc Escape nic nie robi.
	const stay = useCallback(() => {}, []);
	useModal(screen && fullScreen && !online, panelRef, stay);

	if (screen) {
		if (online) return null;
		return (
			<div
				ref={panelRef}
				role={fullScreen ? "alertdialog" : "status"}
				aria-modal={fullScreen || undefined}
				aria-label={fullScreen ? title : undefined}
				tabIndex={-1}
				className={cn(
					"inset-0 z-50 flex animate-overlay-in items-center overflow-y-auto bg-background outline-none motion-reduce:animate-none",
					fullScreen ? "fixed" : "absolute",
					className,
				)}
			>
				<EmptyState
					size="lg"
					sketch="plug"
					headingLevel={2}
					title={title}
					description={description}
					className="m-auto py-10"
				/>
			</div>
		);
	}

	return (
		// Zawsze na stronie, bo czytnik ekranu ogłasza tylko zmiany w istniejącym elemencie.
		<div
			role="status"
			className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center p-4 pb-[max(1rem,env(safe-area-inset-bottom))]"
		>
			{!online && (
				<Card
					className={cn(
						"pointer-events-auto max-w-full animate-toast-in flex-row items-center overflow-hidden border-border-control text-sm shadow-[0_24px_60px_-12px_var(--color-shadow)] motion-reduce:animate-none",
						className,
					)}
				>
					<div className="flex w-28 shrink-0 justify-center self-stretch overflow-hidden border-r border-border bg-background py-3">
						<Sketch
							name="plug"
							className="h-20 max-w-none self-center"
						/>
					</div>
					<div className="min-w-0 py-4 pl-5 pr-7">
						<p className="font-medium">{title}</p>
						{description && (
							<CardDescription className="mt-1">
								{description}
							</CardDescription>
						)}
					</div>
				</Card>
			)}
		</div>
	);
}
