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

<tbody
	{@attach (element: HTMLTableSectionElement) => {
		ref = element;
		return () => {
			ref = null;
		};
	}}
	data-slot="frame-table-body"
	class={cn(
		"relative text-card-foreground before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-xl before:bg-card before:shadow-xs before:ring-1 before:ring-border [&:not(:has(>tr))]:before:hidden",
		"[&>tr:not(:last-child)>*]:border-b [&>tr:not(:last-child)>*]:border-border",
		"[&>tr:first-child>:first-child]:rounded-ss-xl [&>tr:first-child>:last-child]:rounded-se-xl [&>tr:last-child>:first-child]:rounded-es-xl [&>tr:last-child>:last-child]:rounded-ee-xl",
		"[&>tr:is([data-selected],[data-state=selected])>*]:bg-muted [@media(hover:hover)]:[&>tr:where(:hover)>*]:bg-muted/60",
		className
	)}
	{...restProps}
>
	{@render children?.()}
</tbody>
