import {
	cloneElement,
	isValidElement,
	Fragment,
	useEffect,
	useId,
	useRef,
	useState,
	type KeyboardEvent,
	type ReactNode,
	type ReactElement,
} from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/cn";
import { useAnchoredPopover } from "../../lib/useAnchoredPopover";

export const dropdownContentVariants = cva(
	[
		"fixed z-50 min-w-48 overflow-y-auto border border-border bg-popover text-foreground",
	],
	{
		variants: {
			/* Padding i promień liczone z --spacing, tak żeby rogi pozycji były równoległe. */
			size: {
				sm: "rounded-[calc(var(--spacing)*5)] p-1",
				md: "rounded-panel p-1.5",
				lg: "rounded-[calc(var(--spacing)*7.5)] p-2",
			},
			elevation: {
				flat: "",
				elevated: "shadow-[0_24px_48px_-12px_rgb(0_0_0/0.25)]",
			},
		},
		defaultVariants: {
			size: "md",
			elevation: "flat",
		},
	},
);

export const dropdownItemVariants = cva(
	[
		"flex w-full items-center gap-2.5 rounded-control text-left outline-none",
		"transition-colors disabled:cursor-not-allowed disabled:opacity-50",
		"[&_svg]:size-4 [&_svg]:shrink-0",
	],
	{
		variants: {
			size: {
				sm: "h-8 px-3 text-xs",
				md: "h-9 px-4 text-sm",
				lg: "h-11 px-5 text-base",
			},
			variant: {
				default:
					"text-foreground hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:text-accent-foreground",
				destructive:
					"font-medium text-destructive-text hover:bg-destructive hover:text-destructive-foreground focus-visible:bg-destructive focus-visible:text-destructive-foreground",
			},
		},
		defaultVariants: {
			variant: "default",
			size: "md",
		},
	},
);

export interface DropdownMenuItem {
	label: string;
	/** Ikona przed tekstem, np. SVG 16 px. */
	icon?: ReactNode;
	onSelect: () => void;
	variant?: "default" | "destructive";
	disabled?: boolean;
	/** Linia nad pozycją, np. przed „Sign out”. */
	separated?: boolean;
}

export interface DropdownMenuProps extends VariantProps<
	typeof dropdownContentVariants
> {
	/** Element wyzwalający, np. Button. Dostaje aria-haspopup i aria-expanded. */
	trigger: ReactElement<Record<string, unknown>>;
	/** Do której krawędzi wyzwalacza menu jest wyrównane. */
	align?: "start" | "end";
	/** Pozycje menu. */
	items: DropdownMenuItem[];
}

/**
 * Menu rozwijane. Otwiera się po kliknięciu wyzwalacza. Strzałki przechodzą między pozycjami,
 * Home i End idą na skraje, Escape zamyka i wraca fokusem na wyzwalacz, Tab zamyka.
 * Kliknięcie poza menu też je zamyka.
 */
export function DropdownMenu({
	trigger,
	items,
	align = "start",
	size = "md",
	elevation = "flat",
}: DropdownMenuProps) {
	const id = useId();
	const [open, setOpen] = useState(false);
	const rootRef = useRef<HTMLSpanElement>(null);
	const triggerRef = useRef<HTMLElement | null>(null);
	const menuRef = useRef<HTMLDivElement>(null);

	useAnchoredPopover(open, rootRef, menuRef, { align });

	useEffect(() => {
		if (!open) return;
		const onPointerDown = (event: PointerEvent) => {
			if (!rootRef.current?.contains(event.target as Node))
				setOpen(false);
		};
		document.addEventListener("pointerdown", onPointerDown);
		return () => document.removeEventListener("pointerdown", onPointerDown);
	}, [open]);

	const focusItem = (index: number) => {
		const list = rootRef.current?.querySelectorAll<HTMLButtonElement>(
			'[role="menuitem"]:not(:disabled)',
		);
		list?.[index]?.focus();
	};

	useEffect(() => {
		if (open) focusItem(0);
	}, [open]);

	const handleKeyDown = (event: KeyboardEvent<HTMLSpanElement>) => {
		if (!open) return;
		if (event.key === "Escape") {
			// Dialog pomija obsłużony Escape, więc zamyka się samo menu.
			event.preventDefault();
			setOpen(false);
			triggerRef.current?.focus();
			return;
		}
		if (event.key === "Tab") {
			setOpen(false);
			return;
		}
		const list = rootRef.current?.querySelectorAll<HTMLButtonElement>(
			'[role="menuitem"]:not(:disabled)',
		);
		if (!list || list.length === 0) return;
		const current = Array.from(list).indexOf(
			document.activeElement as HTMLButtonElement,
		);
		if (event.key === "ArrowDown") {
			event.preventDefault();
			focusItem((current + 1) % list.length);
		} else if (event.key === "ArrowUp") {
			event.preventDefault();
			focusItem((current - 1 + list.length) % list.length);
		} else if (event.key === "Home") {
			event.preventDefault();
			focusItem(0);
		} else if (event.key === "End") {
			event.preventDefault();
			focusItem(list.length - 1);
		}
	};

	const triggerEl = isValidElement(trigger)
		? cloneElement(trigger, {
				ref: triggerRef,
				"aria-haspopup": "menu",
				"aria-expanded": open,
				"aria-controls": open ? id : undefined,
				onClick: () => {
					setOpen((value) => !value);
				},
			})
		: trigger;

	return (
		<span
			ref={rootRef}
			className="relative inline-flex"
			onKeyDown={handleKeyDown}
		>
			{triggerEl}
			{open && (
				<div
					ref={menuRef}
					id={id}
					role="menu"
					popover="manual"
					className={cn(dropdownContentVariants({ size, elevation }))}
				>
					{items.map((item) => (
						<Fragment key={item.label}>
							{item.separated && (
								<div
									role="separator"
									className="mx-3 my-1.5 h-px bg-border"
								/>
							)}
							<button
								type="button"
								role="menuitem"
								disabled={item.disabled}
								className={dropdownItemVariants({
									variant: item.variant,
									size,
								})}
								onClick={() => {
									item.onSelect();
									setOpen(false);
									triggerRef.current?.focus();
								}}
							>
								{item.icon}
								{item.label}
							</button>
						</Fragment>
					))}
				</div>
			)}
		</span>
	);
}
