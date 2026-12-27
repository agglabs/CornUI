import { Button } from "../components/Button";
import { Icon, type IconName } from "../components/Icon";
import { Tooltip } from "../components/Tooltip";
import { useTheme, type ThemeChoice } from "../lib/useTheme";

/** Kolejność zmiany po kliknięciu. */
const themes: { value: ThemeChoice; label: string; icon: IconName }[] = [
	{ value: "dark", label: "Dark", icon: "moon" },
	{ value: "light", label: "Light", icon: "sun" },
	{ value: "system", label: "System", icon: "monitor" },
];

/** Każde kliknięcie włącza następny motyw. */
export function ThemeButton() {
	const { choice, setChoice } = useTheme();
	const index = themes.findIndex(({ value }) => value === choice);
	const { label, icon } = themes[index];
	return (
		<Tooltip content={`Theme: ${label}`} side="bottom">
			<Button
				variant="ghost"
				size="icon"
				aria-label={`Theme: ${label}`}
				className="size-9"
				onClick={() =>
					setChoice(themes[(index + 1) % themes.length].value)
				}
			>
				<Icon name={icon} />
			</Button>
		</Tooltip>
	);
}
