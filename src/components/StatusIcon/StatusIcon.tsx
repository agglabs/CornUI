import { Icon } from "../../icons/Icon";

export type StatusIconName =
	"info" | "success" | "warning" | "error" | "loading";

const names = {
	info: "info",
	success: "check-circle",
	warning: "alert-triangle",
	error: "x-circle",
} as const;

/** Ikona stanu. `loading` to spinner, który szanuje motion-reduce. */
export function StatusIcon({ name }: { name: StatusIconName }) {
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
	return <Icon name={names[name]} />;
}
