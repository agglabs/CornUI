import { type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { withLoading } from "../Loading";

export interface SpecGroup {
	/** Nazwa grupy, np. „Camera”. */
	title?: string;
	items: { label: string; value: ReactNode }[];
}

export interface SpecTableProps {
	groups: SpecGroup[];
	/** Poziom nagłówków grup. */
	headingLevel?: 2 | 3 | 4;
	className?: string;
}

function SpecTableView({
	groups,
	headingLevel = 3,
	className,
}: SpecTableProps) {
	const Heading = `h${headingLevel}` as const;
	return (
		<div
			className={cn(
				"@container w-full space-y-10 text-foreground",
				className,
			)}
		>
			{groups.map((group, index) => (
				<section
					key={group.title ?? index}
					className={cn(
						"border-t border-border pt-5",
						group.title &&
							"@2xl:grid @2xl:grid-cols-[12rem_minmax(0,1fr)] @2xl:gap-8",
					)}
				>
					{group.title && (
						<Heading className="mb-4 font-medium @2xl:mb-0">
							{group.title}
						</Heading>
					)}
					<dl className="divide-y divide-border text-sm">
						{group.items.map(({ label, value }) => (
							<div
								key={label}
								className="grid grid-cols-2 gap-4 py-3 first:pt-0 last:pb-0"
							>
								<dt className="text-muted-foreground">
									{label}
								</dt>
								<dd className="min-w-0 wrap-break-word">
									{value}
								</dd>
							</div>
						))}
					</dl>
				</section>
			))}
		</div>
	);
}

/** Dane techniczne w grupach. */
export const SpecTable = withLoading<SpecTableProps>(
	"SpecTable",
	SpecTableView,
	{
		groups: [
			{
				title: "Group name",
				items: Array.from({ length: 5 }, (_, index) => ({
					label: `Property ${index}`,
					value: "Value of it",
				})),
			},
		],
	},
);
