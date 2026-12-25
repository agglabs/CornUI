import {
	forwardRef,
	useId,
	useImperativeHandle,
	useRef,
	useState,
	type ClipboardEvent,
	type KeyboardEvent,
} from "react";
import { cn } from "../../lib/cn";
import { Avatar } from "../Avatar";
import { Field, fieldMessageId, type FieldOwnProps } from "../Field";
import { Icon } from "../Icon";
import { inputVariants } from "../Input";

export interface TagPerson {
	/** Imię i nazwisko zamiast samej wartości, np. zamiast adresu e-mail. */
	name?: string;
	/** Adres zdjęcia. Bez niego widać inicjały. */
	src?: string;
}

export interface TagInputProps extends FieldOwnProps {
	/** Lista wartości (tryb kontrolowany). */
	value?: string[];
	defaultValue?: string[];
	onValueChange?: (value: string[]) => void;
	/** Najwięcej tylu wartości. */
	max?: number;
	/** Zwraca treść błędu, gdy wartość jest zła, np. nie jest adresem e-mail. */
	validate?: (tag: string) => string | undefined;
	/** Zamienia wartości w osoby ze zdjęciem. Nieznanej osobie wystarczy `undefined`. */
	getPerson?: (tag: string) => TagPerson | undefined;
	size?: "sm" | "md" | "lg";
	placeholder?: string;
	disabled?: boolean;
	/** Nazwa pola w formularzu. Każda wartość trafia do niego osobno. */
	name?: string;
	id?: string;
	"aria-label"?: string;
	className?: string;
}

// Promień to połowa jednego rzędu: przy jednym pole wygląda jak Input, przy kilku nie robi się owalem.
const boxSizes = {
	sm: "min-h-8 rounded-[1rem]! p-[3px]",
	md: "min-h-10 rounded-[1.25rem]! p-[5px]",
	lg: "min-h-12 rounded-[1.5rem]! p-[5px]",
};
const tagSizes = {
	sm: "h-6 pl-2.5 text-xs",
	md: "h-7 pl-3 text-sm",
	lg: "h-9 pl-3.5 text-base",
};
const avatarSizes = {
	sm: "-ml-2 size-4.5 text-[8px]",
	md: "-ml-2.25 size-5.5 text-[9px]",
	lg: "-ml-2.75 size-7.5 text-[11px]",
};
const inputSizes = { sm: "h-6 px-2", md: "h-7 px-2.5", lg: "h-9 px-3" };

/**
 * Pole na kilka wartości, np. adresów. Enter albo przecinek dodaje, Backspace w pustym polu
 * usuwa ostatnią, a wklejona lista rozdziela się sama.
 */
export const TagInput = forwardRef<HTMLInputElement, TagInputProps>(
	(
		{
			label,
			hint,
			error,
			value,
			defaultValue = [],
			onValueChange,
			max = Infinity,
			validate,
			getPerson,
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
		const inputRef = useRef<HTMLInputElement>(null);
		useImperativeHandle(ref, () => inputRef.current!, []);
		const [internal, setInternal] = useState(defaultValue);
		const tags = value ?? internal;
		const [draft, setDraft] = useState("");
		const [problem, setProblem] = useState<string>();
		/** Dla czytnika ekranu: co właśnie się zmieniło. */
		const [message, setMessage] = useState("");
		const full = tags.length >= max;
		const shownError = problem ?? error;

		const update = (next: string[]) => {
			if (value === undefined) setInternal(next);
			onValueChange?.(next);
		};

		/** Dodaje dobre wartości. Pierwsza zła zostaje w polu razem z resztą, do poprawienia. */
		const add = (text: string) => {
			const next = [...tags];
			const parts = text
				.split(/[,;\n\t]/)
				.map((part) => part.trim())
				.filter(Boolean);
			let rest = "";
			let wrong: string | undefined;
			for (const [index, part] of parts.entries()) {
				if (next.includes(part)) continue;
				wrong =
					next.length >= max
						? `You can add up to ${max}`
						: validate?.(part);
				if (wrong) {
					rest = parts.slice(index).join(", ");
					break;
				}
				next.push(part);
			}
			setDraft(rest);
			setProblem(wrong);
			const added = next.slice(tags.length);
			if (added.length === 0) return;
			setMessage(`Added ${added.join(", ")}`);
			update(next);
		};

		const remove = (tag: string) => {
			setProblem(undefined);
			setMessage(`Removed ${tag}`);
			update(tags.filter((item) => item !== tag));
			inputRef.current?.focus();
		};

		const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
			// Enter w trakcie pisania np. po japońsku wybiera znak.
			if (event.nativeEvent.isComposing) return;
			if (event.key === "Enter" || event.key === ",") {
				// Pusty Enter wysyła formularz.
				if (event.key === "Enter" && !draft.trim()) return;
				event.preventDefault();
				add(draft);
			} else if (
				event.key === "Backspace" &&
				draft === "" &&
				tags.length > 0
			) {
				remove(tags[tags.length - 1]);
			}
		};

		const onPaste = (event: ClipboardEvent) => {
			const text = event.clipboardData.getData("text");
			if (!/[,;\n\t]/.test(text)) return;
			event.preventDefault();
			add(`${draft}${text}`);
		};

		return (
			<Field
				id={inputId}
				label={label}
				hint={hint}
				error={shownError}
				className={className}
			>
				<div
					onPointerDown={(event) => {
						// Kliknięcie w puste miejsce ustawia kursor w polu.
						if (event.target !== event.currentTarget) return;
						event.preventDefault();
						inputRef.current?.focus();
					}}
					className={cn(
						inputVariants({ size, invalid: Boolean(shownError) }),
						"relative h-auto cursor-text flex-wrap gap-1",
						boxSizes[size],
					)}
				>
					{tags.map((tag) => {
						const person = getPerson?.(tag);
						const text = person?.name ?? tag;
						return (
							<span
								key={tag}
								className={cn(
									"flex min-w-0 max-w-full items-center gap-1 rounded-full bg-accent pr-1",
									tagSizes[size],
								)}
							>
								{getPerson && (
									<Avatar
										aria-hidden="true"
										name={text}
										src={person?.src}
										className={cn(
											"mr-0.5 bg-foreground/20 text-foreground",
											avatarSizes[size],
										)}
									/>
								)}
								<span
									className="truncate"
									title={person?.name && tag}
								>
									{text}
								</span>
								<button
									type="button"
									aria-label={`Remove ${text}`}
									disabled={disabled}
									onClick={() => remove(tag)}
									className="flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/15 hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed [&_svg]:size-3"
								>
									<Icon name="x" strokeWidth={2.5} />
								</button>
								{name && (
									<input
										type="hidden"
										name={name}
										value={tag}
										disabled={disabled}
									/>
								)}
							</span>
						);
					})}
					<input
						ref={inputRef}
						id={inputId}
						type="text"
						autoComplete="off"
						aria-label={ariaLabel}
						aria-invalid={shownError ? true : undefined}
						aria-describedby={fieldMessageId(inputId, {
							hint,
							error: shownError,
						})}
						placeholder={
							tags.length === 0 ? placeholder : undefined
						}
						disabled={disabled}
						readOnly={full}
						value={draft}
						onChange={(event) => {
							setDraft(event.target.value);
							setProblem(undefined);
						}}
						onKeyDown={onKeyDown}
						onPaste={onPaste}
						onBlur={() => {
							if (draft.trim()) add(draft);
						}}
						className={cn(
							"min-w-24 flex-1 bg-transparent outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed",
							full && "min-w-4",
							inputSizes[size],
						)}
					/>
					<span role="status" className="sr-only">
						{message}
					</span>
				</div>
			</Field>
		);
	},
);

TagInput.displayName = "TagInput";
