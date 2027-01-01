import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import dts from "vite-plugin-dts";
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { props } from "./vite.props";
import { sources } from "./vite.sources";

const fromRoot = (path: string) => resolve(import.meta.dirname, path);

export default defineConfig({
	plugins: [
		react(),
		tailwindcss(),
		// Tylko podgląd: biblioteka nie zawiera kodu przykładów.
		{ ...sources(), apply: "serve" },
		{ ...props(), apply: "serve" },
		dts({ include: ["src"], exclude: ["src/dev"], rollupTypes: false }),
		{
			// Arkusz dla aplikacji z Tailwindem: same tokeny i wskazanie, gdzie szukać klas.
			name: "cornui-theme",
			apply: "build",
			closeBundle() {
				writeFileSync(
					fromRoot("dist/theme.css"),
					`@source "./cornui.js";\n\n${readFileSync(fromRoot("src/theme.css"), "utf8")}`,
				);
			},
		},
	],
	build: {
		lib: {
			entry: fromRoot("src/index.ts"),
			formats: ["es", "cjs"],
			fileName: (format) => `cornui.${format === "es" ? "js" : "cjs"}`,
		},
		rollupOptions: {
			external: ["react", "react-dom", "react/jsx-runtime"],
		},
		cssCodeSplit: false,
	},
});
