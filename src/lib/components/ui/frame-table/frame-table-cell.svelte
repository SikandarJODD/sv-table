<script lang="ts">
	import type { HTMLTdAttributes } from "svelte/elements";
	import { cn, type WithElementRef } from "#lib/utils.js";

	let {
		ref = $bindable(null),
		class: className,
		align = "start",
		children,
		...restProps
	}: WithElementRef<Omit<HTMLTdAttributes, "align">, HTMLTableCellElement> & {
		align?: "start" | "center" | "end";
	} = $props();

	const alignment = {
		start: "text-start",
		center: "text-center",
		end: "text-end"
	};
</script>

<td
	{@attach (element: HTMLTableCellElement) => {
		ref = element;
		return () => {
			ref = null;
		};
	}}
	data-slot="frame-table-cell"
	class={cn(
		"px-3 py-2.5 align-middle whitespace-nowrap",
		alignment[align],
		className
	)}
	{...restProps}
>
	{@render children?.()}
</td>
