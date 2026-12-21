<script lang="ts">
	import type { HTMLAttributes } from "svelte/elements";
	import type { WithElementRef } from "#lib/utils.js";

	let {
		ref = $bindable(null),
		selected,
		children,
		...restProps
	}: WithElementRef<
		HTMLAttributes<HTMLTableRowElement>,
		HTMLTableRowElement
	> & {
		selected?: boolean;
	} = $props();
</script>

<tr
	{@attach (element: HTMLTableRowElement) => {
		ref = element;
		return () => {
			ref = null;
		};
	}}
	data-slot="frame-table-row"
	data-selected={selected || undefined}
	{...restProps}
>
	{@render children?.()}
</tr>
