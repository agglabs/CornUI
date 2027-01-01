import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { props } from "./vite.props";
import { docsPages } from "./vite.pages";
import { sources } from "./vite.sources";

/** Strona cornui.dev. Bibliotekę buduje vite.config.ts. */
export default defineConfig({
	plugins: [react(), tailwindcss(), sources(), props(), docsPages()],
	build: { outDir: "site", emptyOutDir: true },
});
