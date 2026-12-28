import { useId, useState, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Icon } from "../Icon";
import { withLoading } from "../Loading";

export interface AccordionItem {
	/** Stałe id sekcji. */
	value: string;
	title: ReactNode;
	/** Krótki opis pod tytułem, widoczny też po zwinięciu. */
	description?: ReactNode;
	icon?: ReactNode;
	content: ReactNode;
	disabled?: boolean;
}

export interface AccordionProps {
	items: AccordionItem[];
	/** Pozwala otworzyć kilka sekcji naraz. Bez tego otwarcie jednej zamyka inną. */
	multiple?: boolean;
	/** Otwarte sekcje (tryb kontrolowany). */
	value?: string[];
	/** Sekcje otwarte na start (tryb niekontrolowany). */
	defaultValue?: string[];
	onValueChange?: (value: string[]) => void;
	/** `plain` to linie między sekcjami, `card` to osobne karty. */
	variant?: "plain" | "card";
	size?: "sm" | "md" | "lg";
	/** Poziom nagłówków, zależnie od miejsca na stronie. Domyślnie 3. */
	headingLevel?: 2 | 3 | 4 | 5 | 6;
	className?: string;
}

const sizes = {
	sm: { trigger: "py-3 text-sm", content: "pb-4 text-xs" },
	md: { trigger: "py-4 text-base", content: "pb-5 text-sm" },
	lg: { trigger: "py-5 text-lg", content: "pb-6 text-base" },
} as const;

function AccordionView({
	items,
	multiple = false,
	value,
	defaultValue = [],
	onValueChange,
	variant = "plain",
	size = "md",
	headingLevel = 3,
	className,
}: AccordionProps) {
	const id = useId();
	const [internal, setInternal] = useState(defaultValue);
	const current = value ?? internal;
	const Heading = `h${headingLevel}` as const;
	const card = variant === "card";

	const toggle = (item: string) => {
		const isOpen = current.includes(item);
		const next = isOpen
			? current.filter((entry) => entry !== item)
			: multiple
				? [...current, item]
				: [item];
		if (value === undefined) setInternal(next);
		onValueChange?.(next);
	};

	return (
		<div
			className={cn(
				"w-full text-foreground",
				card
					? "grid grid-cols-1 gap-2"
					: "divide-y divide-border border-y border-border",
				className,
			)}
		>
			{items.map((item, index) => {
				const open = current.includes(item.value);
				const triggerId = `${id}-trigger-${index}`;
				const panelId = `${id}-panel-${index}`;
				return (
					<div
						key={item.value}
						className={cn(
							card &&
								"overflow-hidden rounded-panel border border-border bg-surface transition-colors",
							card && open && "border-border-control",
						)}
					>
						<Heading>
							<button
								type="button"
								id={triggerId}
								aria-expanded={open}
								aria-controls={panelId}
								disabled={item.disabled}
								onClick={() => toggle(item.value)}
								className={cn(
									"group flex w-full cursor-pointer items-center gap-3 text-left font-medium tracking-tight",
									"focus-visible:outline-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50",
									sizes[size].trigger,
									card
										? "rounded-panel px-5 focus-visible:-outline-offset-2"
										: "rounded-lg focus-visible:outline-offset-2",
								)}
							>
								{item.icon && (
									<span className="flex shrink-0 text-muted-foreground [&_svg]:size-5">
										{item.icon}
									</span>
								)}
								<span className="min-w-0 flex-1">
									{item.title}
									{item.description && (
										<span className="mt-0.5 block text-xs font-normal tracking-normal text-muted-foreground">
											{item.description}
										</span>
									)}
								</span>
								<Icon
									strokeWidth={2}
									name="chevron-down"
									className={cn(
										"size-4 shrink-0 text-muted-foreground transition-[rotate,color] duration-200 group-enabled:group-hover:text-foreground motion-reduce:transition-none",
										open && "rotate-180",
									)}
								/>
							</button>
						</Heading>
						<div
							id={panelId}
							role="region"
							aria-labelledby={triggerId}
							className={cn(
								"grid transition-[grid-template-rows,visibility] duration-250 ease-out motion-reduce:transition-none",
								// `invisible` wyłącza zwiniętą treść z klawiatury i czytnika ekranu.
								open
									? "grid-rows-[1fr]"
									: "invisible grid-rows-[0fr]",
							)}
						>
							<div className="min-h-0 overflow-hidden">
								<div
									className={cn(
										"leading-relaxed text-muted-foreground",
										sizes[size].content,
										card && "px-5",
										item.icon && (card ? "pl-13" : "pl-8"),
									)}
								>
									{item.content}
								</div>
							</div>
						</div>
					</div>
				);
			})}
		</div>
	);
}

/** Rozwijane sekcje, np. ustawienia albo pytania i odpowiedzi. */
export const Accordion = withLoading<AccordionProps>(
	"Accordion",
	AccordionView,
	{
		items: Array.from({ length: 4 }, (_, index) => ({
			value: `${index}`,
			title: "Section title goes here",
			content: "",
		})),
	},
);
