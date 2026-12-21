import { type ReactNode } from "react";

export type StatusIconName =
	"info" | "success" | "warning" | "error" | "loading";

const iconContent: Record<Exclude<StatusIconName, "loading">, ReactNode> = {
	info: (
		<>
			<circle cx="12" cy="12" r="10" />
			<path d="M12 16v-4M12 8h.01" />
		</>
	),
	success: (
		<>
			<circle cx="12" cy="12" r="10" />
			<path d="M8 12l3 3 5-6" />
		</>
	),
	warning: (
		<>
			<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
			<path d="M12 9v4M12 17h.01" />
		</>
	),
	error: (
		<>
			<circle cx="12" cy="12" r="10" />
			<path d="M15 9l-6 6M9 9l6 6" />
		</>
	),
};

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
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			{iconContent[name]}
		</svg>
	);
}
