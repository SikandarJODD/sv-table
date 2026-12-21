<script lang="ts">
	import { goto } from "$app/navigation";
	import { page } from "$app/state";
	import { untrack } from "svelte";
	import MobileToc from "#lib/components/docs/base/toc/mobile-toc.svelte";
	import Toc from "#lib/components/docs/base/toc/toc.svelte";
	import DocsNavigation from "#lib/components/docs/layout/navigation/docs-navigation.svelte";
	import { UseToc } from "#lib/hooks/use-toc.svelte.ts";
	import { getPrevNext } from "#lib/registry/components.ts";
	import * as Sidebar from "#lib/components/ui/sidebar/index.js";
	import AppSidebar from "#lib/components/docs/layout/all-sidebar/app-sidebar.svelte";
	import ContributeCard from "#lib/components/docs/base/main/contribute-card.svelte";

	let { children } = $props();

	let toc = new UseToc();

	let navigation = $derived.by(() => {
		let { prev, next } = getPrevNext(page.url.pathname || "/docs");
		return {
			previous: prev
				? { title: prev.name, href: prev.href, desc: prev.desc }
				: null,
			next: next
				? { title: next.name, href: next.href, desc: next.desc }
				: null
		};
	});

	function isTypingTarget(target: EventTarget | null) {
		if (!(target instanceof HTMLElement)) return false;
		if (target.isContentEditable) return true;

		const interactiveSelector =
			"input, textarea, select, [contenteditable='true']";
		return target.closest(interactiveSelector) !== null;
	}

	function navigateTo(link: { href: string } | null) {
		if (!link) return;
		void goto(link.href);
	}

	function handleArrowNavigation(event: KeyboardEvent) {
		if (event.defaultPrevented) return;
		if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey)
			return;
		if (isTypingTarget(event.target)) return;

		if (event.key === "ArrowLeft" && navigation.previous) {
			event.preventDefault();
			navigateTo(navigation.previous);
		}

		if (event.key === "ArrowRight" && navigation.next) {
			event.preventDefault();
			navigateTo(navigation.next);
		}
	}
</script>

<svelte:window onkeydown={handleArrowNavigation} />

<Sidebar.Provider
	class="[--docs-sidebar-width:12rem] xl:[--docs-sidebar-width:16rem]"
	style="--sidebar-width: var(--docs-sidebar-width);"
>
	<AppSidebar />
	<div
		class="mx-auto flex max-w-7xl min-w-0 flex-1 items-start gap-4 px-4 pb-6 md:px-6 lg:gap-10 lg:px-10 xl:gap-12 xl:px-12"
	>
		<main class="max-w-4xl min-w-0 flex-1">
			{#if toc.ref && toc.current.length > 0}
				{#key page.url.pathname}
					<MobileToc toc={toc.current} article={toc.ref} />
				{/key}
			{/if}

			<div
				class="max-lg:[&_[data-toc-index]]:scroll-mt-28"
				{@attach (element) => {
					untrack(() => {
						toc.ref = element;
					});
					return () => {
						toc.ref = undefined;
					};
				}}
			>
				{@render children()}
			</div>

			<!-- Prev/Next Navigation -->
			<DocsNavigation
				previous={navigation.previous}
				next={navigation.next}
			/>
			<ContributeCard class="lg:hidden" />
		</main>

		<aside class="sticky top-20 hidden w-40 shrink-0 lg:block xl:w-56">
			<div class="max-h-[calc(100dvh-6rem)] overflow-y-auto pr-2">
				{#if toc.current.length > 0}
					<h2 class="mb-2 text-sm font-medium">On this page</h2>
					<Toc toc={toc.current} />
				{/if}
				<ContributeCard />
			</div>
		</aside>
	</div>
</Sidebar.Provider>
