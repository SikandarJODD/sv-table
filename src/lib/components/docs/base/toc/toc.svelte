<script lang="ts" module>
	export type TocProps = {
		toc: Heading[];
		class?: string;
		/** Indicates whether this is a child component or root component */
		isChild?: boolean;
		mobile?: boolean;
		onNavigate?: (event: MouseEvent) => void;
	};
</script>

<script lang="ts">
	import type { Heading } from "#lib/hooks/use-toc.svelte.ts";
	import { cn } from "#lib/utils.js";
	import Self from "./toc.svelte";

	let {
		toc,
		isChild = false,
		class: className,
		mobile = false,
		onNavigate
	}: TocProps = $props();
</script>

<ul class={cn("m-0 list-none text-sm font-normal", { "pl-4": isChild })}>
	{#each toc as heading, i (i)}
		<li class="mt-0">
			<div
				class={cn(
					"text-muted-foreground",
					mobile
						? "rounded-md hover:bg-accent/60"
						: "pt-2 transition-all",
					heading.active &&
						(mobile
							? "bg-accent font-medium text-accent-foreground hover:bg-accent"
							: "text-foreground")
				)}
			>
				{#if heading.id}
					<a
						href="#{heading.id}"
						class={cn(
							"block hover:text-foreground",
							mobile &&
								"rounded-md px-2 py-1.5 focus-visible:outline-2 focus-visible:outline-ring"
						)}
						aria-current={mobile && heading.active
							? "location"
							: undefined}
						onclick={onNavigate}
					>
						{heading.label}
					</a>
				{:else}
					<span class={mobile ? "block px-2 py-1.5" : undefined}>
						{heading.label}
					</span>
				{/if}
			</div>
			{#if heading.children.length > 0}
				<Self
					class={className}
					toc={heading.children}
					isChild
					{mobile}
					{onNavigate}
				/>
			{/if}
		</li>
	{/each}
</ul>
