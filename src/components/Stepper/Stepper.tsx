import { type ReactNode } from "react";
import { cn } from "../../lib/cn";

export interface StepperStep {
	label: string;
	description?: ReactNode;
	/** Krok z błędem do poprawienia. */
	error?: boolean;
}

export interface StepperProps {
	steps: StepperStep[];
	/** Numer bieżącego kroku od 0. Równy liczbie kroków oznacza, że wszystko gotowe. */
	current: number;
	/** Podanie sprawia, że do ukończonych kroków można wrócić kliknięciem. */
	onStepClick?: (index: number) => void;
	orientation?: "horizontal" | "vertical";
	size?: "sm" | "md" | "lg";
	/** Nazwa dla czytnika ekranu. */
	"aria-label"?: string;
	className?: string;
}

const sizes = {
	sm: { circle: "size-7 text-xs", label: "text-xs" },
	md: { circle: "size-9 text-sm", label: "text-sm" },
	lg: { circle: "size-11 text-base", label: "text-base" },
} as const;

/**
 * Postęp w procesie z kilkoma krokami, np. dodawanie produktu. Sam nie przełącza treści:
 * numer kroku trzyma rodzic. W wąskim miejscu poziomy pokazuje tylko nazwę bieżącego kroku.
 */
export function Stepper({
	steps,
	current,
	onStepClick,
	orientation = "horizontal",
	size = "md",
	"aria-label": ariaLabel = "Progress",
	className,
}: StepperProps) {
	const vertical = orientation === "vertical";
	const active = steps[current];

	return (
		<nav
			aria-label={ariaLabel}
			className={cn("@container w-full text-foreground", className)}
		>
			<ol className={vertical ? "flex flex-col" : "flex"}>
				{steps.map((step, index) => {
					const done = index < current;
					const isCurrent = index === current;
					const last = index === steps.length - 1;
					const clickable = done && onStepClick;

					const circle = (
						<span
							className={cn(
								"flex shrink-0 items-center justify-center rounded-full border font-medium tabular-nums transition-colors duration-300",
								sizes[size].circle,
								step.error
									? "border-transparent bg-destructive text-destructive-foreground"
									: done || isCurrent
										? "border-transparent bg-primary text-primary-foreground"
										: "border-border bg-secondary text-secondary-foreground",
								isCurrent &&
									(step.error
										? "ring-4 ring-destructive/30"
										: "ring-4 ring-foreground/20"),
							)}
						>
							{step.error || done ? (
								<svg
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth={2.5}
									strokeLinecap="round"
									strokeLinejoin="round"
									aria-hidden="true"
									className="size-[45%]"
								>
									<path
										d={
											step.error
												? "M12 5v8M12 18.5h.01"
												: "M20 6 9 17l-5-5"
										}
									/>
								</svg>
							) : (
								<span aria-hidden="true">{index + 1}</span>
							)}
						</span>
					);
					const text = (
						<span
							className={cn(
								"flex min-w-0 flex-col gap-0.5 text-left",
								!vertical &&
									"sr-only @xl:not-sr-only @xl:flex @xl:pr-4 @xl:pt-3",
							)}
						>
							<span
								className={cn(
									"font-medium",
									sizes[size].label,
									step.error
										? "text-destructive-text"
										: !done &&
												!isCurrent &&
												"text-muted-foreground",
								)}
							>
								{step.label}
								<span className="sr-only">
									{step.error
										? ", needs attention"
										: done
											? ", completed"
											: ""}
								</span>
							</span>
							{step.description && (
								<span className="text-xs leading-relaxed text-muted-foreground">
									{step.description}
								</span>
							)}
						</span>
					);
					const line = !last && (
						<span
							aria-hidden="true"
							className={cn(
								"relative overflow-hidden rounded-full bg-border-control",
								vertical
									? "my-2 min-h-5 w-px flex-1"
									: "mx-3 h-px flex-1",
							)}
						>
							<span
								className={cn(
									"absolute inset-0 bg-primary transition-transform duration-500 motion-reduce:transition-none",
									vertical ? "origin-top" : "origin-left",
									!done &&
										(vertical ? "scale-y-0" : "scale-x-0"),
								)}
							/>
						</span>
					);
					const buttonClass =
						"cursor-pointer rounded-panel transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

					return (
						<li
							key={step.label}
							aria-current={isCurrent ? "step" : undefined}
							className={cn(
								"relative flex min-w-0",
								vertical
									? "gap-4"
									: cn(
											"flex-1 flex-col",
											last && "flex-none @xl:flex-1",
										),
							)}
						>
							<span
								className={cn(
									"flex items-center",
									vertical && "flex-col",
								)}
							>
								{circle}
								{line}
							</span>
							<span
								className={cn(
									"flex min-w-0",
									vertical &&
										(last ? "pt-1.5" : "pb-6 pt-1.5"),
								)}
							>
								{clickable ? (
									<button
										type="button"
										onClick={() => onStepClick(index)}
										className={cn(
											buttonClass,
											// Klikalne jest też kółko.
											"after:absolute after:left-0 after:top-0 after:content-['']",
											size === "sm"
												? "after:size-7"
												: size === "md"
													? "after:size-9"
													: "after:size-11",
										)}
									>
										{text}
									</button>
								) : (
									text
								)}
							</span>
						</li>
					);
				})}
			</ol>
			{!vertical && (
				<p aria-hidden="true" className="mt-4 text-sm @xl:hidden">
					<span className="text-muted-foreground">
						{active
							? `Step ${current + 1} of ${steps.length}`
							: `All ${steps.length} steps done`}
					</span>
					{active && (
						<span className="ml-2 font-medium">{active.label}</span>
					)}
				</p>
			)}
		</nav>
	);
}
