import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { useAnchoredPopover } from "../../lib/useAnchoredPopover";
import { Button } from "../Button";
import { Field, fieldMessageId, type FieldOwnProps } from "../Field";
import { selectTriggerVariants } from "../Select";
import { Calendar, type CalendarOptions } from "./Calendar";
import { format, formatRange, today } from "./dates";

interface PickerBaseProps extends FieldOwnProps, CalendarOptions {
	placeholder?: string;
	disabled?: boolean;
	fullWidth?: boolean;
	size?: "sm" | "md" | "lg";
	/** Pokazuje przycisk „Clear” pod kalendarzem. */
	clearable?: boolean;
	"aria-label"?: string;
}

export interface DatePickerProps extends PickerBaseProps {
	/** Dzień „RRRR-MM-DD” (tryb kontrolowany). Pusty tekst to brak wyboru. */
	value?: string;
	defaultValue?: string;
	onValueChange?: (value: string) => void;
	/** Nazwa pola w formularzu. */
	name?: string;
}

export interface DateRange {
	start: string;
	end: string;
}

export interface DateRangePickerProps extends PickerBaseProps {
	/** Zakres (tryb kontrolowany). `null` to brak wyboru. */
	value?: DateRange | null;
	defaultValue?: DateRange | null;
	/** Wywoływane dopiero po wybraniu obu dni. */
	onValueChange?: (value: DateRange | null) => void;
	/** Nazwy pól w formularzu. */
	startName?: string;
	endName?: string;
}

/** Przycisk z okienkiem kalendarza. Wspólny dla obu wersji. */
function PickerShell({
	open,
	setOpen,
	text,
	children,
	footer,
	hidden,
	label,
	hint,
	error,
	placeholder,
	disabled,
	fullWidth = false,
	size,
	"aria-label": ariaLabel,
}: Omit<PickerBaseProps, keyof CalendarOptions | "clearable"> & {
	open: boolean;
	setOpen: (open: boolean) => void;
	text?: string;
	children: ReactNode;
	footer: ReactNode;
	hidden: ReactNode;
}) {
	const id = useId();
	const rootRef = useRef<HTMLDivElement>(null);
	const triggerRef = useRef<HTMLButtonElement>(null);
	const panelRef = useRef<HTMLDivElement>(null);
	useAnchoredPopover(open, triggerRef, panelRef);

	useEffect(() => {
		if (!open) return;
		const onPointerDown = (event: PointerEvent) => {
			if (!rootRef.current?.contains(event.target as Node))
				setOpen(false);
		};
		// Na dokumencie i przed Dialogiem: działa też, gdy fokus był na przycisku, który się wyłączył.
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key !== "Escape") return;
			event.preventDefault();
			setOpen(false);
			triggerRef.current?.focus();
		};
		document.addEventListener("pointerdown", onPointerDown);
		document.addEventListener("keydown", onKeyDown, true);
		return () => {
			document.removeEventListener("pointerdown", onPointerDown);
			document.removeEventListener("keydown", onKeyDown, true);
		};
	}, [open, setOpen]);

	// Po wybraniu dnia fokus wraca na przycisk, a nie na początek strony.
	const wasOpen = useRef(false);
	useEffect(() => {
		if (
			wasOpen.current &&
			!open &&
			document.activeElement === document.body
		)
			triggerRef.current?.focus();
		wasOpen.current = open;
	}, [open]);

	const close = () => {
		setOpen(false);
		triggerRef.current?.focus();
	};

	return (
		<Field
			id={id}
			labelId={`${id}-label`}
			label={label}
			hint={hint}
			error={error}
			className={fullWidth ? undefined : "w-64 max-w-full"}
		>
			<div
				ref={rootRef}
				onBlur={(event) => {
					const next = event.relatedTarget;
					if (next && !rootRef.current?.contains(next))
						setOpen(false);
				}}
			>
				<button
					ref={triggerRef}
					id={id}
					type="button"
					disabled={disabled}
					aria-haspopup="dialog"
					aria-expanded={open}
					aria-label={
						ariaLabel &&
						`${ariaLabel}: ${text ?? placeholder ?? ""}`
					}
					aria-labelledby={
						label ? `${id}-label ${id}-value` : undefined
					}
					aria-describedby={fieldMessageId(id, { hint, error })}
					onClick={() => (open ? close() : setOpen(true))}
					className={cn(
						selectTriggerVariants({ size, fullWidth: true }),
						"cursor-pointer",
						error &&
							"border-destructive-text hover:border-destructive-text",
					)}
				>
					<span
						id={`${id}-value`}
						className={cn(
							"truncate",
							!text && "text-muted-foreground",
						)}
					>
						{text ?? placeholder}
					</span>
					<svg
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth={2}
						strokeLinecap="round"
						strokeLinejoin="round"
						aria-hidden="true"
						className="size-4 shrink-0 text-muted-foreground"
					>
						<rect x="3" y="5" width="18" height="16" rx="3" />
						<path d="M3 10h18M8 3v4M16 3v4" />
					</svg>
				</button>
				{open && (
					<div
						ref={panelRef}
						role="dialog"
						aria-label={
							ariaLabel ??
							(typeof label === "string"
								? label
								: "Choose a date")
						}
						popover="manual"
						className="fixed z-50 overflow-y-auto rounded-panel border border-border bg-popover p-4 text-foreground"
					>
						{children}
						<div className="mt-3 flex min-h-8 items-center justify-between gap-2 border-t border-border pt-3">
							{footer}
						</div>
					</div>
				)}
				{hidden}
			</div>
		</Field>
	);
}

const smallButton = "h-8 px-3";

/** Wybór jednego dnia. Strzałki chodzą po dniach, Page Up i Page Down po miesiącach. */
export function DatePicker({
	value,
	defaultValue = "",
	onValueChange,
	name,
	clearable = false,
	placeholder = "Choose a date",
	min,
	max,
	isDateDisabled,
	weekStartsOn,
	locale = "en",
	...shell
}: DatePickerProps) {
	const [open, setOpen] = useState(false);
	const [internal, setInternal] = useState(defaultValue);
	const current = value !== undefined ? value : internal;

	const commit = (next: string) => {
		if (value === undefined) setInternal(next);
		if (next !== current) onValueChange?.(next);
		setOpen(false);
	};

	// Tylko po otwarciu: data czytana na serwerze zatrzymuje budowanie strony w Next.js.
	const now = open ? today() : "";
	const todayOff =
		!now ||
		(min && now < min) ||
		(max && now > max) ||
		isDateDisabled?.(now);

	return (
		<PickerShell
			{...shell}
			open={open}
			setOpen={setOpen}
			placeholder={placeholder}
			text={
				current
					? format(current, locale, { dateStyle: "medium" })
					: undefined
			}
			hidden={
				name && (
					<input
						type="hidden"
						name={name}
						value={current}
						disabled={shell.disabled}
					/>
				)
			}
			footer={
				<>
					<Button
						variant="ghost"
						size="sm"
						className={smallButton}
						disabled={Boolean(todayOff)}
						onClick={() => commit(now)}
					>
						Today
					</Button>
					{clearable && current && (
						<Button
							variant="ghost"
							size="sm"
							className={smallButton}
							onClick={() => commit("")}
						>
							Clear
						</Button>
					)}
				</>
			}
		>
			<Calendar
				start={current || undefined}
				onSelect={commit}
				min={min}
				max={max}
				isDateDisabled={isDateDisabled}
				weekStartsOn={weekStartsOn}
				locale={locale}
			/>
		</PickerShell>
	);
}

/** Wybór zakresu dni: pierwszy klik to początek, drugi to koniec. Kolejność nie ma znaczenia. */
export function DateRangePicker({
	value,
	defaultValue = null,
	onValueChange,
	startName,
	endName,
	clearable = false,
	placeholder = "Choose dates",
	min,
	max,
	isDateDisabled,
	weekStartsOn,
	locale = "en",
	...shell
}: DateRangePickerProps) {
	const [open, setOpen] = useState(false);
	const [internal, setInternal] = useState<DateRange | null>(defaultValue);
	/** Wybrany początek, gdy końca jeszcze nie ma. */
	const [draft, setDraft] = useState<string>();
	const current = value !== undefined ? value : internal;

	const changeOpen = (next: boolean) => {
		setDraft(undefined);
		setOpen(next);
	};

	const commit = (next: DateRange | null) => {
		if (value === undefined) setInternal(next);
		onValueChange?.(next);
		changeOpen(false);
	};

	const days = (start: string, end: string) =>
		Math.round((Date.parse(end) - Date.parse(start)) / 86_400_000) + 1;
	const count = current && days(current.start, current.end);

	return (
		<PickerShell
			{...shell}
			open={open}
			setOpen={changeOpen}
			placeholder={placeholder}
			text={
				current
					? formatRange(current.start, current.end, locale)
					: undefined
			}
			hidden={
				<>
					{startName && (
						<input
							type="hidden"
							name={startName}
							value={current?.start ?? ""}
							disabled={shell.disabled}
						/>
					)}
					{endName && (
						<input
							type="hidden"
							name={endName}
							value={current?.end ?? ""}
							disabled={shell.disabled}
						/>
					)}
				</>
			}
			footer={
				<>
					<span
						aria-live="polite"
						className="px-3 text-xs text-muted-foreground"
					>
						{draft
							? "Choose the last day"
							: count
								? `${count} ${count === 1 ? "day" : "days"}`
								: "Choose the first day"}
					</span>
					{clearable && current && !draft && (
						<Button
							variant="ghost"
							size="sm"
							className={smallButton}
							onClick={() => commit(null)}
						>
							Clear
						</Button>
					)}
				</>
			}
		>
			<Calendar
				start={draft ?? current?.start}
				end={draft ? undefined : current?.end}
				selectingEnd={draft !== undefined}
				onSelect={(date) => {
					if (draft === undefined) setDraft(date);
					else
						commit(
							date < draft
								? { start: date, end: draft }
								: { start: draft, end: date },
						);
				}}
				min={min}
				max={max}
				isDateDisabled={isDateDisabled}
				weekStartsOn={weekStartsOn}
				locale={locale}
			/>
		</PickerShell>
	);
}
