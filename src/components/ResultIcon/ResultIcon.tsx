import { useId, type SVGProps } from "react";
import { cn } from "../../lib/cn";
import { icons } from "../Icon/icons";

interface Drawing {
	body: string;
	/** Linie poza kształtem, np. uchwyt kłódki. */
	lines?: string;
	/** Znak na kształcie. */
	cut: string;
	color: string;
}

const neutral = "text-foreground";

/** Kolor tylko tam, gdzie coś znaczy: udało się, uwaga albo błąd. */
const results = {
	success: { ...icons["check-circle"], color: "text-success-text" },
	error: { ...icons["x-circle"], color: "text-destructive-text" },
	warning: { ...icons.warning, color: "text-warning-text" },
	info: { ...icons.info, color: neutral },
	question: { ...icons.question, color: neutral },
	pending: {
		body: icons.clock.body,
		cut: "M12 7.3V12l3.2 1.9",
		color: neutral,
	},
	canceled: { body: icons.info.body, cut: "M8.5 12h7", color: neutral },
	refunded: {
		body: icons.info.body,
		cut: "M7.8 10.2h5.4a2.6 2.6 0 0 1 0 5.2H10M9.9 8.1l-2.1 2.1 2.1 2.1",
		color: neutral,
	},
	sent: {
		body: icons.mail.body,
		cut: "M6.8 9l3.9 3.2a2 2 0 0 0 2.6 0L17.2 9",
		color: neutral,
	},
	locked: {
		body: icons.lock.body,
		lines: icons.lock.lines,
		cut: "M12 14.3v2.9",
		color: neutral,
	},
	protected: { ...icons.shield, color: "text-success-text" },
} satisfies Record<string, Drawing>;

export interface ResultIconProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
	name:
		| "success"
		| "error"
		| "warning"
		| "info"
		| "question"
		| "pending"
		| "canceled"
		| "refunded"
		| "sent"
		| "locked"
		| "protected";
}

/** Każda linia znaku rysuje się osobno, po kształcie. */
const linesOf = (path: string) => path.split(/(?=M)/);

/** Duża ikona na koniec, np. płatności: kształt i znak rysują się na oczach. */
export function ResultIcon({ name, className, ...props }: ResultIconProps) {
	const id = useId();
	const { body, lines, cut, color }: Drawing = results[name];
	const drawn = {
		pathLength: 1,
		className: "animate-stroke motion-reduce:animate-none",
	};
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth={1}
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
			className={cn("size-20 shrink-0", color, className)}
			{...props}
		>
			<pattern
				id={id}
				width="1.6"
				height="1.6"
				patternUnits="userSpaceOnUse"
				patternTransform="rotate(45)"
			>
				<path d="M0.8 0V1.6" strokeWidth={0.25} strokeLinecap="butt" />
			</pattern>
			<path
				d={body}
				stroke="none"
				fill={`url(#${id})`}
				className="animate-overlay-in opacity-30 [animation-delay:500ms] [animation-fill-mode:backwards] motion-reduce:animate-none"
			/>
			<path d={body} {...drawn} />
			{lines && <path d={lines} {...drawn} />}
			{linesOf(cut).map((line, index) => (
				<path
					key={line}
					d={line}
					strokeWidth={1.4}
					{...drawn}
					style={{
						animationDelay: `${450 + index * 150}ms`,
						animationDuration: "350ms",
					}}
				/>
			))}
		</svg>
	);
}
