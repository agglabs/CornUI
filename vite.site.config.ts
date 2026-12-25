import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/** Strona cornui.dev. Bibliotekę buduje vite.config.ts. */
export default defineConfig({
	plugins: [react(), tailwindcss()],
	// Adresy względne działają na własnej domenie i pod github.io.
	base: "./",
	build: { outDir: "site", emptyOutDir: true },
});
