import { cn } from "../../lib/cn";
import { Icon } from "../Icon";

export type StatusIconName =
	"info" | "success" | "warning" | "error" | "loading";

const names = {
	info: "info",
	success: "check-circle",
	warning: "warning",
	error: "x-circle",
} as const;

const tints = {
	info: undefined,
	success: "text-success-text",
	warning: "text-warning-text",
	error: "text-destructive-text",
};

/** Ikona stanu. `loading` to spinner, który szanuje motion-reduce. */
export function StatusIcon({
	name,
	tinted = false,
}: {
	name: StatusIconName;
	/** Kolor stanu zamiast koloru tekstu. Nie na jasnym ani czerwonym tle. */
	tinted?: boolean;
}) {
	if (name === "loading") {
		return (
			<svg
				aria-hidden="true"
				viewBox="0 0 24 24"
				fill="none"
				className="animate-spin motion-reduce:animate-none"
			>
				<circle
					cx="12"
					cy="12"
					r="10"
					stroke="currentColor"
					strokeOpacity="0.25"
					strokeWidth="3"
				/>
				<path
					d="M22 12a10 10 0 0 0-10-10"
					stroke="currentColor"
					strokeWidth="3"
					strokeLinecap="round"
				/>
			</svg>
		);
	}
	return (
		<Icon
			name={names[name]}
			strokeWidth={2}
			className={cn(
				"animate-mark-in motion-reduce:animate-none",
				tinted && tints[name],
			)}
		/>
	);
}
