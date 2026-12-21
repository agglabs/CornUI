import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { cn } from "../../lib/cn";
import { Alert } from "../Alert";
import { Button } from "../Button";
import {
	getItems,
	getServerItems,
	subscribe,
	toast,
	type ToastItem,
} from "./store";

export interface ToasterProps {
	position?: "top" | "bottom";
	/** Ile toastów widać naraz. Starsze chowają się za nowszymi. */
	max?: number;
	/** Nazwa obszaru dla czytnika ekranu. */
	"aria-label"?: string;
}

/** O ile wystaje każdy starszy toast, w px. */
const PEEK = 22;

const buttonClass =
	"-my-1.5 shrink-0 text-current hover:bg-current/10 hover:text-current focus-visible:outline-current";

function Toast({
	item,
	depth,
	count,
	max,
	position,
	paused,
}: {
	item: ToastItem;
	/** 0 to najnowszy, na samym przodzie. */
	depth: number;
	count: number;
	max: number;
	position: "top" | "bottom";
	paused: boolean;
}) {
	const { id, duration, version, closing } = item;
	const remaining = useRef(duration);

	useEffect(() => {
		remaining.current = duration;
	}, [duration, version]);

	useEffect(() => {
		if (paused || closing || !Number.isFinite(duration)) return;
		const startedAt = Date.now();
		const timer = setTimeout(() => toast.dismiss(id), remaining.current);
		return () => {
			clearTimeout(timer);
			remaining.current -= Date.now() - startedAt;
		};
	}, [id, duration, version, paused, closing]);

	const isFront = depth === 0;
	const shift =
		position === "top"
			? Math.max(0, count - 1 - depth) * PEEK
			: -Math.min(depth, max - 1) * PEEK;

	return (
		<li
			className={cn(
				"absolute inset-x-0 mx-auto w-96 max-w-full transition-[transform,opacity,filter] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
				position === "top" ? "top-0" : "bottom-0",
				isFront && !closing && "pointer-events-auto",
			)}
			style={{
				transform: `translateY(${shift}px) scale(${closing ? 0.96 : 1 - Math.min(depth, max) * 0.08})`,
				filter: `blur(${depth * 1.5}px)`,
				opacity: closing || depth >= max ? 0 : 1,
			}}
		>
			<Alert
				variant={item.variant}
				icon={item.icon}
				loading={item.loading}
				// Zwykłe toasty czyta lista z aria-live, błędy przerywają od razu.
				role={item.icon === "error" ? "alert" : "none"}
				className="animate-toast-in motion-reduce:animate-none"
				action={
					// Zasłonięte toasty nie mają przycisków, żeby Tab na nie nie wchodził.
					isFront &&
					!closing && (
						<span className="-mr-1.5 flex shrink-0 items-center gap-1">
							{item.action && (
								<Button
									variant="ghost"
									size="sm"
									className={buttonClass}
									onClick={() => {
										toast.dismiss(id);
										item.action?.onClick();
									}}
								>
									{item.action.label}
								</Button>
							)}
							<Button
								variant="ghost"
								size="icon"
								aria-label="Close"
								className={cn(buttonClass, "size-8")}
								onClick={() => toast.dismiss(id)}
							>
								<svg
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth={2}
									strokeLinecap="round"
									aria-hidden="true"
								>
									<path d="M18 6 6 18M6 6l12 12" />
								</svg>
							</Button>
						</span>
					)
				}
			>
				{item.message}
			</Alert>
		</li>
	);
}

/**
 * Miejsce, w którym pokazują się toasty. Wstaw jeden raz, najlepiej w głównym komponencie.
 * Najechanie myszą albo fokus zatrzymuje odliczanie.
 */
export function Toaster({
	position = "top",
	max = 3,
	"aria-label": ariaLabel = "Notifications",
}: ToasterProps) {
	const items = useSyncExternalStore(subscribe, getItems, getServerItems);
	const [mounted, setMounted] = useState(false);
	const [hovered, setHovered] = useState(false);
	const [focused, setFocused] = useState(false);
	useEffect(() => setMounted(true), []);

	const open = items.filter((item) => !item.closing);
	const isEmpty = open.length === 0;
	const frontId = open[open.length - 1]?.id;

	// Zamknięty toast znika razem z fokusem, a przeglądarka nie zawsze to zgłasza.
	useEffect(() => {
		setFocused(false);
		if (isEmpty) setHovered(false);
	}, [frontId, isEmpty]);

	if (!mounted) return null;

	return createPortal(
		<section
			aria-label={ariaLabel}
			className={cn(
				"pointer-events-none fixed inset-x-4 z-60",
				position === "top" ? "top-6" : "bottom-6",
			)}
		>
			<ol
				aria-live="polite"
				aria-relevant="additions text"
				onPointerEnter={(event) =>
					event.pointerType === "mouse" && setHovered(true)
				}
				onPointerLeave={() => setHovered(false)}
				onFocus={() => setFocused(true)}
				onBlur={() => setFocused(false)}
				className="relative"
			>
				{items.map((item, index) => (
					<Toast
						key={item.id}
						item={item}
						depth={
							items
								.slice(index + 1)
								.filter((next) => !next.closing).length
						}
						count={Math.min(open.length, max)}
						max={max}
						position={position}
						paused={hovered || focused}
					/>
				))}
			</ol>
		</section>,
		document.body,
	);
}
