<script lang="ts">
	import { Button } from "#lib/components/ui/button/index.ts";
	import { createScroll } from "#lib/hooks/use-scroll.svelte.ts";
	import Logo from "#lib/svg/logo.svelte";
	import { cn } from "#lib/utils.ts";
	import DesktopNav from "./desktop-nav.svelte";
	import MobileNav from "./mobile-nav-new.svelte";
	import {
		GitHubButton,
		getStars
	} from "#lib/components/ui/github-button/index.ts";
	import { onMount } from "svelte";
	import { X } from "#lib/svg/index.ts";
	import { LightSwitch } from "#lib/components/ui/light-switch/index.ts";
	import { github_repo } from "#lib/config/repo.ts";
	import { page } from "$app/state";
	import SearchNavigation from "#lib/components/docs/layout/navigation/search-navigation.svelte";

	let scroll = createScroll(50);
	let isComponentorDocsPage = $derived.by(() => {
		let path = page.url.pathname;
		return (
			path.startsWith("/components") ||
			path.startsWith("/docs") ||
			path.startsWith("/blocks")
		);
	});
	let stars = $state(0);
	const repo = { owner: github_repo.owner, repo: github_repo.name };
	onMount(async () => {
		stars = await getStars({ ...repo, fallback: 0 });
	});
</script>

<header
	class={cn(
		"sticky top-0 z-50 w-full border-b border-transparent",
		scroll.scrolled &&
			"border-border bg-background/60 backdrop-blur-sm supports-backdrop-filter:bg-background/50",
		isComponentorDocsPage &&
			"border-border bg-background/60 backdrop-blur-sm supports-backdrop-filter:bg-background/50"
	)}
>
	<nav
		class="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-4"
	>
		<div class="flex items-center gap-5">
			<a
				class="rounded-sm bg-muted/20 p-1.5 hover:bg-muted dark:hover:bg-muted/50"
				href="/"
			>
				<Logo />
			</a>
			<DesktopNav />
		</div>
		<div class="hidden items-center gap-1 md:flex">
			<SearchNavigation />
			<Button
				variant="ghost"
				size="icon"
				target="_blank"
				href="https://x.com/Sikandar_Bhide"
				rel="noopener noreferrer"
			>
				<X />
			</Button>
			<GitHubButton {repo} {stars} />
			<LightSwitch />
		</div>
		<MobileNav />
	</nav>
</header>
