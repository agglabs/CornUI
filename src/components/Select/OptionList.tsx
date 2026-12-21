import { Fragment, type ReactNode } from "react";
import { type SelectOption } from "./Select";

function CheckIcon() {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth={2}
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
			className="size-4 shrink-0"
		>
			<path d="M20 6 9 17l-5-5" />
		</svg>
	);
}

/** Wnętrze pozycji: ikona, etykieta, opis i ptaszek. Wspólne dla Select i Combobox. */
export function OptionContent({
	option,
	selected,
}: {
	option: SelectOption;
	selected: boolean;
}) {
	return (
		<>
			<span className="flex min-w-0 items-center gap-3">
				{option.icon && (
					<span className="flex shrink-0 items-center [&_svg]:size-4">
						{option.icon}
					</span>
				)}
				<span className="flex min-w-0 flex-col">
					<span>{option.label}</span>
					{option.description && (
						<span className="text-xs text-muted-foreground">
							{option.description}
						</span>
					)}
				</span>
			</span>
			{selected && <CheckIcon />}
		</>
	);
}

/** Pozycje w sekcjach po `group`, w kolejności z tablicy. Nagłówki nie są wybieralne. */
export function OptionSections({
	options,
	renderOption,
}: {
	options: SelectOption[];
	renderOption: (option: SelectOption) => ReactNode;
}) {
	const sections: { group?: string; items: SelectOption[] }[] = [];
	for (const option of options) {
		const last = sections[sections.length - 1];
		if (last && last.group === option.group) last.items.push(option);
		else sections.push({ group: option.group, items: [option] });
	}
	return sections.map((section, index) => {
		const items = section.items.map(renderOption);
		if (!section.group) return <Fragment key={index}>{items}</Fragment>;
		return (
			<div key={index} role="group" aria-label={section.group}>
				<div
					aria-hidden="true"
					className="px-4 pb-1 pt-2 text-xs font-medium text-muted-foreground"
				>
					{section.group}
				</div>
				{items}
			</div>
		);
	});
}
