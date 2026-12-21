<script lang="ts">
	import Button from "#lib/components/ui/extra/button.svelte";
	import type { HTMLAttributes } from "svelte/elements";
	import { cn } from "#lib/utils.js";

	let {
		collapsed = $bindable(true),
		class: className,
		children,
		...props
	}: HTMLAttributes<HTMLDivElement> & { collapsed?: boolean } = $props();
</script>

<div
	{...props}
	data-code-overflow
	data-collapsed={collapsed}
	class={cn(
		"relative overflow-y-hidden data-[collapsed=true]:max-h-75",
		className
	)}
>
	{@render children?.()}
	{#if collapsed}
		<div
			class="pointer-events-none absolute inset-0 z-10 bg-linear-to-t from-background to-transparent"
			aria-hidden="true"
		></div>
		<Button
			variant="secondary"
			size="sm"
			class="absolute bottom-2 left-1/2 z-20 w-fit -translate-x-1/2"
			onclick={() => (collapsed = false)}
		>
			Expand
		</Button>
	{/if}
</div>
