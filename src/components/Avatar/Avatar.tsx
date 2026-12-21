import {
	Children,
	forwardRef,
	useState,
	type HTMLAttributes,
	type ReactNode,
} from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/cn";

export const avatarVariants = cva(
	[
		"relative inline-flex shrink-0 select-none items-center justify-center overflow-hidden rounded-full",
		"bg-secondary font-medium text-secondary-foreground",
	],
	{
		variants: {
			size: {
				xs: "size-6 text-[10px]",
				sm: "size-8 text-xs",
				md: "size-10 text-sm",
				lg: "size-14 text-lg",
				xl: "size-20 text-2xl",
			},
		},
		defaultVariants: {
			size: "md",
		},
	},
);

export interface AvatarProps
	extends
		Omit<HTMLAttributes<HTMLSpanElement>, "children">,
		VariantProps<typeof avatarVariants> {
	/** Adres zdjęcia. Gdy brak albo nie uda się go wczytać, pokazywane są inicjały. */
	src?: string;
	/** Imię i nazwisko. Z niego liczone są inicjały i tekst dla czytnika ekranu. */
	name: string;
}

/** Pierwsze litery pierwszego i ostatniego słowa, np. „Anna Kowalska” → „AK”. */
export function getInitials(name: string): string {
	const parts = name.trim().split(/\s+/).filter(Boolean);
	if (parts.length === 0) return "";
	const first = parts[0][0] ?? "";
	const last = parts.length > 1 ? (parts[parts.length - 1][0] ?? "") : "";
	return (first + last).toUpperCase();
}

/**
 * Awatar osoby: zdjęcie, a przy braku albo błędzie wczytania inicjały.
 * Tekst `name` trafia do `aria-label`, więc czytnik ekranu odczyta osobę, a nie same litery.
 */
export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(
	({ src, name, size, className, ...props }, ref) => {
		const [failed, setFailed] = useState(false);
		const showImage = Boolean(src) && !failed;

		return (
			<span
				ref={ref}
				role="img"
				aria-label={name}
				className={cn(avatarVariants({ size }), className)}
				{...props}
			>
				{showImage ? (
					<img
						src={src}
						alt=""
						className="size-full object-cover"
						onError={() => setFailed(true)}
					/>
				) : (
					<span aria-hidden="true">{getInitials(name)}</span>
				)}
			</span>
		);
	},
);

Avatar.displayName = "Avatar";

export const avatarGroupVariants = cva(["flex items-center"], {
	variants: {
		size: {
			xs: "*:ring-background -space-x-1 *:ring-2",
			sm: "*:ring-background -space-x-1.5 *:ring-2",
			md: "*:ring-background -space-x-2 *:ring-2",
			lg: "*:ring-background -space-x-3 *:ring-2",
			xl: "*:ring-background -space-x-4 *:ring-2",
		},
	},
	defaultVariants: {
		size: "md",
	},
});

export interface AvatarGroupProps
	extends
		HTMLAttributes<HTMLDivElement>,
		VariantProps<typeof avatarGroupVariants> {
	/** Największa liczba widocznych awatarów. Reszta idzie do licznika „+N”. */
	max?: number;
	children: ReactNode;
}

/**
 * Grupa nakładających się awatarów. Gdy jest ich więcej niż `max`, pokazuje licznik „+N”.
 */
export const AvatarGroup = forwardRef<HTMLDivElement, AvatarGroupProps>(
	({ max = 4, size, className, children, ...props }, ref) => {
		const all = Children.toArray(children);
		const visible = all.slice(0, max);
		const hidden = all.length - visible.length;
		const sizeKey = size ?? "md";

		return (
			<div
				ref={ref}
				role="group"
				className={cn(avatarGroupVariants({ size }), className)}
				{...props}
			>
				{visible}
				{hidden > 0 && (
					<span
						role="img"
						aria-label={`${hidden} more`}
						className={cn(
							avatarVariants({ size: sizeKey }),
							"bg-accent text-foreground",
						)}
					>
						<span aria-hidden="true">+{hidden}</span>
					</span>
				)}
			</div>
		);
	},
);

AvatarGroup.displayName = "AvatarGroup";
