import type { RequestHandler } from "./$types";
import docs from "../docs.md?raw";
import usageCode from "../examples/column-header-usage.svelte?raw";

export const prerender = true;

const markdown = docs.replace("<!-- usage-example -->", () =>
	["```svelte", usageCode.trimEnd(), "```"].join("\n")
);

export const GET: RequestHandler = async () => {
	return new Response(markdown, {
		headers: {
			"Content-Type": "text/plain; charset=utf-8",
			"Cache-Control": "public, max-age=3600"
		}
	});
};
