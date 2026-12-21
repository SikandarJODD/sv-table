<script lang="ts">
	import type { HTMLAttributes } from "svelte/elements";
	import { cn, type WithElementRef } from "#lib/utils.js";

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithElementRef<
		HTMLAttributes<HTMLTableSectionElement>,
		HTMLTableSectionElement
	> = $props();
</script>

<tfoot
	{@attach (element: HTMLTableSectionElement) => {
		ref = element;
		return () => {
			ref = null;
		};
	}}
	data-slot="frame-table-footer"
	class={cn("font-medium", className)}
	{...restProps}
>
	{@render children?.()}
</tfoot>
