import { type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { CodeBlock, type CodeFile } from "../CodeBlock";
import { DocsHeading } from "../DocsLayout";

export type ApiMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export interface ApiParam {
	name: string;
	/** Np. „string” albo „number”. */
	type: string;
	description?: ReactNode;
	required?: boolean;
}

export interface ApiEndpointProps {
	/** Co robi, np. „List devices”. */
	title: string;
	method: ApiMethod;
	/** Np. „/v1/devices/{id}”. Części w klamrach są wyróżnione. */
	path: string;
	description?: ReactNode;
	params?: ApiParam[];
	/** Zapytanie w kilku językach. */
	request?: CodeFile[];
	/** Odpowiedzi, np. „200” i „404”. */
	response?: CodeFile[];
	/** Adres nagłówka. Domyślnie z tytułu. */
	id?: string;
	headingLevel?: 2 | 3;
	className?: string;
}

/** Jeden adres API: metoda, parametry, zapytanie i odpowiedź. */
export function ApiEndpoint({
	title,
	method,
	path,
	description,
	params = [],
	request,
	response,
	id,
	headingLevel = 2,
	className,
}: ApiEndpointProps) {
	return (
		<section className={cn("@container w-full text-foreground", className)}>
			<DocsHeading level={headingLevel} id={id}>
				{title}
			</DocsHeading>
			<div className="mt-4 flex items-start gap-3 rounded-3xl border border-border bg-field py-2 pl-2 pr-4 font-mono text-[13px] leading-6">
				<span
					className={cn(
						"shrink-0 rounded-full px-2.5 text-xs leading-6 font-medium",
						method === "GET"
							? "bg-accent text-accent-foreground"
							: method === "DELETE"
								? "bg-destructive text-destructive-foreground"
								: "bg-primary text-primary-foreground",
					)}
				>
					{method}
				</span>
				<span className="min-w-0 break-all text-muted-foreground">
					{path.split(/(\{[^}]+\})/).map((part, index) => (
						<span
							key={index}
							className={cn(index % 2 === 1 && "text-foreground")}
						>
							{part}
						</span>
					))}
				</span>
			</div>
			{description && (
				<p className="mt-4 leading-7 text-pretty text-foreground/80">
					{description}
				</p>
			)}
			<div
				className={cn(
					"mt-6 grid grid-cols-[minmax(0,1fr)] gap-8",
					params.length > 0 && "@3xl:grid-cols-2",
				)}
			>
				{params.length > 0 && (
					<div>
						<div className="text-sm font-medium">Parameters</div>
						<dl className="mt-3 divide-y divide-border border-t border-border text-sm">
							{params.map((param) => (
								<div key={param.name} className="py-3">
									<dt className="flex flex-wrap items-baseline gap-x-2">
										<span className="font-mono text-[13px] break-all">
											{param.name}
										</span>
										<span className="text-muted-foreground">
											{param.type}
											{param.required && ", required"}
										</span>
									</dt>
									{param.description && (
										<dd className="mt-1 leading-6 text-pretty text-muted-foreground">
											{param.description}
										</dd>
									)}
								</div>
							))}
						</dl>
					</div>
				)}
				<div className="min-w-0 space-y-4 empty:hidden">
					{request && <CodeBlock files={request} />}
					{response && <CodeBlock files={response} maxHeight={320} />}
				</div>
			</div>
		</section>
	);
}
