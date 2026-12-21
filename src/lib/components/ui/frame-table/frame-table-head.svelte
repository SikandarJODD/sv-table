<script lang="ts">
	import type { HTMLThAttributes } from "svelte/elements";
	import { cn, type WithElementRef } from "#lib/utils.js";

	let {
		ref = $bindable(null),
		class: className,
		align = "start",
		scope = "col",
		children,
		...restProps
	}: WithElementRef<Omit<HTMLThAttributes, "align">, HTMLTableCellElement> & {
		align?: "start" | "center" | "end";
	} = $props();

	const alignment = {
		start: "text-start",
		center: "text-center",
		end: "text-end"
	};
</script>

<th
	{@attach (element: HTMLTableCellElement) => {
		ref = element;
		return () => {
			ref = null;
		};
	}}
	data-slot="frame-table-head"
	{scope}
	class={cn(
		"px-3 py-2.5 align-middle font-medium whitespace-nowrap",
		alignment[align],
		className
	)}
	{...restProps}
>
	{@render children?.()}
</th>
