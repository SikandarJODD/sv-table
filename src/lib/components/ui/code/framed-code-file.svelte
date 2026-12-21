<script lang="ts">
	import { CopyButton } from "#lib/components/chan/copy-button/index.js";
	import { TypeScript } from "#lib/components/icons/index.ts";
	import {
		Svelte,
		Terminal,
		CSS,
		Markdown
	} from "#lib/components/icons/index.ts";
	import * as CodeBlock from "#lib/components/ui/code-block/index.js";
	import CollapsibleCode from "./collapsible-code.svelte";
	import * as Frame from "#lib/components/ui/frame/index.ts";
	import type { CodeBlock as CodeFile } from "#lib/types/code.ts";
	import Button from "../button/button.svelte";
	import { untrack } from "svelte";

	type Props = {
		code: CodeFile;
	};
	let { code }: Props = $props();
	let collapsed = $state(untrack(() => code.isExpand ?? false));
</script>

<Frame.Root class="w-full rounded-xl p-0.5">
	<Frame.Header
		class="flex-row items-center justify-between gap-2 py-0 pr-1 pl-2"
	>
		<div class="flex min-w-0 items-center gap-1.5">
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
			<Frame.Title
				class="truncate font-mono text-xs font-medium text-muted-foreground"
			>
				{code.name}
			</Frame.Title>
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
			<CopyButton variant="ghost" size="icon-sm" text={code.code} />
		</div>
	</Frame.Header>
	<Frame.Panel class="overflow-hidden p-0">
		<CollapsibleCode bind:collapsed>
			<CodeBlock.Root class="rounded-none border-none bg-background">
				<CodeBlock.Content
					class="no-scrollbar max-h-[600px] scroll-fade-effect-y"
					code={code.code.trimEnd()}
					language={code.lang ?? "svelte"}
					highlight={code.highlight}
					lineNumbers={!code.hideLines}
				/>
			</CodeBlock.Root>
		</CollapsibleCode>
	</Frame.Panel>
</Frame.Root>
