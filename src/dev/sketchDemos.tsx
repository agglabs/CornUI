import { LogoSketch, logoSketchNames } from "../components/LogoSketch";
import { Sketch, sketchNames } from "../components/Sketch";
import { toast } from "../components/Toast";
import { Example } from "./Example";

const copy = (name: string) =>
	navigator.clipboard.writeText(`<Sketch name="${name}" />`).then(
		() => toast.success(`Copied ${name}`),
		() => toast.error("Could not copy"),
	);

export function SketchDemo() {
	return (
		<div className="space-y-14">
			<Example title="All sketches">
				<ul className="grid grid-cols-2 gap-4 @3xl:grid-cols-3">
					{sketchNames.map((name) => (
						<li
							key={name}
							// Szeroki rysunek dostaje cały wiersz.
							className="has-[[data-wide]]:col-span-full"
						>
							<button
								type="button"
								aria-label={`Copy ${name}`}
								onClick={() => copy(name)}
								className="flex w-full cursor-pointer flex-col items-center overflow-hidden rounded-panel border border-border bg-surface pb-4 pt-6 text-sm transition-colors hover:border-border-control focus-visible:outline-2 focus-visible:outline-primary"
							>
								<Sketch
									name={name}
									data-wide={
										name === "not-found" || undefined
									}
									className="h-28 max-w-none data-wide:max-w-full @3xl:h-32"
								/>
								<span className="mt-4 text-muted-foreground">
									{name}
								</span>
							</button>
						</li>
					))}
				</ul>
			</Example>
			<Example title="Product logos">
				<div className="space-y-10">
					{logoSketchNames.map((name) => (
						<LogoSketch key={name} name={name} />
					))}
					<div className="flex flex-wrap gap-6">
						{logoSketchNames.map((name) => (
							<LogoSketch key={name} name={name} tile />
						))}
					</div>
				</div>
			</Example>
			<Example title="Sizes, and without guide lines">
				<div className="flex flex-wrap items-center gap-8">
					<Sketch name="drone" guides={false} className="h-16" />
					<Sketch name="drone" guides={false} className="h-28" />
					<Sketch name="drone" guides={false} className="h-48" />
				</div>
			</Example>
		</div>
	);
}
