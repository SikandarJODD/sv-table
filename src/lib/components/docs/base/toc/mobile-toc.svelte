<script lang="ts">
	import ChevronDownIcon from "@lucide/svelte/icons/chevron-down";
	import { useMotionValueEvent, useScroll } from "motion-sv";
	import { cubicOut } from "svelte/easing";
	import { prefersReducedMotion, Tween } from "svelte/motion";
	import * as Collapsible from "#lib/components/ui/collapsible/index.js";
	import type { Heading } from "#lib/hooks/use-toc.svelte.ts";
	import Toc from "./toc.svelte";

	let { toc, article }: { toc: Heading[]; article: HTMLElement } = $props();
	let open = $state(false);
	let title = $derived(findActiveLabel(toc) || "On this page");

	const { scrollYProgress } = useScroll(() => ({
		target: article,
		offset: ["start end", "end end"]
	}));
	const progress = new Tween(0, { duration: 120, easing: cubicOut });

	useMotionValueEvent(scrollYProgress, "change", (value) => {
		void progress.set(
			value,
			prefersReducedMotion.current ? { duration: 0 } : undefined
		);
	});

	function findActiveLabel(headings: Heading[]): string | undefined {
		for (const heading of headings) {
			if (heading.active) return heading.label;
			const label = findActiveLabel(heading.children);
			if (label) return label;
		}
	}

	function closeOnNavigate(event: MouseEvent) {
		if (
			event.defaultPrevented ||
			event.metaKey ||
			event.ctrlKey ||
			event.shiftKey ||
			event.altKey
		)
			return;
		open = false;
	}
</script>

<Collapsible.Root
	bind:open
	class="sticky top-[calc(3.5rem+1px)] z-30 mb-4 bg-background lg:hidden"
>
	<Collapsible.Trigger
		aria-label={title === "On this page" ? title : `On this page: ${title}`}
		class="flex min-h-10 w-full cursor-pointer items-center gap-2.5 rounded-md px-2 py-1.5 text-left text-sm font-medium text-foreground outline-none hover:bg-accent/60 focus-visible:ring-2 focus-visible:ring-ring"
	>
		<svg
			aria-hidden="true"
			viewBox="0 0 20 20"
			class="size-[18px] shrink-0 -rotate-90 fill-none"
			stroke-width="2"
		>
			<circle cx="10" cy="10" r="8" class="stroke-muted-foreground/25" />
			<circle
				cx="10"
				cy="10"
				r="8"
				pathLength="1"
				stroke-linecap="round"
				stroke-dasharray="1"
				stroke-dashoffset={1 - progress.current}
				class="stroke-foreground/70 dark:stroke-foreground/80"
			/>
		</svg>
		<span class="min-w-0 flex-1 truncate">{title}</span>
		<ChevronDownIcon
			class="size-4 shrink-0 text-muted-foreground motion-safe:transition-transform {open
				? 'rotate-180'
				: ''}"
		/>
	</Collapsible.Trigger>
	<Collapsible.Content
		class="absolute inset-x-0 top-full overflow-hidden bg-background motion-safe:data-[state=closed]:animate-collapsible-up motion-safe:data-[state=open]:animate-collapsible-down"
	>
		<nav
			aria-label="On this page"
			class="max-h-[calc(100dvh-7rem)] overflow-y-auto overscroll-contain py-1"
		>
			<Toc {toc} mobile onNavigate={closeOnNavigate} />
		</nav>
	</Collapsible.Content>
</Collapsible.Root>
