import { type HTMLAttributes } from "react";
import { cn } from "../../lib/cn";
import { describeKeybind, useIsApple } from "../../lib/keybind";

export interface KbdProps extends Omit<
	HTMLAttributes<HTMLElement>,
	"children"
> {
	/** Skrót, np. `mod+k`, `shift+n` albo `/`. `mod` to ⌘ na Macu i Ctrl gdzie indziej. */
	keybind: string;
}

/** Pokazuje skrót klawiszowy. Kolor bierze z tekstu, więc pasuje na każde tło. */
export function Kbd({ keybind, className, ...props }: KbdProps) {
	const keys = describeKeybind(keybind, useIsApple());
	return (
		<kbd
			className={cn(
				"inline-flex shrink-0 items-center gap-1 align-middle font-sans",
				className,
			)}
			{...props}
		>
			{keys.map(({ text }, index) => (
				<span
					key={index}
					aria-hidden="true"
					className="flex h-5 min-w-5 items-center justify-center rounded-[calc(var(--spacing)*1.5)] border border-current/15 bg-current/8 px-1 text-[0.6875rem] font-medium leading-none"
				>
					{text}
				</span>
			))}
			<span className="sr-only">
				{keys.map(({ name }) => name).join(" ")}
			</span>
		</kbd>
	);
}
