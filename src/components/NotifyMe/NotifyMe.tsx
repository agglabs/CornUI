import { useState, type FormEvent, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Button } from "../Button";
import { Icon } from "../Icon";
import { Input } from "../Input";

export interface NotifyMeProps {
	title?: ReactNode;
	/** Do czego użyjesz adresu. */
	description?: ReactNode;
	/** Zapisuje adres. Odrzucona obietnica pokazuje błąd i zostawia adres w polu. */
	onSubmit: (email: string) => void | Promise<void>;
	/** Tekst po zapisaniu. */
	done?: ReactNode;
	className?: string;
}

/** Adres e-mail na wiadomość, że produkt wrócił do sprzedaży. */
export function NotifyMe({
	title = "Tell me when it is back",
	description = "One email when you can buy it again. Nothing else.",
	onSubmit,
	done = "Done. We will email you when it is back.",
	className,
}: NotifyMeProps) {
	const [email, setEmail] = useState("");
	const [error, setError] = useState<string>();
	const [state, setState] = useState<"idle" | "saving" | "done">("idle");

	const submit = async (event: FormEvent) => {
		event.preventDefault();
		if (state === "saving") return;
		const address = email.trim();
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) {
			setError("Enter a full email address, like anna@example.com.");
			return;
		}
		setState("saving");
		setError(undefined);
		try {
			await onSubmit(address);
			setState("done");
		} catch {
			setError("Could not save it. Try again.");
			setState("idle");
		}
	};

	return (
		<div
			className={cn(
				"@container w-full rounded-panel border border-border bg-surface p-6 text-foreground",
				className,
			)}
		>
			<div role="status">
				{state === "done" && (
					<p className="flex items-start gap-3 text-sm">
						<Icon name="check-circle" className="size-5 shrink-0" />
						{done}
					</p>
				)}
			</div>
			{state !== "done" && (
				<form noValidate onSubmit={submit}>
					<p className="font-medium">{title}</p>
					{description && (
						<p className="mt-1 text-sm text-muted-foreground">
							{description}
						</p>
					)}
					<div className="mt-5 flex flex-col gap-2 @sm:flex-row @sm:items-start">
						<Input
							type="email"
							name="email"
							autoComplete="email"
							aria-label="Email"
							placeholder="Email"
							value={email}
							error={error}
							onChange={(event) => {
								setEmail(event.target.value);
								setError(undefined);
							}}
							className="min-w-0 flex-1"
						/>
						<Button type="submit" loading={state === "saving"}>
							Notify me
						</Button>
					</div>
				</form>
			)}
		</div>
	);
}
