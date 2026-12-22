import { useEffect, useId, useRef, useState } from "react";
import { cn } from "../../lib/cn";
import { Button } from "../Button";
import { Field, fieldMessageId, type FieldOwnProps } from "../Field";
import { Progress } from "../Progress";

export interface FileUploadStatus {
	/** Postęp wysyłania od 0 do 100. */
	progress?: number;
	/** Np. „Upload failed”. */
	error?: string;
}

export interface FileUploadProps extends FieldOwnProps {
	/** Wybrane pliki (tryb kontrolowany). */
	value?: File[];
	onValueChange?: (files: File[]) => void;
	/** Dozwolone typy jak w `<input accept>`, np. „image/*,.pdf”. */
	accept?: string;
	/** Pozwala wybrać kilka plików. Bez tego nowy zastępuje poprzedni. */
	multiple?: boolean;
	/** Największy rozmiar pliku w bajtach. */
	maxSize?: number;
	/** Najwięcej plików naraz. */
	maxFiles?: number;
	/** Stan wysyłania pliku. Samo wysyłanie robi aplikacja. */
	getStatus?: (file: File) => FileUploadStatus | undefined;
	/** Opis w polu, np. „PNG or JPG, up to 5 MB”. */
	description?: string;
	/** Nazwa pola w formularzu. */
	name?: string;
	disabled?: boolean;
	"aria-label"?: string;
	className?: string;
}

export function formatFileSize(bytes: number): string {
	if (bytes < 1000) return `${bytes} B`;
	if (bytes < 1_000_000) return `${Math.round(bytes / 1000)} KB`;
	return `${Number((bytes / 1_000_000).toFixed(1))} MB`;
}

function isAccepted(file: File, accept?: string): boolean {
	if (!accept) return true;
	return accept.split(",").some((entry) => {
		const rule = entry.trim().toLowerCase();
		if (rule.startsWith(".")) return file.name.toLowerCase().endsWith(rule);
		if (rule.endsWith("/*")) return file.type.startsWith(rule.slice(0, -1));
		return file.type === rule;
	});
}

const fileKey = (file: File) =>
	`${file.name}-${file.size}-${file.lastModified}`;

/** Miniatura zdjęcia albo ikona pliku. */
function FilePreview({ file }: { file: File }) {
	const [url, setUrl] = useState<string>();
	useEffect(() => {
		if (!file.type.startsWith("image/")) return;
		const next = URL.createObjectURL(file);
		setUrl(next);
		return () => URL.revokeObjectURL(next);
	}, [file]);

	return (
		<span className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-[calc(var(--spacing)*3.5)] border border-border bg-secondary text-muted-foreground">
			{url ? (
				<img src={url} alt="" className="size-full object-cover" />
			) : (
				<svg
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth={1.75}
					strokeLinecap="round"
					strokeLinejoin="round"
					aria-hidden="true"
					className="size-4"
				>
					<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5ZM14 3v5h5" />
				</svg>
			)}
		</span>
	);
}

/** Pole na pliki: przeciągnięcie albo kliknięcie, lista z miniaturami i postępem. */
export function FileUpload({
	value,
	onValueChange,
	accept,
	multiple = false,
	maxSize,
	maxFiles,
	getStatus,
	description,
	label,
	hint,
	error,
	name,
	disabled,
	"aria-label": ariaLabel,
	className,
}: FileUploadProps) {
	const id = useId();
	const inputRef = useRef<HTMLInputElement>(null);
	const [internal, setInternal] = useState<File[]>([]);
	const [dragging, setDragging] = useState(false);
	const [rejected, setRejected] = useState<string[]>([]);
	const files = value ?? internal;

	// Pole formularza ma zawsze te same pliki co lista, także po usunięciu któregoś.
	const syncInput = (next: File[]) => {
		if (!inputRef.current) return;
		const transfer = new DataTransfer();
		next.forEach((file) => transfer.items.add(file));
		inputRef.current.files = transfer.files;
	};
	useEffect(() => syncInput(files), [files]);

	const change = (next: File[]) => {
		if (value === undefined) setInternal(next);
		onValueChange?.(next);
	};

	const add = (incoming: File[]) => {
		const problems: string[] = [];
		const known = new Set(multiple ? files.map(fileKey) : []);
		const limit = multiple ? (maxFiles ?? Infinity) : 1;
		const next = multiple ? [...files] : [];
		for (const file of incoming) {
			if (known.has(fileKey(file))) continue;
			if (!isAccepted(file, accept))
				problems.push(`${file.name}: this file type is not allowed.`);
			else if (maxSize !== undefined && file.size > maxSize)
				problems.push(
					`${file.name}: larger than ${formatFileSize(maxSize)}.`,
				);
			else if (next.length >= limit)
				problems.push(
					`${file.name}: only ${limit} ${limit === 1 ? "file" : "files"} allowed.`,
				);
			else {
				next.push(file);
				known.add(fileKey(file));
			}
		}
		setRejected(problems);
		// Odrzucony plik nie zastępuje tego, który już był wybrany.
		const changed = multiple ? next.length > files.length : next.length > 0;
		if (changed) change(next);
		else syncInput(files);
	};

	const remove = (file: File) => {
		setRejected([]);
		change(files.filter((entry) => entry !== file));
		inputRef.current?.focus();
	};

	return (
		<Field
			id={id}
			label={label}
			hint={hint}
			error={error}
			className={className}
		>
			<div
				onDragOver={(event) => {
					event.preventDefault();
					if (!disabled) setDragging(true);
				}}
				onDragLeave={(event) => {
					if (
						!event.currentTarget.contains(
							event.relatedTarget as Node,
						)
					)
						setDragging(false);
				}}
				onDrop={(event) => {
					event.preventDefault();
					setDragging(false);
					if (!disabled) add(Array.from(event.dataTransfer.files));
				}}
				className={cn(
					"relative flex flex-col items-center rounded-panel border border-dashed border-border-control bg-field px-6 py-8 text-center text-foreground transition-colors",
					"has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary",
					disabled
						? "opacity-50"
						: "hover:border-foreground/50 hover:bg-foreground/8",
					error && "border-destructive-text",
					dragging && "border-solid border-primary bg-foreground/10",
				)}
			>
				{/* Przezroczysty input na całym polu: klik, klawiatura i formularz działają same. */}
				<input
					ref={inputRef}
					id={id}
					type="file"
					name={name}
					accept={accept}
					multiple={multiple}
					disabled={disabled}
					aria-label={ariaLabel}
					aria-invalid={error ? true : undefined}
					aria-describedby={
						[
							description && `${id}-description`,
							fieldMessageId(id, { hint, error }),
						]
							.filter(Boolean)
							.join(" ") || undefined
					}
					title=""
					onChange={(event) =>
						add(Array.from(event.target.files ?? []))
					}
					className={cn(
						"absolute inset-0 size-full opacity-0 file:cursor-pointer",
						disabled ? "cursor-not-allowed" : "cursor-pointer",
					)}
				/>
				<span
					aria-hidden="true"
					className="mb-3 flex size-10 items-center justify-center rounded-full border border-border bg-secondary"
				>
					<svg
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth={2}
						strokeLinecap="round"
						strokeLinejoin="round"
						className="size-4"
					>
						<path d="M12 16V4M7 9l5-5 5 5M4 20h16" />
					</svg>
				</span>
				<span className="text-sm font-medium">
					{dragging
						? "Drop to add"
						: `Drop ${multiple ? "files" : "a file"} here or click to browse`}
				</span>
				{description && (
					<span
						id={`${id}-description`}
						className="mt-1 text-xs text-muted-foreground"
					>
						{description}
					</span>
				)}
			</div>
			<div role="alert" className="text-xs text-destructive-text">
				{rejected.map((problem) => (
					<p key={problem} className="break-words">
						{problem}
					</p>
				))}
			</div>
			{files.length > 0 && (
				<ul
					aria-label="Selected files"
					className="grid grid-cols-1 gap-2"
				>
					{files.map((file) => {
						const status = getStatus?.(file);
						const uploading =
							status?.progress !== undefined &&
							status.progress < 100 &&
							!status.error;
						return (
							<li
								key={fileKey(file)}
								className="flex items-center gap-3 rounded-panel border border-border bg-surface p-2.5 text-sm text-foreground"
							>
								<FilePreview file={file} />
								<div className="min-w-0 flex-1">
									<div className="truncate font-medium">
										{file.name}
									</div>
									{uploading ? (
										<Progress
											size="sm"
											value={status.progress}
											aria-label={`Uploading ${file.name}`}
											className="mt-2"
										/>
									) : (
										<div
											className={cn(
												"text-xs",
												status?.error
													? "text-destructive-text"
													: "text-muted-foreground",
											)}
										>
											{status?.error ??
												`${formatFileSize(file.size)}${status?.progress === 100 ? ", uploaded" : ""}`}
										</div>
									)}
								</div>
								<Button
									variant="ghost"
									size="icon"
									disabled={disabled}
									aria-label={`Remove ${file.name}`}
									onClick={() => remove(file)}
									className="size-8 text-muted-foreground"
								>
									<svg
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										strokeWidth={2}
										strokeLinecap="round"
										aria-hidden="true"
									>
										<path d="M18 6 6 18M6 6l12 12" />
									</svg>
								</Button>
							</li>
						);
					})}
				</ul>
			)}
		</Field>
	);
}
