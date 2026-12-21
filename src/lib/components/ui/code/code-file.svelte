<script lang="ts">
	import { TypeScript } from "#lib/components/icons/index.ts";
	import {
		Svelte,
		Terminal,
		CSS,
		Markdown
	} from "#lib/components/icons/index.ts";
	import * as CodeBlock from "#lib/components/ui/code-block/index.js";
	import CollapsibleCode from "./collapsible-code.svelte";
	import type { CodeBlock as CodeFile } from "#lib/types/code.ts";
	import Button from "../button/button.svelte";
	import { untrack } from "svelte";

	type Props = {
		code: CodeFile;
	};
	let { code }: Props = $props();
	let collapsed = $state(untrack(() => code.isExpand ?? false));
</script>

<CodeBlock.Root class="bg-background">
	<div
		class="flex items-center justify-between border-b border-border/70 py-1 pr-1 pl-3"
	>
		<div class="flex items-center gap-1.5">
			{#if code.lang === "svelte"}
				<Svelte />
			{:else if code.lang === "typescript"}
				<TypeScript />
			{:else if code.lang === "css"}
				<CSS />
			{:else if code.lang === "markdown"}
				<Markdown />
			{:else if code.lang === "bash"}
				<Terminal />
			{:else}
				<Svelte />
			{/if}
			<span class="font-mono text-sm text-primary">{code.name}</span>
		</div>
		<div class="flex items-center gap-1">
			{#if code.isExpand}
				<Button
					variant="ghost"
					size="sm"
					aria-expanded={!collapsed}
						onclick={() => (collapsed = !collapsed)}
				>
					{#if collapsed}
						Expand
					{:else}
						Collapse
					{/if}
				</Button>
			{/if}
			<CodeBlock.CopyButton size="icon-sm" value={code.code} />
		</div>
	</div>
	<CollapsibleCode bind:collapsed>
		<CodeBlock.Content
			class="max-h-[500px]"
			code={code.code.trimEnd()}
			language={code.lang ?? "svelte"}
			highlight={code.highlight}
			lineNumbers={!code.hideLines}
		/>
	</CollapsibleCode>
</CodeBlock.Root>
