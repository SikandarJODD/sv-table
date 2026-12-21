<script lang="ts" module>
	export type TailwindConfig = {
		code: CodeBlock | undefined;
	};

	export type InstallComponentProps = {
		installUrl: string;
		tailwindConfig?: TailwindConfig;
		codeBlocks?: CodeBlock[] | CodeBlock;
		class?: string;
		folderStructure?: string;
		packages?: string[];
		jsrepoID?: string;
	};
</script>

<script lang="ts">
	import { cn } from "#lib/utils.ts";
	import * as Tabs from "#lib/components/ui/tabs/index.ts";
	import type { CodeBlock } from "#lib/types/code.ts";
	import { Steps, Step } from "$markdown";
	import FramedCodeFile from "#lib/components/ui/code/framed-code-file.svelte";
	import { PMCommand } from "#lib/components/ui/pm-command/index.ts";
	import { PersistedState } from "runed";
	import type { Agent } from "package-manager-detector";
	import { STOP_UPDATE } from "motion-sv";
	import { jsrepo } from "#lib/config/repo.ts";
	import { page } from "$app/state";

	let {
		installUrl,
		tailwindConfig,
		codeBlocks = [],
		class: className,
		folderStructure = "",
		packages = [],
		jsrepoID = ""
	}: InstallComponentProps = $props();

	type ActiveTab = "cli" | "manual";
	// | "jsrepo";

	function isActiveTab(value: string): value is ActiveTab {
		return value === "cli" || value === "manual";
	}

	let activeTab = $state<ActiveTab>("cli");
	let agent = new PersistedState<Agent>("user-package-manager", "pnpm");

	function updateActiveTab(tab: string) {
		if (!isActiveTab(tab) || tab === activeTab) return STOP_UPDATE;
		activeTab = tab;
	}

	let jsrepoURL = $derived.by(() => {
		if (jsrepoID) {
			return jsrepo.name + jsrepoID;
		} else {
			let pathname = page.url.pathname.split("/");
			return jsrepo.name + "/" + pathname[pathname.length - 1];
		}
	});
</script>

<div class={cn("w-full", className)}>
	<Tabs.Root value={activeTab} onValueChange={updateActiveTab}>
		<Tabs.List
			class="relative h-auto gap-1 rounded-none bg-transparent px-0 text-foreground"
		>
			<Tabs.Trigger
				value="cli"
				class="cursor-pointer border-none px-4 py-1.5 shadow-none! data-active:bg-accent"
			>
				CLI
			</Tabs.Trigger>

			<Tabs.Trigger
				value="manual"
				class="cursor-pointer border-none px-4 py-1.5 shadow-none! data-active:bg-accent"
			>
				Manual
			</Tabs.Trigger>
		</Tabs.List>

		<Tabs.Content value="cli" class="mt-0">
			<PMCommand
				command="execute"
				args={["shadcn-svelte@latest", "add", installUrl]}
				bind:agent={agent.current}
			/>
		</Tabs.Content>

		<Tabs.Content value="jsrepo" class="mt-0">
			<PMCommand
				command="execute"
				args={["jsrepo", "add", jsrepoURL]}
				bind:agent={agent.current}
			/>
		</Tabs.Content>

		<Tabs.Content value="manual" class="mt-2 ml-2" data-toc-ignore="true">
			<Steps>
				{#if packages.length > 0}
					<Step title="Install dependencies">
						<p class="mb-4">
							Install the required packages for this component:
						</p>
						<PMCommand
							command="add"
							args={packages}
							bind:agent={agent.current}
						/>
					</Step>
				{/if}

				{#if codeBlocks}
					<Step title="Copy the Source Code" titleBaseClass="mb-0">
						<p class="mb-4 text-sm">
							Copy and paste the following code into your project:
						</p>
						<div class="space-y-4">
							{#if Array.isArray(codeBlocks)}
								{#each codeBlocks as codeBlock (codeBlock.name)}
									<FramedCodeFile code={codeBlock} />
								{/each}
							{:else}
								<FramedCodeFile code={codeBlocks} />
							{/if}
						</div>
					</Step>
				{/if}

				<!-- Tailwind CSS Configuration -->
				{#if tailwindConfig?.code}
					<Step title="Add Tailwind CSS">
						<p class="mb-4">
							Add the following to your <code
								class="rounded bg-muted px-1.5 py-0.5 text-sm"
							>
								routes/layout.css
							</code> file:
						</p>
						<FramedCodeFile code={tailwindConfig.code} />
					</Step>
				{/if}

				<!-- Folder Structure -->

				{#if folderStructure}
					<!-- <H3 id="folder-structure">Folder Structure</H3> -->
					<Step title="Folder Structure">
						<div class="mt-2">
							<FramedCodeFile
								code={{
									name: "Folder Structure",
									code: folderStructure,
									lang: "bash",
									hideLines: true
								}}
							/>
						</div>
					</Step>
				{/if}
			</Steps>
		</Tabs.Content>
	</Tabs.Root>
</div>
