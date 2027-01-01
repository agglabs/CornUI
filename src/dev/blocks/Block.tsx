import { useState, type ReactNode } from "react";
import { DocsHeading } from "../../components/DocsLayout";
import { cn } from "../../lib/cn";
import { SourceCode, ViewSwitch, type View } from "../SourceCode";
import { DeviceSwitch } from "./DeviceSwitch";

/** Jeden gotowy układ: podgląd albo kod do skopiowania. */
export function Block({
	title,
	description,
	source,
	devices = false,
	actions,
	children,
}: {
	title: string;
	description: string;
	/** Nazwa funkcji, której kod widać w „Code”. */
	source: string;
	/** Przełącznik Desktop i Phone. */
	devices?: boolean;
	/** Przyciski obok przełącznika, tylko przy podglądzie. */
	actions?: ReactNode;
	children: ReactNode;
}) {
	const [view, setView] = useState<View>("preview");
	const [phone, setPhone] = useState(false);
	return (
		<section aria-label={title}>
			<div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
				<div>
					<DocsHeading level={3}>{title}</DocsHeading>
					<p className="mt-1 text-sm text-muted-foreground">
						{description}
					</p>
				</div>
				<div className="flex flex-wrap items-center gap-2">
					{view === "preview" && (
						<>
							{actions}
							{devices && (
								<DeviceSwitch
									phone={phone}
									onChange={setPhone}
								/>
							)}
						</>
					)}
					<ViewSwitch label={title} view={view} onChange={setView} />
				</div>
			</div>
			{view === "code" ? (
				<SourceCode name={source} className="mt-4" />
			) : (
				<div
					// Nowy układ zaczyna od góry strony.
					key={String(phone)}
					className={cn("mt-4", phone && "max-w-[390px]")}
				>
					{children}
				</div>
			)}
		</section>
	);
}
