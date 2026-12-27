import {
	useEffect,
	useRef,
	useState,
	type CSSProperties,
	type KeyboardEvent,
	type PointerEvent,
} from "react";
import { cn } from "../../lib/cn";
import {
	BLACK,
	fromHsva,
	parseHex,
	toHex,
	toHsva,
	type Hsva,
} from "../../lib/color";
import { Button } from "../Button";
import { Icon } from "../Icon";

/** Kratka pod przezroczystym kolorem. */
export const checkerboard =
	"bg-[repeating-conic-gradient(#fff_0_25%,#b5b5b5_0_50%)] bg-size-[10px_10px]";

const thumb =
	"size-5 rounded-full border-3 border-white shadow-[0_0_0_1px_rgb(0_0_0/0.35),0_2px_6px_rgb(0_0_0/0.4)]";

interface EyeDropperWindow {
	EyeDropper?: new () => { open: () => Promise<{ sRGBHex: string }> };
}

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/** Pasek odcienia albo przezroczystości. Zwykły suwak, więc klawiatura działa sama. */
function Track({
	label,
	max,
	value,
	valueText,
	background,
	onChange,
}: {
	label: string;
	max: number;
	value: number;
	valueText: string;
	background: string;
	onChange: (value: number) => void;
}) {
	return (
		<div className={cn("h-3 rounded-full", checkerboard)}>
			<input
				type="range"
				aria-label={label}
				aria-valuetext={valueText}
				min={0}
				max={max}
				value={value}
				onChange={(event) => onChange(event.target.valueAsNumber)}
				style={{ background }}
				className={cn(
					"block h-3 w-full cursor-pointer touch-none appearance-none rounded-full outline-offset-4 focus-visible:outline-2 focus-visible:outline-primary",
					"[&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-3 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-[0_0_0_1px_rgb(0_0_0/0.35),0_2px_6px_rgb(0_0_0/0.4)]",
					"[&::-moz-range-thumb]:box-border [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-3 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-transparent [&::-moz-range-thumb]:shadow-[0_0_0_1px_rgb(0_0_0/0.35),0_2px_6px_rgb(0_0_0/0.4)]",
				)}
			/>
		</div>
	);
}

/** Pole nasycenia i jasności, pasek odcienia, pipeta i gotowe kolory. */
export function ColorPanel({
	value,
	onChange,
	alpha = false,
	swatches = [],
}: {
	value: string;
	onChange: (value: string) => void;
	alpha?: boolean;
	swatches?: string[];
}) {
	const areaRef = useRef<HTMLDivElement>(null);
	const parsed = parseHex(value) ?? BLACK;
	const [color, setColor] = useState<Hsva>(() => toHsva(parsed));
	const [canPick, setCanPick] = useState(false);
	useEffect(() => setCanPick("EyeDropper" in window), []);

	// Kolor zmieniony z zewnątrz. Szary nie ma odcienia, więc zostaje poprzedni.
	if (toHex(fromHsva(color)) !== toHex(parsed)) {
		const next = toHsva(parsed);
		setColor({ ...next, h: next.s === 0 ? color.h : next.h });
	}

	const change = (part: Partial<Hsva>) => {
		const next = { ...color, ...part };
		setColor(next);
		const hex = toHex(fromHsva(next));
		if (hex !== toHex(parsed)) onChange(hex);
	};

	const moveTo = (event: PointerEvent) => {
		const box = areaRef.current!.getBoundingClientRect();
		change({
			s: clamp((event.clientX - box.left) / box.width),
			v: 1 - clamp((event.clientY - box.top) / box.height),
		});
	};

	const onKeyDown = (event: KeyboardEvent) => {
		const step = event.shiftKey ? 0.1 : 0.01;
		const move = {
			ArrowLeft: { s: clamp(color.s - step) },
			ArrowRight: { s: clamp(color.s + step) },
			ArrowUp: { v: clamp(color.v + step) },
			ArrowDown: { v: clamp(color.v - step) },
		}[event.key];
		if (!move) return;
		event.preventDefault();
		change(move);
	};

	const pick = async () => {
		const { EyeDropper } = window as EyeDropperWindow;
		try {
			const { sRGBHex } = await new EyeDropper!().open();
			onChange(toHex(parseHex(sRGBHex) ?? parsed));
		} catch {
			// Zamknięte klawiszem Escape.
		}
	};

	const hue = `hsl(${color.h} 100% 50%)`;
	const solid = toHex({ ...fromHsva(color), a: 1 });
	const percent = (part: number) => `${Math.round(part * 100)}%`;
	return (
		<div className="grid gap-4">
			<div
				ref={areaRef}
				role="slider"
				tabIndex={0}
				aria-label="Saturation and brightness"
				aria-valuemin={0}
				aria-valuemax={100}
				aria-valuenow={Math.round(color.s * 100)}
				aria-valuetext={`Saturation ${percent(color.s)}, brightness ${percent(color.v)}`}
				onKeyDown={onKeyDown}
				onPointerDown={(event) => {
					if (event.button !== 0) return;
					event.currentTarget.setPointerCapture(event.pointerId);
					moveTo(event);
				}}
				onPointerMove={(event) => {
					if (event.currentTarget.hasPointerCapture(event.pointerId))
						moveTo(event);
				}}
				style={{
					background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${hue})`,
				}}
				className="relative h-40 cursor-crosshair touch-none rounded-2xl outline-offset-2 focus-visible:outline-2 focus-visible:outline-primary"
			>
				<div
					className={cn(
						thumb,
						"pointer-events-none absolute -translate-1/2",
					)}
					style={{
						left: percent(color.s),
						top: percent(1 - color.v),
						background: solid,
					}}
				/>
			</div>
			<div className="flex items-center gap-3">
				<div className="grid min-w-0 flex-1 gap-4">
					<Track
						label="Hue"
						max={360}
						value={Math.round(color.h)}
						valueText={`${Math.round(color.h)}°`}
						background="linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)"
						// 360° to ten sam kolor co 0°.
						onChange={(h) => change({ h: Math.min(h, 359.99) })}
					/>
					{alpha && (
						<Track
							label="Opacity"
							max={100}
							value={Math.round(color.a * 100)}
							valueText={percent(color.a)}
							background={`linear-gradient(to right, transparent, ${solid})`}
							onChange={(a) => change({ a: a / 100 })}
						/>
					)}
				</div>
				{canPick && (
					<Button
						variant="ghost"
						size="icon"
						aria-label="Pick a color from the screen"
						onClick={pick}
						className="size-8 text-muted-foreground"
					>
						<Icon name="pipette" />
					</Button>
				)}
			</div>
			{swatches.length > 0 && (
				<div
					role="group"
					aria-label="Saved colors"
					className="flex flex-wrap gap-2 border-t border-border pt-4"
				>
					{swatches.map((swatch) => {
						const hex = toHex(parseHex(swatch) ?? BLACK);
						return (
							<button
								key={swatch}
								type="button"
								aria-label={hex}
								aria-pressed={hex === toHex(parsed)}
								onClick={() => onChange(hex)}
								className={swatchClass}
								style={{ "--swatch": hex } as CSSProperties}
							/>
						);
					})}
				</div>
			)}
		</div>
	);
}

const swatchClass =
	"size-6 cursor-pointer rounded-full bg-(--swatch) shadow-[inset_0_0_0_1px_var(--color-border-control)] outline-offset-2 transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-primary aria-pressed:outline-2 aria-pressed:outline-foreground";
