import { type ReactNode } from "react";
import { cn } from "../../lib/cn";

/** Wspólne propsy pól: Input, Textarea i Select. */
export interface FieldOwnProps {
	/** Etykieta nad polem, połączona z nim przez `htmlFor`. Bez niej podaj `aria-label`. */
	label?: ReactNode;
	/** Podpowiedź pod polem. Gdy jest `error`, pokazuje się błąd. */
	hint?: ReactNode;
	/** Treść błędu. Ustawia też `aria-invalid` i czerwone obramowanie. */
	error?: ReactNode;
}

/** Id komunikatu pod polem albo `undefined`, gdy komunikatu nie ma. */
export function fieldMessageId(
	id: string,
	{ hint, error }: Pick<FieldOwnProps, "hint" | "error">,
): string | undefined {
	return error || hint ? `${id}-message` : undefined;
}

/** Wewnętrzny układ pola: etykieta, kontrolka, podpowiedź albo błąd. */
export function Field({
	id,
	labelId,
	label,
	hint,
	error,
	className,
	children,
}: FieldOwnProps & {
	/** Id kontrolki, do której należy etykieta. */
	id: string;
	labelId?: string;
	className?: string;
	children: ReactNode;
}) {
	return (
		<div className={cn("grid w-full grid-cols-1 gap-2", className)}>
			{label && (
				<label
					id={labelId}
					htmlFor={id}
					className="text-sm font-medium text-foreground"
				>
					{label}
				</label>
			)}
			{children}
			{(error || hint) && (
				<p
					id={fieldMessageId(id, { hint, error })}
					className={cn(
						"text-xs",
						error
							? "animate-rise text-destructive-text motion-reduce:animate-none"
							: "text-muted-foreground",
					)}
				>
					{error || hint}
				</p>
			)}
		</div>
	);
}
