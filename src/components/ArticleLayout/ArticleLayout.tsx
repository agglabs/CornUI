import {
	useEffect,
	useRef,
	useState,
	type ElementType,
	type ReactNode,
} from "react";
import { cn } from "../../lib/cn";
import { formatDate } from "../../lib/formatDate";
import { textClass } from "../../lib/textClass";
import { Avatar } from "../Avatar";
import { Button } from "../Button";
import { Icon } from "../Icon";
import { PostCover } from "../PostList";
import { type SketchName } from "../Sketch";

export interface ArticleAuthor {
	name: string;
	/** Np. stanowisko. */
	role?: string;
	/** Adres zdjęcia. Bez niego widać inicjały. */
	photo?: string;
}

export interface ArticleLayoutProps {
	title: string;
	/** Dzień publikacji, np. „2026-12-26”. */
	date: string;
	category?: string;
	/** Jedno albo dwa zdania pod tytułem. */
	description?: ReactNode;
	/** Czas czytania w minutach. */
	minutes?: number;
	author?: ArticleAuthor;
	image?: string;
	/** Opis obrazka dla osób, które go nie widzą. */
	imageAlt?: string;
	/** Rysunek, gdy nie ma zdjęcia. */
	sketch?: SketchName;
	/** Link do listy. */
	back?: { label: string; href: string };
	/** Przycisk, który kopiuje adres strony. */
	share?: boolean;
	/** Zwykłe znaczniki: `p`, `h2`, `ul`, `blockquote`, `figure`. */
	children: ReactNode;
	/** Język daty. */
	locale?: string;
	/** Komponent linku z routera, który przyjmuje `href`. */
	linkComponent?: ElementType;
	className?: string;
}

/** Znaczniki, których nie ma w dokumentacji. */
const articleClass = cn(
	textClass,
	"text-lg leading-8",
	"[&>h2]:text-2xl [&>h2]:font-medium [&>h2]:tracking-tight [&>h2]:text-foreground [&>h3]:text-lg [&>h3]:font-medium [&>h3]:text-foreground",
	"[&>blockquote]:my-10 [&>blockquote]:border-l-2 [&>blockquote]:border-foreground [&>blockquote]:pl-6 [&>blockquote]:text-2xl [&>blockquote]:leading-snug [&>blockquote]:tracking-tight [&>blockquote]:text-foreground",
	"[&>figure]:my-10 [&>figure>img]:w-full [&>figure>img]:rounded-panel [&_figcaption]:mt-3 [&_figcaption]:text-sm [&_figcaption]:text-muted-foreground",
);

function CopyLink() {
	const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
	const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
	useEffect(() => () => clearTimeout(timer.current), []);
	const text = {
		idle: "Copy link",
		copied: "Copied",
		failed: "Could not copy",
	}[state];

	const copy = async () => {
		try {
			// Bez https `navigator.clipboard` nie istnieje i też rzuca błąd.
			await navigator.clipboard.writeText(window.location.href);
			setState("copied");
		} catch {
			setState("failed");
		}
		clearTimeout(timer.current);
		timer.current = setTimeout(() => setState("idle"), 2000);
	};

	return (
		<>
			<Button
				variant="secondary"
				size="sm"
				leftIcon={<Icon name={state === "copied" ? "check" : "copy"} />}
				onClick={copy}
			>
				{text}
			</Button>
			<span role="status" className="sr-only">
				{state !== "idle" && text}
			</span>
		</>
	);
}

/** Strona jednego wpisu: tytuł, autor, okładka i tekst. */
export function ArticleLayout({
	title,
	date,
	category,
	description,
	minutes,
	author,
	image,
	imageAlt,
	sketch,
	back,
	share = true,
	children,
	locale,
	linkComponent: Link = "a",
	className,
}: ArticleLayoutProps) {
	return (
		<div className={cn("@container w-full text-foreground", className)}>
			<div className="mx-auto max-w-page px-4 pb-24 pt-10 @4xl:px-6">
				{/* Tytuł, okładka i tekst mają jedną szerokość. */}
				<article className="mx-auto max-w-[45rem]">
					<header>
						{back && (
							<Link
								href={back.href}
								className="-ml-1 mb-10 inline-flex items-center gap-1 rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
							>
								<Icon name="chevron-left" className="size-4" />
								{back.label}
							</Link>
						)}
						<div className="flex flex-wrap gap-x-3 text-sm text-muted-foreground">
							{category && (
								<span className="text-foreground">
									{category}
								</span>
							)}
							<time dateTime={date}>
								{formatDate(date, locale)}
							</time>
							{minutes !== undefined && (
								<span>{minutes} min read</span>
							)}
						</div>
						<h1 className="mt-4 text-4xl leading-[1.05] font-medium tracking-tighter text-balance @3xl:text-6xl">
							{title}
						</h1>
						{description && (
							<p className="mt-6 text-lg leading-relaxed text-pretty text-muted-foreground @3xl:text-xl">
								{description}
							</p>
						)}
						{(author || share) && (
							<div className="mt-8 flex flex-wrap items-center justify-between gap-4">
								{author ? (
									<div className="flex items-center gap-3 text-sm">
										<Avatar
											name={author.name}
											src={author.photo}
											aria-hidden="true"
										/>
										<div>
											<div className="font-medium">
												{author.name}
											</div>
											{author.role && (
												<div className="text-muted-foreground">
													{author.role}
												</div>
											)}
										</div>
									</div>
								) : (
									<span />
								)}
								{share && <CopyLink />}
							</div>
						)}
					</header>
					{(image || sketch) && (
						<PostCover
							image={image}
							alt={imageAlt}
							sketch={sketch}
							className="mt-10 aspect-[4/3] @3xl:aspect-video"
						/>
					)}
					<div className={cn("mt-10", articleClass)}>{children}</div>
				</article>
			</div>
		</div>
	);
}
