<script lang="ts">
	import { page } from "$app/state";
	import { getPrevNext } from "#lib/registry/components.ts";
	import { Button } from "#lib/components/ui/button/index.ts";
	import * as ButtonGroup from "#lib/components/ui/button-group/index.ts";
	import * as DropdownMenu from "#lib/components/ui/dropdown-menu/index.ts";
	import * as Kbd from "#lib/components/ui/kbd/index.ts";
	import * as Tooltip from "#lib/components/ui/tooltip/index.ts";
	import {
		OpenIn,
		OpenInContent,
		OpenInSeparator,
		OpenInChatGPT,
		OpenInClaude,
		OpenInScira,
		OpenInT3
	} from "#lib/components/ui/open-in-chat/index.ts";
	import { CopyMarkdown } from "#lib/components/ui/copy-markdown/index.ts";
	import MarkdownIcon from "#lib/components/icons/markdown.svelte";
	import {
		ChevronDown,
		ChevronLeft,
		ChevronRight,
		ExternalLink
	} from "@lucide/svelte";

	interface Props {
		componentName: string;
		llmsTxtUrl: string;
		class?: string;
	}

	let { componentName, llmsTxtUrl, class: className }: Props = $props();

	// Create the query for AI assistants
	let query = $derived(
		`Read ${llmsTxtUrl} and help me understand ${componentName}`
	);

	let nav = $derived.by(() => {
		return {
			isSupported: true,
			...getPrevNext(page.url.pathname || "docs")
		};
	});
</script>

<div class={["flex items-center gap-2", className].filter(Boolean).join(" ")}>
	<ButtonGroup.Root>
		<CopyMarkdown {llmsTxtUrl} />
		<OpenIn {query}>
			<DropdownMenu.Trigger>
				{#snippet child({ props })}
					<Button
						{...props}
						variant="secondary"
						size="sm"
						class="px-2"
					>
						<ChevronDown class="size-4" />
					</Button>
				{/snippet}
			</DropdownMenu.Trigger>
			<OpenInContent align="end">
				<OpenInChatGPT />
				<OpenInClaude />
				<OpenInScira />
				<!-- <OpenInT3 /> -->
				<OpenInSeparator />
				<DropdownMenu.Item class="cursor-pointer gap-2">
					{#snippet child({ props })}
						<a
							href={llmsTxtUrl}
							target="_blank"
							rel="noopener"
							{...props}
						>
							<MarkdownIcon class="size-4" />
							<span class="flex-1">View as Markdown</span>
							<!-- <ExternalLink class="size-4" /> -->
						</a>
					{/snippet}
				</DropdownMenu.Item>
			</OpenInContent>
		</OpenIn>
	</ButtonGroup.Root>

	{#if nav.isSupported}
		<div class="ml-auto flex items-center gap-1">
			<Tooltip.Provider delayDuration={0}>
				{#if nav.prev}
					<Tooltip.Root>
						<Tooltip.Trigger>
							{#snippet child({ props })}
								<Button
									{...props}
									href={nav.prev?.href}
									variant="secondary"
									size="icon-sm"
									aria-label={`Previous page: ${nav.prev?.name}`}
								>
									<ChevronLeft class="size-4" />
								</Button>
							{/snippet}
						</Tooltip.Trigger>
						<Tooltip.Content
							side="bottom"
							class="min-w-30 flex-col space-y-1 px-2! pt-1.5!"
						>
							<div class="text-sm font-medium">
								{nav.prev?.name}
							</div>
							<div
								class="flex items-center gap-2 text-xs text-background/80"
							>
								<span>Press</span>
								<Kbd.Root>&larr;</Kbd.Root>
							</div>
						</Tooltip.Content>
					</Tooltip.Root>
				{:else}
					<Button
						variant="secondary"
						size="icon-sm"
						disabled
						aria-label="Previous page unavailable"
					>
						<ChevronLeft class="size-4" />
					</Button>
				{/if}

				{#if nav.next}
					<Tooltip.Root>
						<Tooltip.Trigger>
							{#snippet child({ props })}
								<Button
									{...props}
									href={nav.next?.href}
									variant="secondary"
									size="icon-sm"
									aria-label={`Next page: ${nav.next?.name}`}
								>
									<ChevronRight class="size-4" />
								</Button>
							{/snippet}
						</Tooltip.Trigger>
						<Tooltip.Content
							side="bottom"
							class="min-w-32 flex-col space-y-1 px-2! pt-1.5!"
						>
							<div class="text-sm font-medium">
								{nav.next?.name}
							</div>
							<div
								class="flex items-center gap-2 text-xs text-background/80"
							>
								<span>Press</span>
								<Kbd.Root>&rarr;</Kbd.Root>
							</div>
						</Tooltip.Content>
					</Tooltip.Root>
				{:else}
					<Button
						variant="secondary"
						size="icon-sm"
						disabled
						aria-label="Next page unavailable"
					>
						<ChevronRight class="size-4" />
					</Button>
				{/if}
			</Tooltip.Provider>
		</div>
	{/if}
</div>
