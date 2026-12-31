import { useState, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Button } from "../Button";
import { Icon } from "../Icon";
import { Rating } from "../Rating";
import { withLoading } from "../Loading";

export interface Review {
	id: string;
	author: string;
	/** Od 1 do 5. */
	rating: number;
	/** Dzień jako `YYYY-MM-DD`. */
	date: string;
	title?: string;
	text: string;
	/** Kupił ten produkt. Ustawiaj tylko, gdy sklep to sprawdził. */
	verified?: boolean;
	/** Odpowiedź sklepu. */
	reply?: string;
}

export interface ReviewsProps {
	reviews: Review[];
	/** Ile opinii widać na start. */
	limit?: number;
	/** Obok średniej, np. przycisk dodania opinii. */
	action?: ReactNode;
	/** Język zapisu daty. */
	locale?: string;
	className?: string;
}

const STARS = [5, 4, 3, 2, 1];

function ReviewsView({
	reviews,
	limit = 3,
	action,
	locale = "en",
	className,
}: ReviewsProps) {
	const [stars, setStars] = useState<number>();
	const [shown, setShown] = useState(limit);

	if (reviews.length === 0)
		return (
			<div className={cn("text-foreground", className)}>
				<p className="font-medium">No reviews yet</p>
				<p className="mt-1 text-sm text-muted-foreground">
					Be the first to write one.
				</p>
				{action && <div className="mt-5">{action}</div>}
			</div>
		);

	const average =
		reviews.reduce((sum, review) => sum + review.rating, 0) /
		reviews.length;
	const matching = stars
		? reviews.filter(({ rating }) => Math.round(rating) === stars)
		: reviews;

	return (
		<div className={cn("@container w-full text-foreground", className)}>
			<div className="grid gap-10 @3xl:grid-cols-[16rem_minmax(0,1fr)] @3xl:gap-16">
				<div>
					<div className="text-5xl font-medium tracking-tight tabular-nums">
						{average.toFixed(1)}
					</div>
					<Rating value={average} className="mt-3" />
					<p className="mt-2 text-sm text-muted-foreground">
						{reviews.length}{" "}
						{reviews.length === 1 ? "review" : "reviews"}
					</p>
					<ul className="mt-6 space-y-1">
						{STARS.map((star) => {
							const count = reviews.filter(
								({ rating }) => Math.round(rating) === star,
							).length;
							return (
								<li key={star}>
									<button
										type="button"
										aria-pressed={stars === star}
										aria-label={`${star} ${star === 1 ? "star" : "stars"}, ${count} ${count === 1 ? "review" : "reviews"}`}
										disabled={count === 0}
										onClick={() => {
											setStars(
												stars === star
													? undefined
													: star,
											);
											setShown(limit);
										}}
										className={cn(
											"flex w-full cursor-pointer items-center gap-3 rounded-control px-2 py-1 text-sm tabular-nums transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-primary disabled:pointer-events-none disabled:opacity-50",
											"-mx-2 aria-pressed:bg-secondary",
										)}
									>
										<span className="w-2">{star}</span>
										<span className="h-1.5 flex-1 overflow-hidden rounded-full bg-border">
											<span
												className="block h-full rounded-full bg-primary"
												style={{
													width: `${(count / reviews.length) * 100}%`,
												}}
											/>
										</span>
										<span className="w-6 text-right text-muted-foreground">
											{count}
										</span>
									</button>
								</li>
							);
						})}
					</ul>
					{action && <div className="mt-6">{action}</div>}
				</div>
				<div className="min-w-0">
					{stars && (
						<div className="mb-6 flex items-center gap-3 text-sm">
							<span role="status">
								Showing {matching.length} with {stars}{" "}
								{stars === 1 ? "star" : "stars"}
							</span>
							<Button
								variant="secondary"
								size="sm"
								onClick={() => setStars(undefined)}
							>
								Show all
							</Button>
						</div>
					)}
					<ul className="divide-y divide-border">
						{matching.slice(0, shown).map((review) => (
							<li
								key={review.id}
								className="py-8 first:pt-0 last:pb-0"
							>
								<article>
									<Rating value={review.rating} size="sm" />
									{review.title && (
										<h3 className="mt-3 font-medium">
											{review.title}
										</h3>
									)}
									<p className="mt-2 max-w-2xl leading-relaxed text-pretty text-muted-foreground">
										{review.text}
									</p>
									<div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
										<span>{review.author}</span>
										<time
											dateTime={review.date}
											className="text-muted-foreground"
										>
											{new Date(
												`${review.date}T00:00:00Z`,
											).toLocaleDateString(locale, {
												day: "numeric",
												month: "long",
												year: "numeric",
												timeZone: "UTC",
											})}
										</time>
										{review.verified && (
											<span className="inline-flex items-center gap-1 text-muted-foreground">
												<Icon
													name="check-circle"
													className="size-3.5"
												/>
												Verified purchase
											</span>
										)}
									</div>
									{review.reply && (
										<div className="mt-5 border-l border-border-control pl-4 text-sm">
											<div className="font-medium">
												Reply from the shop
											</div>
											<p className="mt-1 max-w-2xl leading-relaxed text-muted-foreground">
												{review.reply}
											</p>
										</div>
									)}
								</article>
							</li>
						))}
					</ul>
					{matching.length > shown && (
						<Button
							variant="secondary"
							className="mt-8"
							onClick={() => setShown(shown + limit)}
						>
							Show more
						</Button>
					)}
				</div>
			</div>
		</div>
	);
}

/** Opinie ze średnią. Kliknięcie w liczbę gwiazdek pokazuje tylko takie opinie. */
export const Reviews = withLoading<ReviewsProps>("Reviews", ReviewsView, {
	reviews: Array.from({ length: 3 }, (_, index) => ({
		id: `${index}`,
		author: "Name Surname",
		rating: 5,
		date: "2027-01-01",
		title: "Title of the review",
		text: "One or two sentences that say what this person thinks about the product.",
	})),
});
