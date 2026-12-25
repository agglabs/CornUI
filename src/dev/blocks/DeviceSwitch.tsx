import { Button } from "../../components/Button";

export function DeviceSwitch({
	phone,
	onChange,
}: {
	phone: boolean;
	onChange: (phone: boolean) => void;
}) {
	return (
		<div className="flex gap-1">
			{["Desktop", "Phone"].map((label) => {
				const active = phone === (label === "Phone");
				return (
					<Button
						key={label}
						size="sm"
						variant={active ? "secondary" : "ghost"}
						aria-pressed={active}
						onClick={() => onChange(label === "Phone")}
					>
						{label}
					</Button>
				);
			})}
		</div>
	);
}
