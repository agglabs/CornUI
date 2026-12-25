import {
	forwardRef,
	useEffect,
	useId,
	useRef,
	useState,
	type KeyboardEvent,
	type ReactNode,
} from "react";
import { cn } from "../../lib/cn";
import { Field, fieldMessageId, type FieldOwnProps } from "../Field";
import { Icon } from "../Icon";
import { inputVariants } from "../Input";

export interface NumberInputProps extends FieldOwnProps {
	/** Liczba albo `null`, gdy pole jest puste (tryb kontrolowany). */
	value?: number | null;
	defaultValue?: number | null;
	onValueChange?: (value: number | null) => void;
	min?: number;
	max?: number;
	/** O ile zmieniają przyciski i strzałki. Określa też liczbę miejsc po przecinku. */
	step?: number;
	/** Jednostka za liczbą, np. „km”. */
	unit?: ReactNode;
	size?: "sm" | "md" | "lg";
	placeholder?: string;
	disabled?: boolean;
	/** Nazwa pola w formularzu. */
	name?: string;
	id?: string;
	"aria-label"?: string;
	className?: string;
}

/** Przytrzymany przycisk: po tej chwili zaczyna powtarzać. */
const HOLD_DELAY = 400;
const HOLD_REPEAT = 60;

const decimalsOf = (step: number) =>
	(String(step).split(".")[1] ?? "").length || (step < 1e-6 ? 12 : 0);

/** Liczba z wpisanego tekstu. Przyjmuje też przecinek. */
function parse(text: string): number | null {
	const clean = text.trim().replace(",", ".");
	const number = Number(clean);
	return clean && Number.isFinite(number) ? number : null;
}

const buttonSizes = { sm: "size-6", md: "size-8", lg: "size-10" };

/**
 * Pole liczby z przyciskami minus i plus. Przytrzymany przycisk powtarza, strzałki w górę
 * i w dół zmieniają o `step`, a Page Up i Page Down o dziesięć razy więcej.
 */
export const NumberInput = forwardRef<HTMLInputElement, NumberInputProps>(
	(
		{
			label,
			hint,
			error,
			value,
			defaultValue = null,
			onValueChange,
			min = -Infinity,
			max = Infinity,
			step = 1,
			unit,
			size = "md",
			placeholder,
			disabled,
			name,
			id,
			"aria-label": ariaLabel,
			className,
		},
		ref,
	) => {
		const autoId = useId();
		const inputId = id ?? autoId;
		const decimals = decimalsOf(step);
		const [internal, setInternal] = useState(defaultValue);
		const current = value !== undefined ? value : internal;
		/** Tekst w trakcie pisania. Poza nim pole pokazuje samą liczbę. */
		const [draft, setDraft] = useState<string | null>(null);
		const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
		// Powtarzanie działa w timerze, więc bierze najnowszą liczbę stąd.
		const latest = useRef(current);
		useEffect(() => {
			latest.current = current;
		});

		const clamp = (number: number) =>
			Math.min(max, Math.max(min, Number(number.toFixed(decimals))));

		const commit = (next: number | null) => {
			if (next === latest.current) return;
			latest.current = next;
			if (value === undefined) setInternal(next);
			onValueChange?.(next);
		};

		const change = (by: number) => {
			const from = latest.current;
			setDraft(null);
			commit(
				clamp(
					from === null ? Math.max(min, Math.min(max, 0)) : from + by,
				),
			);
		};

		const release = () => clearTimeout(timer.current);
		useEffect(() => release, []);

		const hold = (by: number) => {
			change(by);
			const repeat = () => {
				const before = latest.current;
				change(by);
				// Na granicy przycisk jest wyłączony i nie powie już, że go puszczono.
				if (latest.current !== before)
					timer.current = setTimeout(repeat, HOLD_REPEAT);
			};
			release();
			timer.current = setTimeout(repeat, HOLD_DELAY);
		};

		const finish = () => {
			if (draft === null) return;
			const number = parse(draft);
			// Tekst, który nie jest liczbą, wraca do ostatniej dobrej wartości.
			if (number !== null) commit(clamp(number));
			else if (draft.trim() === "") commit(null);
			setDraft(null);
		};

		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Enter") return finish();
			const by = {
				ArrowUp: step,
				ArrowDown: -step,
				PageUp: step * 10,
				PageDown: -step * 10,
			}[event.key];
			if (by === undefined) return;
			event.preventDefault();
			// Najpierw to, co jest wpisane.
			const typed = draft === null ? null : parse(draft);
			if (typed !== null) latest.current = typed;
			change(by);
		};

		const renderButton = (by: number, text: string, atLimit: boolean) => (
			<button
				type="button"
				// Z klawiatury to samo robią strzałki w polu.
				tabIndex={-1}
				aria-label={text}
				disabled={disabled || atLimit}
				onPointerDown={(event) => {
					if (event.button === 0) hold(by);
				}}
				onPointerUp={release}
				onPointerLeave={release}
				onPointerCancel={release}
				onContextMenu={(event) => event.preventDefault()}
				// Czytnik ekranu klika bez wskaźnika.
				onClick={(event) => {
					if (event.detail === 0) change(by);
				}}
				className={cn(
					"flex shrink-0 cursor-pointer touch-manipulation select-none items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent",
					buttonSizes[size],
				)}
			>
				<Icon name={by < 0 ? "minus" : "plus"} strokeWidth={2} />
			</button>
		);

		const text = current === null ? "" : current.toFixed(decimals);
		return (
			<Field
				id={inputId}
				label={label}
				hint={hint}
				error={error}
				className={className}
			>
				<div
					className={cn(
						inputVariants({ size, invalid: Boolean(error) }),
						"gap-1 px-1 has-disabled:cursor-auto has-disabled:opacity-100",
						disabled && "cursor-not-allowed opacity-50",
					)}
				>
					{renderButton(
						-step,
						"Decrease",
						current !== null && current <= min,
					)}
					<div className="flex h-full min-w-0 flex-1 items-center justify-center gap-1">
						<input
							ref={ref}
							id={inputId}
							role="spinbutton"
							type="text"
							// Klawiatura z samymi cyframi na iPhonie nie ma minusa.
							inputMode={
								min < 0
									? "text"
									: decimals
										? "decimal"
										: "numeric"
							}
							autoComplete="off"
							aria-label={ariaLabel}
							aria-valuenow={current ?? undefined}
							aria-valuemin={
								Number.isFinite(min) ? min : undefined
							}
							aria-valuemax={
								Number.isFinite(max) ? max : undefined
							}
							aria-invalid={error ? true : undefined}
							aria-describedby={fieldMessageId(inputId, {
								hint,
								error,
							})}
							placeholder={placeholder}
							disabled={disabled}
							value={draft ?? text}
							onChange={(event) => {
								setDraft(event.target.value);
								const number = parse(event.target.value);
								if (number !== null && clamp(number) === number)
									commit(number);
							}}
							onKeyDown={onKeyDown}
							onBlur={finish}
							className={cn(
								"h-full min-w-0 bg-transparent text-center tabular-nums outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed",
								unit
									? "max-w-full field-sizing-content"
									: "w-full",
							)}
						/>
						{unit && (
							<span className="shrink-0 text-muted-foreground">
								{unit}
							</span>
						)}
					</div>
					{renderButton(
						step,
						"Increase",
						current !== null && current >= max,
					)}
				</div>
				{name && (
					<input
						type="hidden"
						name={name}
						value={current ?? ""}
						disabled={disabled}
					/>
				)}
			</Field>
		);
	},
);

NumberInput.displayName = "NumberInput";
