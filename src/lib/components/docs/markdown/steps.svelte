<script lang="ts">
	import { cn } from "#lib/utils.ts";
	import type { Snippet } from "svelte";
	import type { ClassValue } from "svelte/elements";

	type StepProps = {
		class?: ClassValue;
		children?: Snippet;
	};
	let { class: className, children }: StepProps = $props();
</script>

<div
	class={cn(
		"relative mb-12 ml-4 border-l border-border [counter-reset:step]",
		className
	)}
>
	{@render children?.()}
</div>
