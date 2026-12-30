import {
	forwardRef,
	useEffect,
	useId,
	useImperativeHandle,
	useRef,
	type InputHTMLAttributes,
	type ReactNode,
} from "react";
import { cn } from "../../lib/cn";
import {
	Choice,
	choiceBoxClass,
	choiceSizes,
	type ChoiceSize,
} from "../Choice";
import { Icon } from "../Icon";

export interface CheckboxProps extends Omit<
	InputHTMLAttributes<HTMLInputElement>,
	"size" | "type"
> {
	/** Tekst obok. Bez niego podaj `aria-label`. */
	label?: ReactNode;
	/** Dodatkowy opis pod etykietą. */
	description?: ReactNode;
	/** Treść błędu. Ustawia też `aria-invalid`. */
	error?: ReactNode;
	size?: ChoiceSize;
	/** Stan pośredni (kreska), np. gdy zaznaczona jest tylko część listy. */
	indeterminate?: boolean;
}

/** Pole wyboru oparte na natywnym checkboxie, więc działa w formularzach i z klawiatury. */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
	(
		{
			label,
			description,
			error,
			size = "md",
			indeterminate = false,
			id,
			className,
			"aria-describedby": describedBy,
			...props
		},
		ref,
	) => {
		const autoId = useId();
		const inputId = id ?? autoId;
		const innerRef = useRef<HTMLInputElement>(null);
		useImperativeHandle(ref, () => innerRef.current!, []);

		// Przeglądarka zeruje stan pośredni po kliknięciu, więc ustawiamy go po każdym renderze.
		useEffect(() => {
			if (innerRef.current)
				innerRef.current.indeterminate = indeterminate;
		});

		return (
			<Choice
				id={inputId}
				size={size}
				label={label}
				description={description}
				error={error}
				className={className}
			>
				<span className={cn("relative shrink-0", choiceSizes[size])}>
					<input
						ref={innerRef}
						type="checkbox"
						id={inputId}
						aria-labelledby={label ? `${inputId}-label` : undefined}
						aria-describedby={
							cn(
								describedBy,
								description && `${inputId}-description`,
								error && `${inputId}-error`,
							) || undefined
						}
						aria-invalid={error ? true : undefined}
						className={cn(choiceBoxClass, "block rounded-md")}
						{...props}
					/>
					<Icon
						name="check"
						strokeWidth={3.5}
						className="pointer-events-none absolute inset-0 m-auto size-3/4 scale-50 text-primary-foreground opacity-0 transition-[scale,opacity] duration-150 peer-checked:scale-100 peer-checked:opacity-100 motion-reduce:transition-none peer-indeterminate:opacity-0"
					/>
					<span
						aria-hidden="true"
						className="pointer-events-none absolute inset-0 m-auto h-0.5 w-1/2 rounded-full bg-primary-foreground opacity-0 peer-indeterminate:opacity-100"
					/>
				</span>
			</Choice>
		);
	},
);

Checkbox.displayName = "Checkbox";
