import {
	useCallback,
	useEffect,
	useId,
	useRef,
	useState,
	type KeyboardEvent,
	type ReactNode,
	type RefObject,
} from "react";
import { createPortal } from "react-dom";
import { cn } from "../../lib/cn";
import { useKeybinds } from "../../lib/keybind";
import { normalize } from "../../lib/normalize";
import { useModal } from "../../lib/useModal";
import { Icon } from "../Icon";
import { Kbd } from "../Kbd";
import { OptionContent } from "../Select";
import { Sketch } from "../Sketch";

export interface CommandMenuItem {
	/** Musi być inne dla każdej pozycji. */
	id: string;
	label: string;
	/** Drugi, mniejszy wiersz. */
	description?: string;
	/** Ikona przed tekstem, np. `<Icon name="camera" />`. */
	icon?: ReactNode;
	/** Nagłówek, pod którym stoi pozycja, np. „Pages”. */
	group?: string;
	/** Inne słowa, po których można ją znaleźć. */
	keywords?: string[];
	disabled?: boolean;
	/** Skrót, np. `mod+j`. Widać go przy pozycji i działa też, gdy okno jest zamknięte. */
	keybind?: string;
	/** Wywoływane po wybraniu. Okno zamyka się samo. */
	onSelect: () => void;
}

export interface CommandMenuProps {
	/** Czy okno jest otwarte. Stan trzyma rodzic. */
	open: boolean;
	onOpenChange: (open: boolean) => void;
	items: CommandMenuItem[];
	placeholder?: string;
	/** Tekst, gdy nic nie pasuje. */
	emptyMessage?: string;
	/** Skrót, który otwiera i zamyka okno. Domyślnie `mod+k`, a `null` go wyłącza. */
	keybind?: string | null;
	/** Nazwa okna dla czytnika ekranu. */
	"aria-label"?: string;
}

/** Im mniej, tym lepiej pasuje. `undefined`, gdy brakuje któregoś ze słów. */
function rank(item: CommandMenuItem, query: string): number | undefined {
	const label = normalize(item.label);
	const text = normalize(
		[label, item.description, item.group, ...(item.keywords ?? [])].join(
			" ",
		),
	);
	const words = query.split(/\s+/);
	if (!words.every((word) => text.includes(word))) return undefined;
	if (label.startsWith(query)) return 0;
	if (label.includes(` ${query}`)) return 1;
	if (label.includes(query)) return 2;
	// Początek słowa liczy się bardziej niż środek: „ne” to raczej „new” niż „online”.
	return words.every((word) => ` ${text}`.includes(` ${word}`)) ? 3 : 4;
}

/** Pasujące pozycje w grupach. Najlepiej pasujące są wyżej, bez wpisanego tekstu zostaje kolejność z tablicy. */
function search(items: CommandMenuItem[], query: string) {
	const found = items
		.map((item) => ({ item, rank: rank(item, query) }))
		.filter((entry) => entry.rank !== undefined)
		.sort((a, b) => a.rank! - b.rank!);
	const groups = new Map<string | undefined, CommandMenuItem[]>();
	for (const { item } of found) {
		const group = groups.get(item.group);
		if (group) group.push(item);
		else groups.set(item.group, [item]);
	}
	return [...groups];
}

/**
 * Wyszukiwarka poleceń: jedno okno do przechodzenia między stronami i uruchamiania akcji.
 * Otwiera ją Cmd+K albo Twój przycisk. Strzałki wybierają, Enter uruchamia, Escape zamyka.
 */
export function CommandMenu({
	open,
	onOpenChange,
	keybind = "mod+k",
	items,
	...props
}: CommandMenuProps) {
	const panelRef = useRef<HTMLDivElement>(null);
	const select = (item: CommandMenuItem) => {
		if (open) onOpenChange(false);
		item.onSelect();
	};
	useKeybinds(
		[
			...(keybind
				? [{ keybind, onPress: () => onOpenChange(!open) }]
				: []),
			...items.flatMap((item) =>
				item.keybind && !item.disabled
					? [{ keybind: item.keybind, onPress: () => select(item) }]
					: [],
			),
		],
		panelRef,
	);

	if (!open) return null;
	return createPortal(
		<CommandPanel
			panelRef={panelRef}
			items={items}
			onOpenChange={onOpenChange}
			onSelect={select}
			{...props}
		/>,
		document.body,
	);
}

/** Osobno, żeby każde otwarcie zaczynało się od pustego pola. */
function CommandPanel({
	panelRef,
	onSelect: select,
	onOpenChange,
	items,
	placeholder = "Search…",
	emptyMessage = "No results",
	"aria-label": ariaLabel = "Command menu",
}: Omit<CommandMenuProps, "open" | "keybind"> & {
	panelRef: RefObject<HTMLDivElement | null>;
	onSelect: (item: CommandMenuItem) => void;
}) {
	const id = useId();
	const inputRef = useRef<HTMLInputElement>(null);
	const listRef = useRef<HTMLDivElement>(null);
	const [query, setQuery] = useState("");
	const [activeId, setActiveId] = useState<string>();

	const onClose = useCallback(() => onOpenChange(false), [onOpenChange]);
	useModal(true, panelRef, onClose);
	// Po useModal, które ustawia fokus na całym oknie.
	useEffect(() => inputRef.current?.focus({ preventScroll: true }), []);

	const groups = search(items, normalize(query));
	const found = groups.flatMap(([, group]) => group);
	const enabled = found.filter((item) => !item.disabled);
	const active = enabled.find((item) => item.id === activeId) ?? enabled[0];
	const optionId = (item: CommandMenuItem) => `${id}-${item.id}`;

	const activeIndex = active ? found.indexOf(active) : -1;
	useEffect(() => {
		const list = listRef.current;
		// Przy pierwszej pozycji widać też nagłówek grupy.
		if (activeIndex <= 0) list?.scrollTo({ top: 0 });
		else
			list?.querySelector("[data-active]")?.scrollIntoView({
				block: "nearest",
			});
	}, [activeIndex, query]);

	const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
		// Enter w trakcie składania znaków (np. japońskich) nie wybiera pozycji.
		if (event.nativeEvent.isComposing) return;
		if (event.key === "ArrowDown" || event.key === "ArrowUp") {
			event.preventDefault();
			if (!active) return;
			const step = event.key === "ArrowDown" ? 1 : -1;
			const next =
				(enabled.indexOf(active) + step + enabled.length) %
				enabled.length;
			setActiveId(enabled[next].id);
		} else if (event.key === "Enter") {
			event.preventDefault();
			if (active && !event.repeat) select(active);
		}
	};

	return (
		<div className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:pt-[14vh]">
			<div
				aria-hidden="true"
				className="absolute inset-0 animate-overlay-in bg-overlay backdrop-blur-sm motion-reduce:animate-none"
				onClick={onClose}
			/>
			<div
				ref={panelRef}
				role="dialog"
				aria-modal="true"
				aria-label={ariaLabel}
				tabIndex={-1}
				className={cn(
					"relative z-10 flex max-h-[min(28rem,60dvh)] w-full max-w-xl flex-col overflow-hidden rounded-panel border border-border-control bg-surface text-foreground outline-4 outline-foreground/5",
					"animate-dialog-in shadow-[inset_0_1px_0_rgb(255_255_255/0.08),0_32px_80px_-16px_var(--color-shadow)] motion-reduce:animate-none",
				)}
			>
				<div className="flex shrink-0 items-center gap-3 border-b border-border px-5">
					<Icon
						name="search"
						strokeWidth={2}
						className="size-4 shrink-0 text-muted-foreground"
					/>
					<input
						ref={inputRef}
						role="combobox"
						aria-label={ariaLabel}
						aria-expanded="true"
						aria-controls={`${id}-list`}
						aria-autocomplete="list"
						aria-activedescendant={active && optionId(active)}
						autoComplete="off"
						autoCorrect="off"
						autoCapitalize="none"
						spellCheck={false}
						enterKeyHint="go"
						placeholder={placeholder}
						value={query}
						onChange={(event) => {
							setQuery(event.target.value);
							setActiveId(undefined);
						}}
						onKeyDown={onKeyDown}
						className="h-14 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
					/>
					<button
						type="button"
						aria-label="Close"
						onClick={onClose}
						className="cursor-pointer rounded-control text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary pointer-coarse:hidden"
					>
						<Kbd keybind="esc" aria-hidden="true" />
					</button>
				</div>
				<div
					ref={listRef}
					id={`${id}-list`}
					role="listbox"
					aria-label={ariaLabel}
					// Fokus zostaje w polu, więc można pisać dalej.
					onMouseDown={(event) => event.preventDefault()}
					className="min-h-0 overflow-y-auto overscroll-contain p-2"
				>
					{groups.map(([group, groupItems]) => (
						<div
							key={group ?? ""}
							role={group ? "group" : "presentation"}
							aria-label={group}
							className="not-first:mt-2"
						>
							{group && (
								<div
									aria-hidden="true"
									className="px-4 pb-1 pt-2 text-xs font-medium text-muted-foreground"
								>
									{group}
								</div>
							)}
							{groupItems.map((item) => (
								<div
									key={item.id}
									id={optionId(item)}
									role="option"
									aria-selected={item === active}
									aria-disabled={item.disabled || undefined}
									data-active={item === active || undefined}
									onPointerMove={() => {
										if (!item.disabled && item !== active)
											setActiveId(item.id);
									}}
									onClick={() =>
										!item.disabled && select(item)
									}
									className={cn(
										"flex min-h-10 cursor-pointer items-center rounded-[calc(var(--radius-panel)-var(--spacing)*2)] px-4 py-2 text-sm data-active:bg-accent",
										item.disabled &&
											"cursor-not-allowed opacity-50",
									)}
								>
									<OptionContent
										option={{ value: item.id, ...item }}
										selected={false}
									/>
									{item.keybind && (
										<Kbd
											keybind={item.keybind}
											className="ml-auto pl-4 text-muted-foreground pointer-coarse:hidden"
										/>
									)}
								</div>
							))}
						</div>
					))}
				</div>
				{found.length === 0 && (
					<div className="px-4 py-8 text-center text-sm text-muted-foreground">
						<Sketch
							name="search"
							className="mx-auto mb-4 h-20 [@media(max-height:480px)]:hidden"
						/>
						{emptyMessage}
					</div>
				)}
				<span role="status" className="sr-only">
					{query &&
						(found.length === 1
							? "1 result"
							: `${found.length} results`)}
				</span>
			</div>
		</div>
	);
}
