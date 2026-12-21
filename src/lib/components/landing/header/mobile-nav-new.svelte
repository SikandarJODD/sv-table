<script lang="ts">
	import { Button } from "#lib/components/ui/button/index.ts";
	import { Badge } from "#lib/components/ui/spell/badge/index.ts";
	import { ScrollFadeEffect } from "#lib/components/ui/scroll-area/index.ts";
	import { LightSwitch } from "#lib/components/ui/light-switch/index.ts";
	import { Portal, PortalBackdrop } from "#lib/components/ui/portal/index.ts";
	import { blocks } from "#lib/components/blocks/blocks.ts";
	import { github_repo } from "#lib/config/repo.ts";
	import { components } from "#lib/registry/components.ts";
	import Github from "#lib/svg/github.svelte";
	import X from "#lib/svg/x.svelte";
	import { cn } from "#lib/utils.ts";
	import ArrowUpRightIcon from "@lucide/svelte/icons/arrow-up-right";
	import MenuIcon from "@lucide/svelte/icons/menu";
	import XIcon from "@lucide/svelte/icons/x";

	const otherProjects = [
		{
			name: "Svelte Animations",
			href: "https://sv-animations.vercel.app/"
		},
		{
			name: "Svelte Marketing Blocks",
			href: "https://sv-blocks.vercel.app/"
		},
		{
			name: "Svelte Quality Marketing Blocks",
			href: "https://sv-efferd.pages.dev/"
		},
		{
			name: "Svelte AI Elements",
			href: "https://svelte-ai-elements.vercel.app/"
		},
		{
			name: "Svelte QBlocks",
			href: "https://sv-particles.vercel.app/"
		},
		{
			name: "Svelte Globe Examples",
			href: "https://sv-globe.vercel.app/"
		},
		{
			name: "Svelte Dot Matrix Loaders",
			href: "https://sv-matrix.vercel.app/"
		},
		{
			name: "Svelte Agentation",
			href: "https://sv-agentation.com/"
		}
	];

	let open = $state(false);

	const linkClass =
		"rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
</script>

<div class="flex items-center gap-1 md:hidden">
	<LightSwitch />
	<Button
		aria-controls="mobile-menu"
		aria-expanded={open}
		aria-label="Toggle menu"
		class="md:hidden"
		onclick={() => (open = !open)}
		size="icon-sm"
		variant="secondary"
	>
		<div
			class={cn(
				"transition-all",
				open ? "scale-100 opacity-100" : "scale-0 opacity-0"
			)}
		>
			<XIcon />
		</div>
		<div
			class={cn(
				"absolute transition-all",
				open ? "scale-0 opacity-0" : "scale-100 opacity-100"
			)}
		>
			<MenuIcon />
		</div>
	</Button>

	{#if open}
		<Portal class="top-10">
			<PortalBackdrop
				class="bg-background! backdrop-blur-none duration-200"
			/>
			<div
				id="mobile-menu"
				class={cn(
					"flex size-full min-h-0 flex-col p-4"
					// "ease-out data-[slot=open]:animate-in data-[slot=open]:zoom-in-97"
				)}
				data-slot={open ? "open" : "closed"}
			>
				<ScrollFadeEffect class="no-scrollbar min-h-0 flex-1">
					<nav class="flex flex-col gap-1 pb-4">
						<a
							class={linkClass}
							href="/"
							onclick={() => (open = false)}
						>
							Home
						</a>

						<div class="flex flex-col gap-1">
							<a
								class={linkClass}
								href={components[0].href}
								onclick={() => (open = false)}
							>
								Components
							</a>

							<div class="flex flex-col pl-4">
								{#each components as component (component.id)}
									<a
										class="rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
										href={component.href}
										onclick={() => (open = false)}
									>
										{component.name}
									</a>
								{/each}
							</div>
						</div>

						<div class="flex flex-col gap-1">
							<a
								class={linkClass}
								href="/blocks"
								onclick={() => (open = false)}
							>
								Blocks
							</a>

							<div class="flex flex-col pl-4">
								{#each blocks as block (block.name)}
									<a
										class="rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
										href={block.url}
										onclick={() => (open = false)}
									>
										{block.name}
									</a>
								{/each}
							</div>
						</div>

						<div
							class="mt-2 flex flex-col gap-1 border-t border-dashed pt-2"
						>
							<div
								class="flex items-center justify-between gap-3 px-3 py-2"
							>
								<p class="text-sm font-semibold">
									Other Projects
								</p>
								<Badge variant="emerald" class="rounded-full">
									Open Source
								</Badge>
							</div>

							<div class="flex flex-col pl-4">
								{#each otherProjects as project (project.href)}
									<a
										class="flex items-center justify-between gap-3 rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
										href={project.href}
										target="_blank"
										rel="noopener noreferrer"
										onclick={() => (open = false)}
									>
										<span>{project.name}</span>
										<ArrowUpRightIcon
											class="size-3.5 shrink-0"
										/>
									</a>
								{/each}
							</div>
						</div>

						<a
							class={linkClass}
							href="/sponsors"
							onclick={() => (open = false)}
						>
							Sponsors
						</a>
					</nav>
				</ScrollFadeEffect>

					<div class="flex justify-end gap-1 pt-2 pb-14">
					<Button
						aria-label="GitHub"
						href={github_repo.url}
						rel="noopener noreferrer"
						size="icon"
						target="_blank"
						variant="ghost"
					>
						<Github class="size-4" />
					</Button>
					<Button
						aria-label="X (Twitter)"
						href="https://x.com/Sikandar_Bhide"
						rel="noopener noreferrer"
						size="icon"
						target="_blank"
						variant="secondary"
					>
						<X class="size-4" />
					</Button>
				</div>
			</div>
		</Portal>
	{/if}
</div>
