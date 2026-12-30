const tokenColors = [
	{ name: "background", className: "bg-background" },
	{ name: "surface", className: "bg-surface" },
	{ name: "popover", className: "bg-popover" },
	{ name: "tile", className: "bg-tile" },
	{ name: "foreground", className: "bg-foreground" },
	{ name: "muted-foreground", className: "bg-muted-foreground" },
	{ name: "primary", className: "bg-primary" },
	{ name: "secondary", className: "bg-secondary" },
	{ name: "accent", className: "bg-accent" },
	{ name: "destructive", className: "bg-destructive" },
	{ name: "destructive-text", className: "bg-destructive-text" },
	{ name: "success-text", className: "bg-success-text" },
	{ name: "warning-text", className: "bg-warning-text" },
	{ name: "border", className: "bg-border" },
	{ name: "border-control", className: "bg-border-control" },
];

/** Kolory z theme.css. */
export function Tokens() {
	return (
		<div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
			{tokenColors.map((token) => (
				<div key={token.name}>
					<div
						className={`${token.className} h-20 rounded-panel border border-border`}
					/>
					<div className="mt-2 font-mono text-xs text-muted-foreground">
						{token.name}
					</div>
				</div>
			))}
		</div>
	);
}
