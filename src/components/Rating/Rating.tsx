import { useId, useState, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Icon } from "../Icon";
import { withLoading } from "../Loading";

export interface RatingProps {
	/** Od 0 do 5. Ułamek wypełnia część gwiazdki. */
	value: number;
	/** Liczba opinii obok gwiazdek. */
	count?: number;
	/** Link do opinii. */
	href?: string;
	size?: "sm" | "md" | "lg";
	className?: string;
}

export interface RatingInputProps {
	label?: ReactNode;
	/** Wybrana ocena (tryb kontrolowany), 0 to brak. */
	value?: number;
	defaultValue?: number;
	onValueChange?: (value: number) => void;
	/** Nazwa pola w formularzu. */
	name?: string;
	size?: "sm" | "md" | "lg";
	required?: boolean;
	"aria-label"?: string;
	className?: string;
}

const STARS = [1, 2, 3, 4, 5];
const sizes = { sm: "size-3.5", md: "size-4.5", lg: "size-7" };

function RatingView({
	value,
	count,
	href,
	size = "md",
	className,
}: RatingProps) {
	const text = `${value.toFixed(1)} out of 5`;
	const content = (
		<>
			<span role="img" aria-label={text} className="flex gap-0.5">
				{STARS.map((star) => {
					const part = Math.min(1, Math.max(0, value - star + 1));
					return (
						<span key={star} className="relative">
							<Icon
								name="star"
								className={cn(
									sizes[size],
									"text-muted-foreground/60",
								)}
							/>
							<span
								className="absolute inset-y-0 left-0 overflow-hidden"
								style={{ width: `${part * 100}%` }}
							>
								<Icon
									name="star"
									className={cn(
										sizes[size],
										"max-w-none fill-current",
									)}
								/>
							</span>
						</span>
					);
				})}
			</span>
			{count !== undefined && (
				<span
					className={cn(
						"tabular-nums text-muted-foreground",
						size === "sm" ? "text-xs" : "text-sm",
					)}
				>
					{value.toFixed(1)} ({count.toLocaleString("en")})
					<span className="sr-only"> reviews</span>
				</span>
			)}
		</>
	);
	const classes = cn(
		"inline-flex items-center gap-2 text-foreground",
		className,
	);
	return href ? (
		<a
			href={href}
			className={cn(
				classes,
				"rounded-sm transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
			)}
		>
			{content}
		</a>
	) : (
		<span className={classes}>{content}</span>
	);
}

/** Wystawianie oceny. To zwykłe pola radio, więc strzałki zmieniają ocenę. */
export function RatingInput({
	label,
	value,
	defaultValue = 0,
	onValueChange,
	name,
	size = "lg",
	required,
	"aria-label": ariaLabel,
	className,
}: RatingInputProps) {
	const id = useId();
	const [internal, setInternal] = useState(defaultValue);
	const [hovered, setHovered] = useState(0);
	const current = value ?? internal;
	const shown = hovered || current;
	return (
		<fieldset
			role="radiogroup"
			aria-label={ariaLabel}
			aria-required={required || undefined}
			className={cn("w-fit min-w-0 text-foreground", className)}
		>
			{label && (
				<legend className="mb-2 text-sm font-medium">{label}</legend>
			)}
			<div className="flex" onPointerLeave={() => setHovered(0)}>
				{STARS.map((star) => (
					<label
						key={star}
						onPointerEnter={(event) => {
							if (event.pointerType === "mouse") setHovered(star);
						}}
						className="relative cursor-pointer rounded-lg p-1 has-focus-visible:outline-2 has-focus-visible:outline-primary"
					>
						<input
							type="radio"
							name={name ?? id}
							value={star}
							checked={star === current}
							required={required}
							aria-label={star === 1 ? "1 star" : `${star} stars`}
							onChange={() => {
								if (value === undefined) setInternal(star);
								onValueChange?.(star);
							}}
							className="absolute inset-0 cursor-pointer appearance-none outline-none"
						/>
						<Icon
							name="star"
							className={cn(
								sizes[size],
								"transition-colors",
								star <= shown
									? "fill-current"
									: "text-muted-foreground",
							)}
						/>
					</label>
				))}
			</div>
		</fieldset>
	);
}

/** Ocena produktu w gwiazdkach. */
export const Rating = withLoading<RatingProps>("Rating", RatingView, {
	value: 5,
});
