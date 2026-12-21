<script lang="ts">
	import type { HTMLAttributes } from "svelte/elements";
	import { cn, type WithElementRef } from "#lib/utils.js";

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithElementRef<
		HTMLAttributes<HTMLTableCaptionElement>,
		HTMLTableCaptionElement
	> = $props();
</script>

<caption
	{@attach (element: HTMLTableCaptionElement) => {
		ref = element;
		return () => {
			ref = null;
		};
	}}
	data-slot="frame-table-caption"
	class={cn(
		"px-3 pt-4 pb-2 text-start text-xs text-muted-foreground",
		className
	)}
	{...restProps}
>
	{@render children?.()}
</caption>
