import {
	useRef,
	useState,
	type KeyboardEvent,
	type MouseEvent,
	type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { cn } from "../../lib/cn";
import { useModal } from "../../lib/useModal";
import { Icon } from "../Icon";
import { withLoading } from "../Loading";
import { Skeleton } from "../Skeleton";

export interface GalleryImage {
	/** Adres zdjęcia. */
	src?: string;
	/** Coś innego niż zdjęcie, np. Sketch albo film. Nie da się tego powiększyć. */
	content?: ReactNode;
	/** Co widać na zdjęciu. */
	alt: string;
}

export interface ProductGalleryProps {
	images: GalleryImage[];
	/** Miniatury pod zdjęciem albo z boku, gdy jest miejsce. */
	thumbnails?: "bottom" | "side";
	/** Kliknięcie otwiera zdjęcie na cały ekran. */
	zoom?: boolean;
	/** Nazwa galerii dla czytników ekranu. */
	"aria-label"?: string;
	className?: string;
}

const arrowClass =
	"flex size-10 cursor-pointer items-center justify-center rounded-full bg-background/80 text-foreground backdrop-blur-sm transition-[opacity,background-color] hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:pointer-events-none disabled:opacity-0 [&_svg]:size-5";

/** Zdjęcie na cały ekran. Kliknięcie w zdjęcie przybliża to miejsce. */
function Lightbox({
	images,
	index,
	onIndexChange,
	onClose,
}: {
	images: GalleryImage[];
	index: number;
	onIndexChange: (index: number) => void;
	onClose: () => void;
}) {
	const panelRef = useRef<HTMLDivElement>(null);
	const [origin, setOrigin] = useState<string>();
	useModal(true, panelRef, onClose);
	const image = images[index];

	const go = (next: number) => {
		if (!images[next]) return;
		setOrigin(undefined);
		onIndexChange(next);
	};

	const place = (event: MouseEvent<HTMLElement>) => {
		const box = event.currentTarget.getBoundingClientRect();
		return `${((event.clientX - box.left) / box.width) * 100}% ${((event.clientY - box.top) / box.height) * 100}%`;
	};

	return createPortal(
		<div
			ref={panelRef}
			role="dialog"
			aria-modal="true"
			aria-label={`${image.alt}, ${index + 1} of ${images.length}`}
			tabIndex={-1}
			onKeyDown={(event) => {
				if (event.key === "ArrowLeft") go(index - 1);
				if (event.key === "ArrowRight") go(index + 1);
			}}
			className="fixed inset-0 z-50 flex animate-overlay-in flex-col bg-background text-foreground outline-none motion-reduce:animate-none"
		>
			<div className="flex shrink-0 items-center justify-between p-4">
				<span className="px-2 text-sm tabular-nums text-muted-foreground">
					{index + 1} / {images.length}
				</span>
				<button
					type="button"
					aria-label="Close"
					onClick={onClose}
					className={arrowClass}
				>
					<Icon name="x" />
				</button>
			</div>
			<div
				className={cn(
					"relative min-h-0 flex-1 overflow-hidden",
					origin ? "cursor-zoom-out" : "cursor-zoom-in",
				)}
				onClick={(event) =>
					setOrigin(origin ? undefined : place(event))
				}
				// Przybliżone zdjęcie idzie za kursorem albo palcem.
				onPointerMove={(event) => {
					if (origin) setOrigin(place(event));
				}}
			>
				{image.src ? (
					<img
						key={index}
						src={image.src}
						alt={image.alt}
						draggable={false}
						style={{ transformOrigin: origin }}
						className={cn(
							"size-full touch-none select-none object-contain transition-transform duration-300 motion-reduce:transition-none",
							origin && "scale-250",
						)}
					/>
				) : (
					<div className="flex size-full items-center justify-center [&>svg]:h-1/2 [&>svg]:max-w-none">
						{image.content}
					</div>
				)}
			</div>
			{images.length > 1 && (
				<div className="flex shrink-0 justify-center gap-3 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
					<button
						type="button"
						aria-label="Previous image"
						disabled={index === 0}
						onClick={() => go(index - 1)}
						className={cn(arrowClass, "bg-secondary")}
					>
						<Icon name="chevron-left" />
					</button>
					<button
						type="button"
						aria-label="Next image"
						disabled={index === images.length - 1}
						onClick={() => go(index + 1)}
						className={cn(arrowClass, "bg-secondary")}
					>
						<Icon name="chevron-right" />
					</button>
				</div>
			)}
		</div>,
		document.body,
	);
}

function ProductGalleryView({
	images,
	thumbnails = "bottom",
	zoom = true,
	"aria-label": ariaLabel = "Product images",
	className,
}: ProductGalleryProps) {
	const stripRef = useRef<HTMLDivElement>(null);
	const [current, setCurrent] = useState(0);
	const [open, setOpen] = useState(false);
	const index = Math.min(current, images.length - 1);
	const side = thumbnails === "side";

	const show = (next: number, smooth = true) => {
		const strip = stripRef.current;
		if (!strip || !images[next]) return;
		const still =
			!smooth ||
			window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		strip.scrollTo({
			left: next * strip.clientWidth,
			behavior: still ? "instant" : "smooth",
		});
	};

	const onKeyDown = (event: KeyboardEvent) => {
		const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
		if (!step) return;
		event.preventDefault();
		show(index + step);
	};

	if (images.length === 0) return null;

	return (
		<section
			aria-label={ariaLabel}
			aria-roledescription="carousel"
			className={cn("@container w-full text-foreground", className)}
		>
			<div
				className={cn(
					"flex flex-col gap-3",
					side && "@xl:flex-row-reverse",
				)}
			>
				<div className="group/gallery relative min-w-0 flex-1">
					<div
						ref={stripRef}
						onScroll={({ currentTarget: strip }) =>
							setCurrent(
								Math.round(
									strip.scrollLeft / strip.clientWidth,
								),
							)
						}
						onKeyDown={onKeyDown}
						className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-panel bg-surface [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
					>
						{images.map((image, position) => {
							const content = image.src ? (
								<img
									src={image.src}
									alt={image.alt}
									draggable={false}
									loading={position ? "lazy" : undefined}
									className="size-full object-cover"
								/>
							) : (
								<div
									role="img"
									aria-label={image.alt}
									className="flex size-full items-center justify-center [&>svg]:h-1/2 [&>svg]:max-w-none"
								>
									{image.content}
								</div>
							);
							return (
								<div
									key={position}
									role="group"
									aria-roledescription="slide"
									aria-label={`${position + 1} of ${images.length}`}
									className="aspect-square w-full shrink-0 snap-center overflow-hidden"
								>
									{zoom && image.src ? (
										<button
											type="button"
											aria-haspopup="dialog"
											aria-label={`Enlarge: ${image.alt}`}
											tabIndex={
												position === index ? 0 : -1
											}
											onClick={() => setOpen(true)}
											className="block size-full cursor-zoom-in focus-visible:rounded-panel focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-primary"
										>
											{content}
										</button>
									) : (
										content
									)}
								</div>
							);
						})}
					</div>
					{images.length > 1 && (
						<>
							{/* Na dotyku zdjęcia przesuwa się palcem. */}
							<div className="pointer-events-none absolute inset-0 flex items-center justify-between p-3 opacity-0 transition-opacity focus-within:opacity-100 group-hover/gallery:opacity-100 *:pointer-events-auto pointer-coarse:hidden">
								<button
									type="button"
									aria-label="Previous image"
									disabled={index === 0}
									onClick={() => show(index - 1)}
									className={arrowClass}
								>
									<Icon name="chevron-left" />
								</button>
								<button
									type="button"
									aria-label="Next image"
									disabled={index === images.length - 1}
									onClick={() => show(index + 1)}
									className={arrowClass}
								>
									<Icon name="chevron-right" />
								</button>
							</div>
							<span
								aria-hidden="true"
								className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-background/80 px-2.5 py-1 text-xs tabular-nums backdrop-blur-sm"
							>
								{index + 1} / {images.length}
							</span>
						</>
					)}
				</div>
				{images.length > 1 && (
					<ul
						className={cn(
							"grid shrink-0 grid-cols-5 gap-2",
							side &&
								"@xl:w-18 @xl:grid-cols-1 @xl:content-start",
						)}
					>
						{images.map((image, position) => (
							<li key={position}>
								<button
									type="button"
									aria-label={`Show image ${position + 1}: ${image.alt}`}
									aria-current={
										position === index ? "true" : undefined
									}
									onClick={() => show(position)}
									className={cn(
										"flex aspect-square w-full cursor-pointer items-center justify-center overflow-hidden rounded-2xl bg-surface outline-offset-2 transition-opacity focus-visible:outline-2 focus-visible:outline-primary",
										"[&>img]:size-full [&>img]:object-cover [&>svg]:h-3/5 [&>svg]:max-w-none",
										position === index
											? "ring-2 ring-inset ring-foreground [&>img]:p-0.5 [&>img]:rounded-2xl"
											: "opacity-60 hover:opacity-100",
									)}
								>
									{image.src ? (
										<img
											src={image.src}
											alt=""
											draggable={false}
										/>
									) : (
										image.content
									)}
								</button>
							</li>
						))}
					</ul>
				)}
			</div>
			{open && (
				<Lightbox
					images={images}
					index={index}
					onIndexChange={(next) => {
						setCurrent(next);
						show(next, false);
					}}
					onClose={() => setOpen(false)}
				/>
			)}
		</section>
	);
}

/** Zdjęcia produktu: przesuwanie palcem, strzałki, miniatury i widok na cały ekran. */
export const ProductGallery = withLoading<ProductGalleryProps>(
	"ProductGallery",
	ProductGalleryView,
	{
		images: Array.from({ length: 4 }, (_, index) => ({
			alt: `${index}`,
			content: <Skeleton className="size-full rounded-none" />,
		})),
	},
);
