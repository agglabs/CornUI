import { type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Avatar } from "../Avatar";
import { withLoading } from "../Loading";

export interface Testimonial {
	/** Bez cudzysłowów, dodają się same. */
	quote: ReactNode;
	name: string;
	/** Np. stanowisko i firma. */
	role?: string;
	/** Adres zdjęcia. Bez niego widać inicjały. */
	photo?: string;
}

export interface TestimonialsProps {
	items: Testimonial[];
	/** `single` pokazuje tylko pierwszą opinię, dużym tekstem. */
	layout?: "grid" | "single";
	className?: string;
}

function TestimonialsView({
	items,
	layout = "grid",
	className,
}: TestimonialsProps) {
	const single = layout === "single";
	const renderItem = ({ quote, name, role, photo }: Testimonial) => (
		<figure
			className={cn(
				single
					? "mx-auto flex max-w-4xl flex-col items-center text-center"
					: "flex h-full flex-col justify-between gap-8 rounded-panel border border-border bg-surface p-6",
			)}
		>
			<blockquote
				className={cn(
					"text-pretty before:content-['“'] after:content-['”']",
					single
						? "text-3xl font-medium leading-tight tracking-tight text-balance @3xl:text-5xl"
						: "text-lg leading-relaxed",
				)}
			>
				{quote}
			</blockquote>
			<figcaption
				className={cn(
					"flex items-center gap-3 text-left text-sm",
					single && "mt-10",
				)}
			>
				<Avatar name={name} src={photo} aria-hidden="true" />
				<div>
					<div className="font-medium">{name}</div>
					{role && (
						<div className="text-muted-foreground">{role}</div>
					)}
				</div>
			</figcaption>
		</figure>
	);

	return (
		<div className={cn("@container w-full text-foreground", className)}>
			{single ? (
				items[0] && renderItem(items[0])
			) : (
				<ul className="grid gap-4 @2xl:grid-cols-2 @4xl:grid-cols-3">
					{items.map((item) => (
						<li key={item.name}>{renderItem(item)}</li>
					))}
				</ul>
			)}
		</div>
	);
}

/** Słowa klientów. Opinie o produkcie z gwiazdkami są w Reviews. */
export const Testimonials = withLoading<TestimonialsProps>(
	"Testimonials",
	TestimonialsView,
	{
		items: Array.from({ length: 3 }, (_, index) => ({
			quote: "One or two sentences that say what this person thinks about the product.",
			name: `Name Surname${index}`,
			role: "Role, Company",
		})),
	},
);
