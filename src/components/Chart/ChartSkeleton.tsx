import { Skeleton } from "../Skeleton";
import { type ChartType } from "./Chart";

const BARS = [45, 70, 55, 85, 60, 75, 40, 65, 90, 50, 72, 58];

/** Linie, podpisy osi i sam kształt wykresu, bez żadnych wartości. */
export function ChartSkeleton({ type }: { type: ChartType }) {
	if (type === "pills") {
		return (
			<div aria-hidden="true" className="flex h-full flex-col">
				<div className="flex min-h-0 flex-1 gap-[3px]">
					{Array.from({ length: 30 }, (_, index) => (
						<Skeleton
							key={index}
							className="h-full min-w-0 flex-1 rounded-full"
						/>
					))}
				</div>
				<div className="flex h-7 shrink-0 items-end justify-between">
					<Skeleton className="h-3 w-9" />
					<Skeleton className="h-3 w-9" />
				</div>
			</div>
		);
	}
	return (
		<div aria-hidden="true" className="flex h-full gap-3 pt-2.5">
			<div className="-my-1.5 mb-5.5 flex flex-col justify-between">
				{[0, 1, 2, 3].map((line) => (
					<Skeleton key={line} className="h-3 w-7" />
				))}
			</div>
			<div className="flex min-w-0 flex-1 flex-col">
				<div className="relative min-h-0 flex-1">
					<div className="absolute inset-0 flex flex-col justify-between">
						{[0, 1, 2, 3].map((line) => (
							<div key={line} className="h-px bg-border" />
						))}
					</div>
					{type === "bar" ? (
						<div className="absolute inset-0 flex items-end justify-around">
							{BARS.map((height, index) => (
								<Skeleton
									key={index}
									className="w-[4.5%] max-w-6 rounded-t-sm rounded-b-none"
									style={{ height: `${height}%` }}
								/>
							))}
						</div>
					) : (
						<svg
							data-drawing=""
							viewBox="0 0 100 100"
							preserveAspectRatio="none"
							className="absolute inset-0 size-full animate-pulse text-secondary motion-reduce:animate-none"
						>
							{type === "area" && (
								<path
									d="M0 70C12 70 14 38 26 38S40 62 52 62 66 22 78 22 90 46 100 42V100H0Z"
									fill="currentColor"
									opacity={0.6}
								/>
							)}
							<path
								d="M0 70C12 70 14 38 26 38S40 62 52 62 66 22 78 22 90 46 100 42"
								fill="none"
								stroke="currentColor"
								strokeWidth={3}
								vectorEffect="non-scaling-stroke"
							/>
						</svg>
					)}
				</div>
				<div className="flex h-7 shrink-0 items-end justify-between">
					{[0, 1, 2, 3, 4].map((label) => (
						<Skeleton key={label} className="h-3 w-9" />
					))}
				</div>
			</div>
		</div>
	);
}
