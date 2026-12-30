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
import { Icon } from "../Icon";
import { Tooltip } from "../Tooltip";

export const dropdownContentVariants = cva(
	[
		"fixed z-50 min-w-48 overflow-y-auto border border-border bg-popover text-foreground animate-pop-in motion-reduce:animate-none",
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
	onSelect?: () => void;
	/** Wybór jednej pozycji z kilku. Wybrana ma znak przed tekstem. */
	selected?: boolean;
	/** Mały tekst po prawej, np. wybrana wartość. */
	hint?: ReactNode;
	/** Mała etykieta po prawej, np. „Owner”. */
	badge?: ReactNode;
	/** Podmenu, które otwiera się obok. */
	items?: DropdownMenuItem[];
	variant?: "default" | "destructive";
	disabled?: boolean;
	/** Podpowiedź po najechaniu, np. dlaczego pozycja jest wyłączona. Nie działa z `items`. */
	tooltip?: ReactNode;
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

type MenuSize = DropdownMenuProps["size"];

/** Pozycje jednego menu, bez pozycji z podmenu w środku. */
const itemsOf = (menu: Element | null | undefined) =>
	Array.from(
		menu?.querySelectorAll<HTMLElement>(
			'[role^="menuitem"]:not(:disabled)',
		) ?? [],
	).filter((item) => item.closest('[role="menu"]') === menu);

function ItemContent({ item }: { item: DropdownMenuItem }) {
	return (
		<>
			{item.selected !== undefined && (
				<Icon
					name="check"
					strokeWidth={2.5}
					className={cn(!item.selected && "opacity-0")}
				/>
			)}
			{item.icon}
			<span className="min-w-0 truncate">{item.label}</span>
			{item.hint !== undefined && (
				<span className="ml-auto max-w-32 truncate pl-4 text-xs text-muted-foreground">
					{item.hint}
				</span>
			)}
			{item.badge !== undefined && (
				<span className="ml-auto pl-4">
					<span className="block rounded-full bg-foreground/10 px-2 text-xs leading-5 text-foreground">
						{item.badge}
					</span>
				</span>
			)}
		</>
	);
}

/** Padding menu, tak żeby podmenu odsuwało się od jego krawędzi, a nie od pozycji. */
const edgeClass = { sm: "-inset-1", md: "-inset-1.5", lg: "-inset-2" };

/** Czas na przejście kursorem z menu do podmenu, w ms. */
const LEAVE_DELAY = 200;

/** Pozycja z podmenu. Otwiera się obok, też po najechaniu, a na telefonie rozwija się w środku menu. */
function SubMenu({
	item,
	size,
	elevation,
	open,
	onOpenChange,
	onSelect,
}: {
	item: DropdownMenuItem;
	size: MenuSize;
	elevation: DropdownMenuProps["elevation"];
	open: boolean;
	onOpenChange: (open: boolean) => void;
	onSelect: (item: DropdownMenuItem) => void;
}) {
	const id = useId();
	const triggerRef = useRef<HTMLButtonElement>(null);
	const edgeRef = useRef<HTMLSpanElement>(null);
	const menuRef = useRef<HTMLDivElement>(null);

	const narrow = open && window.innerWidth < 640;
	useAnchoredPopover(open && !narrow, edgeRef, menuRef, {
		side: "right",
		gap: 9,
	});

	/** Otwarte myszą. Fokus zostaje wtedy na pozycji. */
	const hovered = useRef(false);
	const timer = useRef<number>(undefined);
	const focusFirst = () => itemsOf(menuRef.current)[0]?.focus();

	useEffect(() => {
		if (open && !hovered.current) focusFirst();
	}, [open]);
	useEffect(() => () => window.clearTimeout(timer.current), []);

	return (
		<div
			className="relative"
			onPointerEnter={(event) => {
				if (event.pointerType !== "mouse" || item.disabled) return;
				window.clearTimeout(timer.current);
				if (open || window.innerWidth < 640) return;
				hovered.current = true;
				triggerRef.current?.focus();
				onOpenChange(true);
			}}
			onPointerLeave={() => {
				if (!hovered.current) return;
				timer.current = window.setTimeout(() => {
					hovered.current = false;
					if (menuRef.current?.contains(document.activeElement))
						triggerRef.current?.focus();
					onOpenChange(false);
				}, LEAVE_DELAY);
			}}
			onKeyDown={(event) => {
				if (
					event.key === "ArrowRight" &&
					event.target === triggerRef.current
				) {
					event.preventDefault();
					if (open) focusFirst();
					else onOpenChange(true);
				} else if (
					open &&
					(event.key === "ArrowLeft" || event.key === "Escape")
				) {
					// Zamyka się samo podmenu.
					event.preventDefault();
					event.stopPropagation();
					hovered.current = false;
					onOpenChange(false);
					triggerRef.current?.focus();
				}
			}}
		>
			<span
				ref={edgeRef}
				aria-hidden="true"
				className={cn(
					"pointer-events-none absolute",
					edgeClass[size ?? "md"],
				)}
			/>
			<button
				ref={triggerRef}
				type="button"
				role="menuitem"
				aria-haspopup="menu"
				aria-expanded={open}
				aria-controls={open ? id : undefined}
				disabled={item.disabled}
				className={cn(
					dropdownItemVariants({ variant: item.variant, size }),
					open && "bg-accent text-accent-foreground",
				)}
				onClick={() => {
					// Po najechaniu lista jest już otwarta, więc kliknięcie jej nie zamyka.
					if (hovered.current && open) focusFirst();
					else onOpenChange(!open);
				}}
			>
				<ItemContent item={item} />
				<Icon
					name="chevron-right"
					strokeWidth={2}
					className={cn(
						"-mr-1.5 size-3.5! text-muted-foreground",
						narrow && "rotate-90",
						item.hint === undefined && "ml-auto",
					)}
				/>
			</button>
			{open && (
				<div
					ref={menuRef}
					id={id}
					role="menu"
					aria-label={item.label}
					popover={narrow ? undefined : "manual"}
					className={
						narrow
							? undefined
							: cn(
									dropdownContentVariants({
										size,
										elevation,
									}),
									"-mt-px",
								)
					}
				>
					{item.items?.map((sub) => (
						<ItemButton
							key={sub.label}
							item={sub}
							size={size}
							onSelect={onSelect}
						/>
					))}
				</div>
			)}
		</div>
	);
}

function ItemButton({
	item,
	size,
	onSelect,
}: {
	item: DropdownMenuItem;
	size: MenuSize;
	onSelect: (item: DropdownMenuItem) => void;
}) {
	const button = (
		<button
			type="button"
			role={item.selected === undefined ? "menuitem" : "menuitemradio"}
			aria-checked={item.selected}
			disabled={item.disabled}
			className={cn(
				dropdownItemVariants({ variant: item.variant, size }),
				// Wyłączony przycisk połyka najechanie, więc łapie je podpowiedź.
				item.tooltip !== undefined && "disabled:pointer-events-none",
			)}
			onClick={() => onSelect(item)}
		>
			<ItemContent item={item} />
		</button>
	);

	return (
		<>
			{item.separated && <Separator />}
			{item.tooltip === undefined ? (
				button
			) : (
				<div className="grid">
					<Tooltip content={item.tooltip}>{button}</Tooltip>
				</div>
			)}
		</>
	);
}

const Separator = () => (
	<div role="separator" className="mx-3 my-1.5 h-px bg-border" />
);

/**
 * Menu rozwijane. Otwiera się po kliknięciu wyzwalacza. Strzałki przechodzą między pozycjami,
 * Home i End idą na skraje, Escape zamyka i wraca fokusem na wyzwalacz, Tab zamyka.
 * Kliknięcie poza menu też je zamyka. Pozycja z `items` otwiera podmenu, także strzałką w prawo.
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
	/** Nazwa pozycji z otwartym podmenu. */
	const [subOpen, setSubOpen] = useState<string | null>(null);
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

	useEffect(() => {
		if (open) itemsOf(menuRef.current)[0]?.focus();
		else setSubOpen(null);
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
		const focused = document.activeElement as HTMLElement;
		const list = itemsOf(
			focused.closest('[role="menu"]') ?? menuRef.current,
		);
		if (list.length === 0) return;
		const focusItem = (index: number) => list[index]?.focus();
		const current = list.indexOf(focused);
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

	const select = (item: DropdownMenuItem) => {
		item.onSelect?.();
		setOpen(false);
		triggerRef.current?.focus();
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
					{items.map((item) =>
						item.items ? (
							<Fragment key={item.label}>
								{item.separated && <Separator />}
								<SubMenu
									item={item}
									size={size}
									elevation={elevation}
									open={subOpen === item.label}
									onOpenChange={(next) =>
										setSubOpen(next ? item.label : null)
									}
									onSelect={select}
								/>
							</Fragment>
						) : (
							<ItemButton
								key={item.label}
								item={item}
								size={size}
								onSelect={select}
							/>
						),
					)}
				</div>
			)}
		</span>
	);
}
