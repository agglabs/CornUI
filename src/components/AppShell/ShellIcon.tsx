const paths = {
	menu: "M4 9h16M4 15h16",
	close: "M18 6 6 18M6 6l12 12",
	sidebar:
		"M6 4h12a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3ZM9 4v16",
	search: "m20 20-4-4M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z",
};

/** Ikony przycisków, które mają Navbar i Sidebar. */
export function ShellIcon({ name }: { name: keyof typeof paths }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth={2}
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
		>
			<path d={paths[name]} />
		</svg>
	);
}
