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

<thead
	{@attach (element: HTMLTableSectionElement) => {
		ref = element;
		return () => {
			ref = null;
		};
	}}
	data-slot="frame-table-header"
	class={cn("text-xs text-muted-foreground", className)}
	{...restProps}
>
	{@render children?.()}
</thead>
