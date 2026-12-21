import { svelteDevtools } from "@sveltejs/vite-devtools-svelte";
import adapter from "@sveltejs/adapter-vercel";
import { sveltekit } from "@sveltejs/kit/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
	resolve: {
		alias: {
			$markdown: fileURLToPath(
				new URL("./src/lib/components/docs/markdown", import.meta.url)
			),
			$table: fileURLToPath(
				new URL("./src/lib/components/table", import.meta.url)
			),
			$blocks: fileURLToPath(
				new URL("./src/lib/components/blocks", import.meta.url)
			),
			$ui: fileURLToPath(
				new URL("./src/lib/components/ui", import.meta.url)
			)
		}
	},
	plugins: [
		svelteDevtools(),
		tailwindcss(),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes("node_modules")
						? undefined
						: true
			},
			// adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
			// If your environment is not supported, or you settled on a specific environment, switch out the adapter.
			// See https://svelte.dev/docs/kit/adapters for more information about adapters.
			adapter: adapter()
		})
	],
	devtools: { apply: "serve", clientAuth: true }
});
import { fileURLToPath } from "node:url";
