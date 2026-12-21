<script lang="ts">
	import type { HTMLTableAttributes } from "svelte/elements";
	import { cn, type WithElementRef } from "#lib/utils.js";

	let {
		ref = $bindable(null),
		class: className,
		containerClass,
		children,
		...restProps
	}: WithElementRef<HTMLTableAttributes, HTMLTableElement> & {
		containerClass?: HTMLTableAttributes["class"];
	} = $props();
</script>

<div
	data-slot="frame-table-container"
	class={cn(
		"relative w-full overflow-x-auto rounded-2xl bg-muted/72 p-1",
		containerClass
	)}
>
	<table
		{@attach (element: HTMLTableElement) => {
			ref = element;
			return () => {
				ref = null;
			};
		}}
		data-slot="frame-table"
		class={cn(
			"isolate w-full caption-bottom border-separate border-spacing-0 text-sm tabular-nums",
			className
		)}
		{...restProps}
	>
		{@render children?.()}
	</table>
</div>
