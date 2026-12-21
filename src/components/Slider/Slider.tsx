import {
	useId,
	useRef,
	useState,
	type PointerEvent as ReactPointerEvent,
	type ReactNode,
} from "react";
import { cn } from "../../lib/cn";

/** Średnica uchwytu w px, potrzebna do przeliczania pozycji kursora. */
const thumbPx = { sm: 16, md: 20, lg: 24 } as const;
const trackHeight = { sm: "h-1", md: "h-1.5", lg: "h-2" } as const;

interface BaseProps {
	/** Tekst nad suwakiem. Bez niego podaj `aria-label`. */
	label?: ReactNode;
	hint?: ReactNode;
	min?: number;
	max?: number;
	step?: number;
	/** Pokazuje wartość nad suwakiem, po prawej. */
	showValue?: boolean;
	/** Zapis wartości, np. `(v) => `${v} km``. Czyta go też czytnik ekranu. */
	formatValue?: (value: number) => string;
	size?: "sm" | "md" | "lg";
	disabled?: boolean;
	/** Nazwa pola w formularzu. RangeSlider wysyła pod nią dwie wartości. */
	name?: string;
	"aria-label"?: string;
	className?: string;
}

export interface SliderProps extends BaseProps {
	/** Wartość (tryb kontrolowany). */
	value?: number;
	defaultValue?: number;
	onValueChange?: (value: number) => void;
}

export interface RangeSliderProps extends BaseProps {
	/** Początek i koniec zakresu (tryb kontrolowany). */
	value?: [number, number];
	defaultValue?: [number, number];
	onValueChange?: (value: [number, number]) => void;
}

/** Najbliższa dozwolona wartość. Bez błędów typu 0.1 + 0.2. */
function snap(value: number, min: number, max: number, step: number) {
	const steps = Math.round((value - min) / step);
	const last = Math.floor((max - min) / step + 1e-9);
	const decimals = Math.max(
		...[min, step].map((n) => (String(n).split(".")[1] ?? "").length),
	);
	return Number(
		(min + Math.min(last, Math.max(0, steps)) * step).toFixed(decimals),
	);
}

function SliderBase({
	values,
	onChange,
	thumbLabels,
	label,
	hint,
	min = 0,
	max = 100,
	step = 1,
	showValue = false,
	formatValue = String,
	size = "md",
	disabled,
	name,
	"aria-label": ariaLabel,
	className,
}: BaseProps & {
	values: number[];
	onChange: (values: number[]) => void;
	/** Nazwy uchwytów, gdy jest ich więcej niż jeden. */
	thumbLabels?: string[];
}) {
	const id = useId();
	const trackRef = useRef<HTMLDivElement>(null);
	const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
	const dragging = useRef<number | null>(null);
	const thumb = thumbPx[size];

	const percent = (value: number) =>
		max > min
			? Math.min(1, Math.max(0, (value - min) / (max - min))) * 100
			: 0;
	/** Środek uchwytu. Na skrajach uchwyt nie wystaje poza szynę. */
	const position = (value: number) =>
		`calc(${thumb / 2}px + (100% - ${thumb}px) * ${percent(value) / 100})`;

	const setThumb = (index: number, raw: number) => {
		const lower = index > 0 ? values[index - 1] : min;
		const upper = index < values.length - 1 ? values[index + 1] : max;
		const next = Math.min(
			upper,
			Math.max(lower, snap(raw, min, max, step)),
		);
		if (next === values[index]) return;
		onChange(values.map((value, i) => (i === index ? next : value)));
	};

	const valueAt = (clientX: number) => {
		const rect = trackRef.current!.getBoundingClientRect();
		const ratio = (clientX - rect.left - thumb / 2) / (rect.width - thumb);
		return min + Math.min(1, Math.max(0, ratio)) * (max - min);
	};

	const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
		if (disabled || event.button !== 0) return;
		const target = valueAt(event.clientX);
		// Najbliższy uchwyt. Gdy oba są w tym samym miejscu, ten, który może się ruszyć w tę stronę.
		let index = 0;
		values.forEach((value, i) => {
			const diff =
				Math.abs(value - target) - Math.abs(values[index] - target);
			if (diff < 0 || (diff === 0 && target >= value && value < max))
				index = i;
		});
		event.preventDefault();
		event.currentTarget.setPointerCapture(event.pointerId);
		dragging.current = index;
		inputRefs.current[index]?.focus({ preventScroll: true });
		setThumb(index, target);
	};

	const stop = () => {
		dragging.current = null;
	};

	const isRange = values.length > 1;
	const from = isRange ? position(values[0]) : "0px";
	const to = position(values[values.length - 1]);

	return (
		<div
			role={isRange ? "group" : undefined}
			aria-labelledby={isRange && label ? `${id}-label` : undefined}
			aria-label={isRange ? ariaLabel : undefined}
			className={cn(
				"grid w-full gap-2",
				disabled && "opacity-50",
				className,
			)}
		>
			{(label || showValue) && (
				<div className="flex items-baseline justify-between gap-4 text-sm">
					<label
						id={`${id}-label`}
						htmlFor={`${id}-0`}
						className="font-medium text-foreground"
					>
						{label}
					</label>
					{showValue && (
						<span
							aria-hidden="true"
							className="tabular-nums text-muted-foreground"
						>
							{values.map(formatValue).join(" – ")}
						</span>
					)}
				</div>
			)}
			<div
				ref={trackRef}
				onPointerDown={onPointerDown}
				onPointerMove={(event) => {
					if (dragging.current !== null)
						setThumb(dragging.current, valueAt(event.clientX));
				}}
				onPointerUp={stop}
				onPointerCancel={stop}
				className={cn(
					// pan-y: na telefonie palec w pionie nadal przewija stronę.
					"relative flex h-8 touch-pan-y select-none items-center",
					disabled ? "cursor-not-allowed" : "cursor-pointer",
				)}
			>
				<div
					className={cn(
						"relative w-full overflow-hidden rounded-full bg-accent",
						trackHeight[size],
					)}
				>
					<div
						className="absolute inset-y-0 bg-primary"
						style={{ left: from, width: `calc(${to} - ${from})` }}
					/>
				</div>
				{values.map((value, index) => (
					<span
						key={index}
						className="absolute -translate-x-1/2"
						style={{
							left: position(value),
							width: thumb,
							height: thumb,
						}}
					>
						{/* Natywny suwak daje klawiaturę, formularz i czytnik ekranu. */}
						<input
							ref={(node) => {
								inputRefs.current[index] = node;
							}}
							type="range"
							id={`${id}-${index}`}
							name={name}
							min={min}
							max={max}
							step={step}
							value={value}
							disabled={disabled}
							aria-label={
								thumbLabels?.[index] ??
								(label ? undefined : ariaLabel)
							}
							aria-valuetext={formatValue(value)}
							aria-describedby={hint ? `${id}-hint` : undefined}
							onChange={(event) =>
								setThumb(index, Number(event.target.value))
							}
							className="peer pointer-events-none absolute inset-0 m-0 size-full opacity-0"
						/>
						<span
							aria-hidden="true"
							className="block size-full rounded-full border-4 border-primary bg-background transition-[border-width] duration-150 peer-active:border-6 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary"
						/>
					</span>
				))}
			</div>
			{hint && (
				<p id={`${id}-hint`} className="text-xs text-muted-foreground">
					{hint}
				</p>
			)}
		</div>
	);
}

/** Suwak z jednym uchwytem. Strzałki zmieniają wartość o `step`, Home i End idą na skraje. */
export function Slider({
	value,
	defaultValue,
	onValueChange,
	...props
}: SliderProps) {
	const [internal, setInternal] = useState(defaultValue ?? props.min ?? 0);
	return (
		<SliderBase
			{...props}
			values={[value ?? internal]}
			onChange={([next]) => {
				if (value === undefined) setInternal(next);
				onValueChange?.(next);
			}}
		/>
	);
}

/** Suwak z dwoma uchwytami, np. cena od–do. Uchwyty nie mogą się minąć. */
export function RangeSlider({
	value,
	defaultValue,
	onValueChange,
	...props
}: RangeSliderProps) {
	const [internal, setInternal] = useState<[number, number]>(
		defaultValue ?? [props.min ?? 0, props.max ?? 100],
	);
	return (
		<SliderBase
			{...props}
			values={value ?? internal}
			thumbLabels={["From", "To"]}
			onChange={([start, end]) => {
				if (value === undefined) setInternal([start, end]);
				onValueChange?.([start, end]);
			}}
		/>
	);
}
