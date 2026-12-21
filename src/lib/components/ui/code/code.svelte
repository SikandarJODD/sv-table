<script lang="ts">
	import { cn } from "#lib/utils.js";
	import { codeVariants } from "./code-variants.js";
	import type { CodeRootProps } from "./types";
	import { useCode } from "./code.svelte.js";
	import { box } from "svelte-toolbelt";

	let {
		ref = $bindable(null),
		variant = "default",
		lang = "typescript",
		code,
		class: className,
		hideLines = false,
		highlight = [],
		children,
		...rest
	}: CodeRootProps = $props();

	const codeState = useCode({
		code: box.with(() => code.trimEnd()),
		hideLines: box.with(() => hideLines),
		highlight: box.with(() => highlight),
		lang: box.with(() => lang)
	});
</script>

<div {...rest} bind:this={ref} class={cn(codeVariants({ variant }), className)}>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html codeState.highlighted}
	{@render children?.()}
</div>

<style>
	:global(.dark) {
		:global(.shiki, .shiki span) {
			color: var(--shiki-dark) !important;
			font-style: var(--shiki-dark-font-style) !important;
			font-weight: var(--shiki-dark-font-weight) !important;
			text-decoration: var(--shiki-dark-text-decoration) !important;
		}
	}

	/* Shiki see: https://shiki.matsu.io/guide/dual-themes#class-based-dark-mode */
	:global(html.dark .shiki, html.dark .shiki span) {
		color: var(--shiki-dark) !important;
		font-style: var(--shiki-dark-font-style) !important;
		font-weight: var(--shiki-dark-font-weight) !important;
		text-decoration: var(--shiki-dark-text-decoration) !important;
	}

	:global(pre.shiki) {
		overflow-x: auto;
		border-radius: var(--radius);
		background-color: inherit;
		padding-block: calc(var(--spacing, 0.25rem) * 2);
		font-size: 13px;
		--code-selection-bg: rgb(253 230 138);
		--code-selection-color: rgb(146 64 14);
	}

	:global(pre.shiki:is(.dark *)) {
		background-color: inherit;
	}

	:global(html.dark pre.shiki) {
		--code-selection-bg: rgb(120 53 15 / 0.45);
		--code-selection-color: rgb(252 211 77);
	}

	:global(pre.shiki::selection),
	:global(pre.shiki *::selection) {
		background-color: var(--code-selection-bg);
		color: var(--code-selection-color);
		text-shadow: none;
	}

	:global(pre.shiki:not([data-code-overflow] *):not([data-code-overflow])) {
		overflow-y: auto;
		max-height: min(100%, 650px);
	}

	:global(pre.shiki code) {
		display: grid;
		min-width: 100%;
		border: 0;
		border-radius: 0;
		background-color: transparent;
		padding: 0;
		overflow-wrap: break-word;
		counter-reset: line;
		box-decoration-break: clone;
	}
	:global(pre.line-numbers) {
		counter-reset: step;
		counter-increment: step 0;
	}

	:global(pre.line-numbers .line::before) {
		content: counter(step);
		counter-increment: step;
		display: inline-block;
		width: 1.6rem;
		margin-right: 1.4rem;
		text-align: right;
		color: var(--muted-foreground);
	}

	:global(pre .line.line--highlighted) {
		border-left: 1px var(--tw-border-style, solid);
		border-color: var(--color-amber-400, oklch(82.8% 0.189 84.429));
		background-color: color-mix(
			in srgb,
			oklch(96.2% 0.059 95.617) 60%,
			transparent
		);
		background-color: color-mix(
			in oklab,
			var(--color-amber-100, oklch(96.2% 0.059 95.617)) 60%,
			transparent
		);
	}

	:global(pre .line.line--highlighted:is(.dark *)) {
		border-left-color: color-mix(
			in srgb,
			oklch(55.6% 0 none) 50%,
			transparent
		);
		border-left-color: color-mix(
			in oklab,
			var(--color-neutral-500, oklch(55.6% 0 none)) 50%,
			transparent
		);
		background-color: color-mix(
			in srgb,
			oklch(26.9% 0 none) 50%,
			transparent
		);
		background-color: color-mix(
			in oklab,
			var(--color-neutral-800, oklch(26.9% 0 none)) 50%,
			transparent
		);
	}

	:global(pre .line.line--highlighted span) {
		position: relative;
	}

	:global(pre .line) {
		display: inline-block;
		min-height: calc(var(--spacing, 0.25rem) * 4);
		width: 100%;
		padding-inline: calc(var(--spacing, 0.25rem) * 4);
		padding-block: calc(var(--spacing, 0.25rem) * 0.5);
	}

	:global(pre.line-numbers .line) {
		padding-inline: calc(var(--spacing, 0.25rem) * 2);
	}
</style>
