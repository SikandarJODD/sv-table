<script lang="ts">
	import { useHighlightedCode } from "#lib/hooks/use-highlighted-code.svelte.js";
	import { cn, type WithElementRef } from "#lib/utils.js";
	import CodeBlockLine from "./code-block-line.svelte";
	import type { HTMLAttributes } from "svelte/elements";

	let {
		ref = $bindable(null),
		class: className,
		style,
		code,
		language,
		highlight = [],
		wrap = false,
		lineNumbers = false,
		startLine = 1,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLPreElement>> & {
		/** Source text to render. */
		code?: string;
		language?: string;
		/** One-based line numbers and inclusive ranges. */
		highlight?: (number | [number, number])[];
		wrap?: boolean;
		lineNumbers?: boolean;
		startLine?: number;
	} = $props();

	const highlighted = useHighlightedCode(
		() => code ?? "",
		() => (code === undefined ? "" : (language ?? ""))
	);

	const lines = $derived.by(() => {
		if (code === undefined) return null;
		if (language) return highlighted.current;

		return lineNumbers || highlight.length
			? code.replace(/\n$/, "").split("\n")
			: null;
	});

	function isHighlighted(line: number) {
		return highlight.some((range) =>
			typeof range === "number"
				? line === range
				: line >= range[0] && line <= range[1]
		);
	}
</script>

{#snippet content()}
	<code
		data-slot="code-block-code"
		class="grid min-h-lh min-w-max content-start in-data-numbered:grid-cols-[auto_1fr] in-data-wrap:min-w-0"
	>
		{#if lines}
			{#each lines as line, index (index)}
				<CodeBlockLine
					code={line}
					variant={isHighlighted(startLine + index)
						? "highlighted"
						: "default"}
				/>
			{/each}
		{:else if code !== undefined}
			{code}
		{:else}
			{@render children?.()}
		{/if}
	</code>
{/snippet}

<!-- Whitespace inside a <pre> is rendered, so its content is a snippet defined outside it, where Svelte trims whitespace as usual. -->
<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<pre
	bind:this={ref}
	data-slot="code-block-content"
	data-wrap={wrap || undefined}
	data-numbered={lineNumbers || undefined}
	dir="ltr"
	tabindex={0}
	style="counter-reset: line {startLine - 1};{style ?? ''}"
	class={cn(
		"min-h-0 min-w-0 scroll-fade-x scrollbar-thin overflow-auto px-4 py-4 text-start font-mono leading-relaxed outline-none group-has-data-[slot=code-block-footer]/code-block:pb-2 group-has-data-[slot=code-block-header]/code-block:pt-2 group-data-[size=sm]/code-block:px-3 group-data-[size=sm]/code-block:py-3 group-data-[size=sm]/code-block:group-has-data-[slot=code-block-header]/code-block:pt-1.5 data-wrap:scroll-fade-y data-wrap:wrap-break-word data-wrap:whitespace-pre-wrap",
		className
	)}
	{...restProps}>{@render content()}</pre>
