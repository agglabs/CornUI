import {
	useEffect,
	useId,
	useRef,
	useState,
	type KeyboardEvent,
	type ReactNode,
} from "react";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/cn";
import { useAnchoredPopover } from "../../lib/useAnchoredPopover";
import { Field, fieldMessageId, type FieldOwnProps } from "../Field";
import { OptionBadge, OptionContent, OptionSections } from "./OptionList";
import { Icon } from "../Icon";

export interface SelectOption {
	value: string;
	label: string;
	/** Ikona albo flaga przed tekstem, np. SVG albo emoji. */
	icon?: ReactNode;
	/** Dodatkowy opis pod etykietą. */
	description?: string;
	/** Mała etykieta obok nazwy, np. „Recommended”. Widać ją też w przycisku. */
	badge?: string;
	/** Nagłówek grupy. Opcje z tą samą grupą powinny stać obok siebie. */
	group?: string;
	disabled?: boolean;
}

export const selectTriggerVariants = cva(
	[
		"inline-flex items-center justify-between gap-2 rounded-control border border-transparent bg-field text-foreground outline-none transition-colors",
		"hover:bg-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
		"disabled:cursor-not-allowed disabled:opacity-50",
	],
	{
		variants: {
			size: {
				sm: "h-8 px-3 text-sm",
				md: "h-10 px-5 text-sm",
				lg: "h-12 px-7 text-base",
			},
			fullWidth: {
				true: "w-full",
				false: "max-w-full",
			},
		},
		// Na całą szerokość stoi zwykle obok Inputa, więc tekst zaczyna się w tym samym miejscu.
		compoundVariants: [
			{ size: "md", fullWidth: true, className: "px-4" },
			{ size: "lg", fullWidth: true, className: "px-5" },
		],
		defaultVariants: {
			size: "md",
			fullWidth: false,
		},
	},
);

export const selectListVariants = cva(
	"fixed z-50 overflow-y-auto border border-border bg-popover text-foreground animate-pop-in motion-reduce:animate-none",
	{
		variants: {
			size: {
				sm: "rounded-[calc(var(--spacing)*4.5)] p-1",
				md: "rounded-panel p-1.5",
				lg: "rounded-[calc(var(--spacing)*7.5)] p-2",
			},
		},
		defaultVariants: { size: "md" },
	},
);

export const selectOptionVariants = cva(
	"flex w-full cursor-pointer items-center justify-between gap-3 whitespace-nowrap outline-none hover:bg-accent focus-visible:bg-accent",
	{
		variants: {
			size: {
				sm: "min-h-7 rounded-[calc(var(--spacing)*3.5)] px-3 py-1 text-xs",
				md: "min-h-9 rounded-[calc(var(--spacing)*4.5)] px-4 py-1.5 text-sm",
				lg: "min-h-11 rounded-[calc(var(--spacing)*5.5)] px-5 py-2 text-base",
			},
		},
		defaultVariants: { size: "md" },
	},
);

export interface SelectProps extends FieldOwnProps {
	/** Nazwa pola w formularzu. Wartość trafia do ukrytego inputa. */
	name?: string;
	options: SelectOption[];
	/** Wybrana wartość (tryb kontrolowany). */
	value?: string;
	/** Wartość na start (tryb niekontrolowany). */
	defaultValue?: string;
	onValueChange?: (value: string) => void;
	placeholder?: string;
	disabled?: boolean;
	/** Domyślnie przycisk ma szerokość wybranego tekstu, jak `Button`. */
	fullWidth?: boolean;
	size?: "sm" | "md" | "lg";
	/** Pokazuje spinner w przycisku i komunikat zamiast listy, np. gdy opcje się ładują. */
	loading?: boolean;
	/** Tekst, gdy lista nie ma żadnych opcji. */
	emptyMessage?: string;
	/** Tekst podczas ładowania. */
	loadingMessage?: string;
	/** Nazwa dla czytnika ekranu, np. „Kraj”. */
	"aria-label"?: string;
}

function ChevronIcon({ open }: { open: boolean }) {
	return (
		<Icon
			strokeWidth={2}
			name="chevron-down"
			className={cn(
				"size-4 shrink-0 transition-transform",
				open && "rotate-180",
			)}
		/>
	);
}

function SpinnerIcon() {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth={2}
			strokeLinecap="round"
			aria-hidden="true"
			className="size-4 shrink-0 animate-spin motion-reduce:animate-none"
		>
			<path d="M21 12a9 9 0 1 1-6.2-8.55" />
		</svg>
	);
}

/**
 * Lista wyboru z rolą listbox. Otwiera się po kliknięciu albo strzałką, strzałki przechodzą
 * między pozycjami, Home i End idą na skraje, litera skacze do pozycji zaczynającej się od niej,
 * Enter lub Spacja wybiera, Escape zamyka i wraca fokusem na przycisk. Kliknięcie poza listą zamyka ją.
 * Opcje z tym samym `group` są pod wspólnym nagłówkiem; nagłówki nie są wybieralne.
 */
export function Select({
	options,
	value,
	defaultValue,
	onValueChange,
	placeholder = "Select…",
	disabled = false,
	fullWidth = false,
	size = "md",
	loading = false,
	emptyMessage = "No options",
	loadingMessage = "Loading…",
	label,
	hint,
	error,
	name,
	"aria-label": ariaLabel,
}: SelectProps) {
	const listboxId = useId();
	const triggerId = `${listboxId}-trigger`;
	const labelId = `${listboxId}-label`;
	const valueId = `${listboxId}-value`;
	const rootRef = useRef<HTMLSpanElement>(null);
	const triggerRef = useRef<HTMLButtonElement>(null);
	const listRef = useRef<HTMLDivElement>(null);
	const [open, setOpen] = useState(false);
	const [internalValue, setInternalValue] = useState(defaultValue);

	const current = value !== undefined ? value : internalValue;
	const selected = options.find((option) => option.value === current);
	// Bez opcji albo w trakcie ładowania lista się nie rozwija; w przycisku widać komunikat.
	const inactive = loading || options.length === 0;
	const message = loading
		? loadingMessage
		: options.length === 0
			? emptyMessage
			: undefined;

	const commit = (next: string) => {
		if (value === undefined) setInternalValue(next);
		onValueChange?.(next);
	};

	const close = () => {
		setOpen(false);
		triggerRef.current?.focus();
	};

	const enabledItems = () =>
		Array.from(
			rootRef.current?.querySelectorAll<HTMLElement>(
				'[role="option"]:not([aria-disabled="true"])',
			) ?? [],
		);

	useAnchoredPopover(open, rootRef, listRef, {
		maxHeight: 288,
		matchWidth: true,
	});

	useEffect(() => {
		if (inactive) setOpen(false);
	}, [inactive]);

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
		if (!open) return;
		const items = enabledItems();
		const target =
			items.find((item) => item.dataset.value === current) ?? items[0];
		target?.focus();
		// Fokus idzie na wybraną pozycję tylko przy otwarciu.
	}, [open]);

	const onKeyDown = (event: KeyboardEvent<HTMLSpanElement>) => {
		if (disabled || inactive) return;
		if (!open) {
			if (event.key === "ArrowDown" || event.key === "ArrowUp") {
				event.preventDefault();
				setOpen(true);
			}
			return;
		}
		if (event.key === "Escape") {
			event.preventDefault();
			close();
			return;
		}
		if (event.key === "Tab") {
			setOpen(false);
			return;
		}
		const items = enabledItems();
		if (items.length === 0) return;
		const index = items.indexOf(document.activeElement as HTMLElement);
		if (
			event.key.length === 1 &&
			event.key !== " " &&
			!event.ctrlKey &&
			!event.metaKey
		) {
			event.preventDefault();
			const char = event.key.toLowerCase();
			const ordered = [
				...items.slice(index + 1),
				...items.slice(0, index + 1),
			];
			ordered
				.find((item) =>
					(item.dataset.label ?? "").toLowerCase().startsWith(char),
				)
				?.focus();
			return;
		}
		if (event.key === "ArrowDown") {
			event.preventDefault();
			items[(index + 1) % items.length].focus();
		} else if (event.key === "ArrowUp") {
			event.preventDefault();
			items[(index - 1 + items.length) % items.length].focus();
		} else if (event.key === "Home") {
			event.preventDefault();
			items[0].focus();
		} else if (event.key === "End") {
			event.preventDefault();
			items[items.length - 1].focus();
		} else if (event.key === "Enter" || event.key === " ") {
			event.preventDefault();
			if (index >= 0) {
				commit(items[index].dataset.value ?? "");
				close();
			}
		}
	};

	const renderOption = (option: SelectOption) => {
		const isSelected = option.value === current;
		return (
			<div
				key={option.value}
				role="option"
				aria-selected={isSelected}
				aria-disabled={option.disabled || undefined}
				data-value={option.value}
				data-label={option.label}
				tabIndex={-1}
				onClick={() => {
					if (option.disabled) return;
					commit(option.value);
					close();
				}}
				className={cn(
					selectOptionVariants({ size }),
					isSelected && "font-medium",
					option.disabled && "cursor-not-allowed opacity-50",
				)}
			>
				<OptionContent option={option} selected={isSelected} />
			</div>
		);
	};

	const control = (
		<span
			ref={rootRef}
			className={cn(
				"relative inline-flex",
				fullWidth ? "w-full" : "max-w-full",
			)}
			onKeyDown={onKeyDown}
		>
			<button
				ref={triggerRef}
				id={triggerId}
				aria-labelledby={label ? `${labelId} ${valueId}` : undefined}
				aria-describedby={fieldMessageId(triggerId, { hint, error })}
				type="button"
				aria-haspopup="listbox"
				aria-expanded={open}
				aria-controls={open ? listboxId : undefined}
				aria-label={ariaLabel}
				aria-busy={loading || undefined}
				disabled={disabled || inactive}
				onClick={() => setOpen((v) => !v)}
				className={cn(
					selectTriggerVariants({ size, fullWidth }),
					error &&
						"border-destructive-text hover:border-destructive-text",
				)}
			>
				<span className="flex min-w-0 items-center gap-2">
					{selected?.icon && (
						<span className="flex shrink-0 items-center [&_svg]:size-4">
							{selected.icon}
						</span>
					)}
					<span
						id={valueId}
						className={cn(
							"truncate",
							!selected && "text-muted-foreground",
						)}
					>
						{message ?? (selected ? selected.label : placeholder)}
					</span>
					{!message && selected?.badge && (
						<OptionBadge>{selected.badge}</OptionBadge>
					)}
				</span>
				{loading ? <SpinnerIcon /> : <ChevronIcon open={open} />}
			</button>
			{open && (
				<div
					ref={listRef}
					id={listboxId}
					role="listbox"
					popover="manual"
					aria-label={ariaLabel}
					aria-labelledby={label ? labelId : undefined}
					className={selectListVariants({ size })}
				>
					<OptionSections
						options={options}
						renderOption={renderOption}
					/>
				</div>
			)}
			{name && (
				<input
					type="hidden"
					name={name}
					value={current ?? ""}
					disabled={disabled}
				/>
			)}
		</span>
	);

	if (!label && !hint && !error) return control;
	return (
		<Field
			id={triggerId}
			labelId={labelId}
			label={label}
			hint={hint}
			error={error}
			className={
				fullWidth ? undefined : "w-fit max-w-full justify-items-start"
			}
		>
			{control}
		</Field>
	);
}
