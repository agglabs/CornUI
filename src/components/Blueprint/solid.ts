/**
 * Karty i pola są lekko przezroczyste. Nad rysunkiem w tle dostają ten sam kolor, ale pełny,
 * żeby nic przez nie nie prześwitywało.
 */
export const solidClass = [
	"[--color-tile:color-mix(in_srgb,var(--color-foreground)_4.5%,var(--color-background))]",
	"[--color-field:color-mix(in_srgb,var(--color-foreground)_4%,var(--color-background))]",
].join(" ");
