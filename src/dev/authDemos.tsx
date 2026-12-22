import { useState } from "react";
import { Button } from "../components/Button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "../components/Card";
import { CodeInput } from "../components/CodeInput";
import { Input } from "../components/Input";
import { PasswordInput } from "../components/PasswordInput";
import { Separator } from "../components/Separator";
import { SsoButton, type SsoProvider } from "../components/SsoButton";
import { toast } from "../components/Toast";

const providers: SsoProvider[] = [
	"one",
	"google",
	"microsoft",
	"apple",
	"github",
	"passkey",
];
/** Na jednym ekranie wystarczą najwyżej cztery. */
const loginProviders: SsoProvider[] = ["one", "google", "microsoft", "passkey"];

export function SsoButtonDemo() {
	const [loading, setLoading] = useState<SsoProvider>();

	// Udawane logowanie. W aplikacji tu zaczyna się przekierowanie do dostawcy.
	const signIn = (provider: SsoProvider) => {
		setLoading(provider);
		setTimeout(() => {
			setLoading(undefined);
			toast("This is only a demo");
		}, 1500);
	};

	return (
		<div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
			<Card className="w-full max-w-md">
				<CardHeader>
					<CardTitle>Sign in</CardTitle>
					<CardDescription>
						Choose how you want to continue.
					</CardDescription>
				</CardHeader>
				<CardContent className="grid gap-5">
					<div className="grid gap-3">
						{loginProviders.map((provider) => (
							<SsoButton
								key={provider}
								provider={provider}
								fullWidth
								loading={loading === provider}
								disabled={loading !== undefined}
								onClick={() => signIn(provider)}
							/>
						))}
					</div>
					<Separator>or</Separator>
					<form
						className="grid gap-4"
						onSubmit={(event) => {
							event.preventDefault();
							toast("This is only a demo");
						}}
					>
						<Input
							label="Email"
							type="email"
							autoComplete="email"
							placeholder="you@example.com"
						/>
						<Button type="submit" fullWidth>
							Continue with email
						</Button>
					</form>
				</CardContent>
			</Card>
			<div className="grid gap-6">
				{(["outline", "secondary", "primary"] as const).map(
					(variant) => (
						<div key={variant}>
							<p className="mb-3 text-sm text-muted-foreground">
								Variant {variant}
							</p>
							<div className="flex flex-wrap gap-3">
								{providers.map((provider) => (
									<SsoButton
										key={provider}
										provider={provider}
										variant={variant}
									/>
								))}
							</div>
						</div>
					),
				)}
				<div>
					<p className="mb-3 text-sm text-muted-foreground">
						Sizes sm and lg, logo only, disabled
					</p>
					<div className="flex flex-wrap items-center gap-3">
						<SsoButton provider="one" size="sm" />
						<SsoButton provider="google" size="lg" />
						{providers.map((provider) => (
							<SsoButton
								key={provider}
								provider={provider}
								size="icon"
							/>
						))}
						<SsoButton provider="one" disabled />
					</div>
				</div>
			</div>
		</div>
	);
}

/** Drugi krok logowania. Gdy ktoś nie ma przy sobie passkey, wpisuje kod odzyskiwania. */
function TwoStepCard() {
	const [recovery, setRecovery] = useState(false);
	const [code, setCode] = useState("");
	const [error, setError] = useState<string>();
	const expected = recovery ? "A7K2M9QX" : "123456";

	const check = (value: string) => {
		if (value === expected) {
			setError(undefined);
			toast("Signed in");
		} else setError("This code is not correct. Try again.");
	};

	return (
		<Card className="w-full max-w-md">
			<CardHeader>
				<CardTitle>
					{recovery ? "Use a recovery code" : "Enter your code"}
				</CardTitle>
				<CardDescription>
					{recovery
						? "No access to your passkey? Enter one of the 8-character codes you saved."
						: "Enter the 6-digit code from your authenticator app."}
				</CardDescription>
			</CardHeader>
			<CardContent>
				<form
					className="grid gap-5"
					onSubmit={(event) => {
						event.preventDefault();
						check(code);
					}}
				>
					<CodeInput
						key={String(recovery)}
						label={recovery ? "Recovery code" : "Code"}
						length={expected.length}
						characters={recovery ? "alphanumeric" : "digits"}
						autoComplete={recovery ? "off" : "one-time-code"}
						hint={`In this demo the code is ${expected}.`}
						error={error}
						value={code}
						onValueChange={(next) => {
							setCode(next);
							setError(undefined);
						}}
						onComplete={check}
					/>
					<Button
						type="submit"
						fullWidth
						disabled={code.length < expected.length}
					>
						Continue
					</Button>
					<Button
						variant="ghost"
						fullWidth
						onClick={() => {
							setRecovery(!recovery);
							setCode("");
							setError(undefined);
						}}
					>
						{recovery
							? "Use the authenticator app"
							: "Use a recovery code"}
					</Button>
				</form>
			</CardContent>
		</Card>
	);
}

export function CodeInputDemo() {
	return (
		<div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
			<TwoStepCard />
			<div className="grid grid-cols-1 gap-6">
				<CodeInput label="6 digits" defaultValue="4821" />
				<CodeInput
					label="8 letters and digits, recovery code"
					length={8}
					characters="alphanumeric"
					defaultValue="W4MB"
					autoComplete="off"
				/>
				<CodeInput
					label="With an error"
					defaultValue="482193"
					error="This code has expired."
				/>
				<CodeInput label="Size sm" size="sm" />
				<CodeInput label="Size lg" size="lg" />
				<CodeInput label="Disabled" disabled />
			</div>
		</div>
	);
}

export function PasswordInputDemo() {
	return (
		<div className="grid max-w-3xl grid-cols-1 items-start gap-x-6 gap-y-8 sm:grid-cols-2">
			<PasswordInput
				label="New password"
				hint="Use at least 8 characters. Longer is better."
				showStrength
			/>
			<PasswordInput label="Password" placeholder="For signing in" />
			<PasswordInput
				label="Weak"
				showStrength
				defaultValue="Password123"
			/>
			<PasswordInput label="Fair" showStrength defaultValue="kR7!mz2Q" />
			<PasswordInput
				label="Strong"
				showStrength
				defaultValue="river-Copper-49-lamp"
			/>
			<PasswordInput
				label="With an error"
				defaultValue="wrong"
				error="The password is not correct."
			/>
			<PasswordInput label="Size sm" size="sm" />
			<PasswordInput label="Size lg" size="lg" />
		</div>
	);
}
