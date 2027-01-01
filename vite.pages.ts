import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { createServer, type Plugin } from "vite";

const SITE = "https://cornui.dev";

const escape = (text: string) =>
	text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/**
 * Osobny plik HTML dla każdej strony dokumentacji, z jej tytułem i opisem.
 * Bez tego GitHub Pages odpowiada na `/docs/button` błędem 404.
 */
export function docsPages(): Plugin {
	let folder = "";
	return {
		name: "cornui-pages",
		apply: "build",
		configResolved(config) {
			folder = join(config.root, config.build.outDir);
		},
		async closeBundle() {
			const server = await createServer({
				configFile: join(import.meta.dirname, "vite.config.ts"),
				server: { middlewareMode: true, ws: false },
				appType: "custom",
				logLevel: "error",
				optimizeDeps: { noDiscovery: true },
			});
			let pages: { id: string; name: string; description: string }[];
			try {
				({ pages } = (await server.ssrLoadModule(
					"/src/dev/pages.tsx",
				)) as { pages: typeof pages });
			} finally {
				await server.close();
			}

			const index = readFileSync(join(folder, "index.html"), "utf8");
			const write = (path: string, title: string, text: string) =>
				writeFileSync(
					join(folder, `${path}.html`),
					index
						.replace(
							/<title>.*<\/title>/,
							`<title>${escape(title)}</title>`,
						)
						.replace(
							/(<meta\s+name="description"\s+content=")[^"]*/,
							(_, start) => start + escape(text),
						)
						.replace(
							/(<meta\s+property="og:title"\s+content=")[^"]*/,
							(_, start) => start + escape(title),
						)
						.replace(
							/(<meta\s+property="og:description"\s+content=")[^"]*/,
							(_, start) => start + escape(text),
						)
						.replace(
							/(<meta\s+property="og:url"\s+content=")[^"]*/,
							(_, start) => `${start}${SITE}/${path}`,
						),
				);
			mkdirSync(join(folder, "docs"), { recursive: true });
			for (const { id, name, description } of pages)
				write(`docs/${id}`, `${name} — cornUI`, description);
			// Nieznany adres pokazuje wprowadzenie.
			writeFileSync(join(folder, "404.html"), index);
			writeFileSync(
				join(folder, "sitemap.txt"),
				[SITE, ...pages.map(({ id }) => `${SITE}/docs/${id}`)].join(
					"\n",
				),
			);
		},
	};
}
