import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { cn } from "../../lib/cn";
import { useAnchoredPopover } from "../../lib/useAnchoredPopover";
import { type FieldOwnProps } from "../Field";
import { Input } from "../Input";
import {
	OptionContent,
	OptionSections,
	selectListVariants,
	selectOptionVariants,
	type SelectOption,
} from "../Select";

export interface ComboboxProps extends FieldOwnProps {
	options: SelectOption[];
	/** Wybrana wartość (tryb kontrolowany). Pusty tekst to brak wyboru. */
	value?: string;
	/** Wartość na start (tryb niekontrolowany). */
	defaultValue?: string;
	onValueChange?: (value: string) => void;
	/** Nazwa pola w formularzu. Wartość trafia do ukrytego inputa. */
	name?: string;
	placeholder?: string;
	disabled?: boolean;
	fullWidth?: boolean;
	size?: "sm" | "md" | "lg";
	/** Pokazuje „×”, który czyści wybór. */
	clearable?: boolean;
	/** Tekst, gdy nic nie pasuje do wpisanego słowa. */
	emptyMessage?: string;
	"aria-label"?: string;
}

/** Bez wielkości liter i znaków diakrytycznych: „Łódź” pasuje do „lodz”. */
const normalize = (text: string) =>
	text
		.toLowerCase()
		.normalize("NFD")
		.replace(/\p{Diacritic}/gu, "")
		.replace(/ł/g, "l")
		.trim();

/**
 * Select z wyszukiwaniem. Wpisywanie filtruje opcje po etykiecie i opisie, strzałki wybierają,
 * Enter zatwierdza, Escape zamyka. Wpisany tekst, który nie jest wyborem, znika po wyjściu z pola.
 */
export function Combobox({
	options,
	value,
	defaultValue = "",
	onValueChange,
	name,
	label,
	hint,
	error,
	placeholder = "Search…",
	disabled,
	fullWidth = false,
	size = "md",
	clearable = false,
	emptyMessage = "No results",
	"aria-label": ariaLabel,
}: ComboboxProps) {
	const id = useId();
	const inputRef = useRef<HTMLInputElement>(null);
	const anchorRef = useRef<HTMLElement | null>(null);
	const listRef = useRef<HTMLDivElement>(null);
	const [open, setOpen] = useState(false);
	const [internalValue, setInternalValue] = useState(defaultValue);
	/** Wpisany tekst; `null`, gdy pole pokazuje wybraną opcję. */
	const [query, setQuery] = useState<string | null>(null);
	const [activeValue, setActiveValue] = useState<string>();

	const current = value !== undefined ? value : internalValue;
	const selected = options.find((option) => option.value === current);

	const needle = normalize(query ?? "");
	const found = needle
		? options.filter((option) =>
				normalize(
					`${option.label} ${option.description ?? ""}`,
				).includes(needle),
			)
		: options;
	const enabled = found.filter((option) => !option.disabled);
	const active =
		enabled.find((option) => option.value === activeValue) ?? enabled[0];
	const optionId = (option: SelectOption) =>
		`${id}-option-${options.indexOf(option)}`;

	useAnchoredPopover(open, anchorRef, listRef, {
		maxHeight: 288,
		matchWidth: true,
	});

	const activeId = open && active ? optionId(active) : undefined;
	useEffect(() => {
		if (activeId)
			document
				.getElementById(activeId)
				?.scrollIntoView({ block: "nearest" });
	}, [activeId]);

	const show = () => {
		if (open || disabled) return;
		setActiveValue(current || undefined);
		setOpen(true);
	};

	const hide = () => {
		setOpen(false);
		setQuery(null);
	};

	const commit = (next: string) => {
		if (value === undefined) setInternalValue(next);
		if (next !== current) onValueChange?.(next);
		hide();
	};

	const move = (step: number) => {
		if (enabled.length === 0) return;
		const index = active ? enabled.indexOf(active) : -1;
		setActiveValue(
			enabled[(index + step + enabled.length) % enabled.length].value,
		);
	};

	const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
		// Enter w trakcie składania znaków (np. japońskich) nie wybiera opcji.
		if (event.nativeEvent.isComposing) return;
		if (event.key === "ArrowDown" || event.key === "ArrowUp") {
			event.preventDefault();
			if (!open) show();
			else move(event.key === "ArrowDown" ? 1 : -1);
		} else if (event.key === "Enter" && open) {
			event.preventDefault();
			if (active) commit(active.value);
		} else if (event.key === "Escape" && open) {
			event.preventDefault();
			hide();
		}
	};

	return (
		<div className={cn("relative", fullWidth ? "w-full" : "w-56")}>
			<Input
				ref={(node) => {
					inputRef.current = node;
					anchorRef.current = node?.parentElement ?? null;
				}}
				label={label}
				hint={hint}
				error={error}
				size={size}
				disabled={disabled}
				aria-label={ariaLabel}
				role="combobox"
				aria-expanded={open}
				aria-controls={open ? `${id}-list` : undefined}
				aria-autocomplete="list"
				aria-activedescendant={activeId}
				autoComplete="off"
				spellCheck={false}
				placeholder={selected ? selected.label : placeholder}
				value={query ?? selected?.label ?? ""}
				leftIcon={query === null ? selected?.icon : undefined}
				onClick={(event) => {
					if (!open) event.currentTarget.select();
					show();
				}}
				onChange={(event) => {
					setQuery(event.target.value);
					setActiveValue(undefined);
					setOpen(true);
				}}
				onKeyDown={onKeyDown}
				onBlur={hide}
				rightSlot={
					<span className="flex items-center gap-1.5">
						{clearable && selected && !disabled && (
							<button
								type="button"
								aria-label="Clear"
								className="cursor-pointer rounded-full p-0.5 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary"
								onClick={() => {
									commit("");
									inputRef.current?.focus();
								}}
							>
								<svg
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth={2}
									strokeLinecap="round"
									aria-hidden="true"
								>
									<path d="M18 6 6 18M6 6l12 12" />
								</svg>
							</button>
						)}
						<svg
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth={2}
							strokeLinecap="round"
							strokeLinejoin="round"
							aria-hidden="true"
							className={cn(
								"pointer-events-none text-foreground transition-transform",
								open && "rotate-180",
							)}
						>
							<path d="m6 9 6 6 6-6" />
						</svg>
					</span>
				}
			/>
			{open && (
				<div
					ref={listRef}
					id={`${id}-list`}
					role="listbox"
					popover="manual"
					aria-label={
						ariaLabel ??
						(typeof label === "string" ? label : "Options")
					}
					// Fokus zostaje w polu, więc można pisać dalej.
					onMouseDown={(event) => event.preventDefault()}
					className={selectListVariants({ size })}
				>
					<OptionSections
						options={found}
						renderOption={(option) => (
							<div
								key={option.value}
								id={optionId(option)}
								role="option"
								aria-selected={option.value === current}
								aria-disabled={option.disabled || undefined}
								data-active={option === active || undefined}
								onPointerMove={() => {
									if (!option.disabled && option !== active)
										setActiveValue(option.value);
								}}
								onClick={() =>
									!option.disabled && commit(option.value)
								}
								className={cn(
									selectOptionVariants({ size }),
									"hover:bg-transparent data-active:bg-accent",
									option.value === current && "font-medium",
									option.disabled &&
										"cursor-not-allowed opacity-50",
								)}
							>
								<OptionContent
									option={option}
									selected={option.value === current}
								/>
							</div>
						)}
					/>
					{found.length === 0 && (
						<div
							role="presentation"
							className="px-4 py-6 text-center text-sm text-muted-foreground"
						>
							{emptyMessage}
						</div>
					)}
				</div>
			)}
			<span role="status" className="sr-only">
				{open && query !== null && `${found.length} results`}
			</span>
			{name && (
				<input
					type="hidden"
					name={name}
					value={current}
					disabled={disabled}
				/>
			)}
		</div>
	);
}
