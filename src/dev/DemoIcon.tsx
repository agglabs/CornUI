import { IconShape } from "../icons/Icon";
import { demoIcons } from "./lunicons";

/** Ikona do przykładów na tej stronie. */
export const DemoIcon = ({ name }: { name: keyof typeof demoIcons }) => (
	<IconShape shape={demoIcons[name]} />
);
