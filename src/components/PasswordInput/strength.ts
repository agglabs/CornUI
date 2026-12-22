/** 0 to puste pole, 1 słabe, 2 średnie, 3 silne. */
export type PasswordStrength = 0 | 1 | 2 | 3;

/** Najczęstsze słowa z haseł. Nie dodają siły, więc są pomijane. */
const common =
	/password|passw0rd|qwertyuiop|qwerty|asdfgh|zxcvbn|letmein|welcome|admin|login|iloveyou|dragon|monkey|football|haslo|hasło|polska/gi;

/** „abcd” i „4321” liczą się jak jeden znak. */
function withoutSequences(text: string): string {
	let result = "";
	for (let i = 0; i < text.length; i++) {
		const step = text.charCodeAt(i) - text.charCodeAt(i - 1);
		const before = text.charCodeAt(i - 1) - text.charCodeAt(i - 2);
		if (Math.abs(step) === 1 && step === before) continue;
		result += text[i];
	}
	return result;
}

/**
 * Szacuje siłę hasła z długości i różnorodności znaków. To podpowiedź dla użytkownika,
 * a nie zabezpieczenie: wymagania i wycieki haseł sprawdza serwer.
 */
export function getPasswordStrength(password: string): PasswordStrength {
	if (!password) return 0;
	const core = withoutSequences(password.replace(common, "")).replace(
		/(.+?)\1+/g,
		"$1",
	);
	const pool =
		(/[a-z]/.test(core) ? 26 : 0) +
		(/[A-Z]/.test(core) ? 26 : 0) +
		(/\d/.test(core) ? 10 : 0) +
		(/[^a-zA-Z\d]/.test(core) ? 32 : 0);
	const bits = core.length * Math.log2(Math.max(1, pool));
	if (password.length < 8 || bits < 45) return 1;
	return bits < 70 ? 2 : 3;
}
