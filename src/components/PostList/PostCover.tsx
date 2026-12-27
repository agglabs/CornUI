import { cn } from "../../lib/cn";
import { Sketch, type SketchName } from "../Sketch";

export interface PostCoverProps {
	image?: string;
	/** Opis obrazka. Pusty, gdy to tylko ozdoba. */
	alt?: string;
	/** Rysunek, gdy nie ma zdjęcia. */
	sketch?: SketchName;
	className?: string;
}

/** Okładka wpisu: zdjęcie albo szkic. Proporcje ustawia `className`. */
export function PostCover({
	image,
	alt = "",
	sketch = "file",
	className,
}: PostCoverProps) {
	return (
		<div
			className={cn(
				"flex items-center justify-center overflow-hidden rounded-panel border border-border bg-surface text-foreground",
				className,
			)}
		>
			{image ? (
				<img
					src={image}
					alt={alt}
					className="size-full object-cover transition-transform duration-500 group-hover/post:scale-103 motion-reduce:transition-none"
				/>
			) : (
				<Sketch
					name={sketch}
					className="h-3/5 transition-transform duration-500 group-hover/post:scale-103 motion-reduce:transition-none"
				/>
			)}
		</div>
	);
}
