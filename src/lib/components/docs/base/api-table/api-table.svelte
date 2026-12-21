<script lang="ts">
	import {
		Table,
		Thead,
		Tbody,
		Tr,
		Th,
		Td,
		H3
	} from "#lib/components/docs/markdown/index.ts";
	import { Svelte, TypeScript } from "#lib/components/icons/index.ts";
	import * as Frame from "#lib/components/ui/frame/index.ts";
	import type { PropDef, PropsTable } from "#lib/types/structure.ts";
	import { page } from "$app/state";
	import { watch } from "runed";

	let {
		data
	}: {
		data: PropsTable | PropDef[];
	} = $props();

	const isPropsTable = (data: PropsTable | PropDef[]): data is PropsTable => {
		return "props" in data;
	};

	let tableData = $derived(isPropsTable(data) ? data.props : data);
	let filename = $derived(isPropsTable(data) ? data.name : undefined);
	let isSvelteFile = $derived(filename?.endsWith(".svelte"));
	let isTypeScriptFile = $derived(filename?.endsWith(".ts"));
	let tableHeaders = $state(["Name", "Type", "Default", "Description"]);
	let tableKeys = $state<Array<keyof PropDef>>([
		"name",
		"type",
		"default",
		"description"
	]);

	let doesIncludeSpell: boolean = $derived.by(() => {
		let url = page.url.pathname;
		return url.includes("spell");
	});

	watch(
		() => doesIncludeSpell,
		() => {
			if (doesIncludeSpell) {
				tableHeaders = ["Prop", "Type", "Default"];
				tableKeys = ["name", "type", "default"];
			} else {
				tableHeaders = ["Name", "Type", "Default", "Description"];
				tableKeys = ["name", "type", "default", "description"];
				// reset table data to original if it was modified for spell pages
			}
		}
	);
</script>

<Frame.Root
	class="min-w-0 rounded-lg p-0.5 not-last:mb-4"
	data-toc-ignore="true"
>
	{#if filename}
		<Frame.Header
			class="flex-row flex-wrap items-center gap-x-3 gap-y-1 px-3 py-2"
		>
			<H3
				id={isSvelteFile || isTypeScriptFile ? undefined : filename}
				class="mt-0 flex items-center gap-1.5 font-mono text-sm font-normal"
			>
				{#if isSvelteFile}
					<Svelte aria-hidden="true" class="size-3.5 shrink-0" />
				{:else if isTypeScriptFile}
					<TypeScript aria-hidden="true" class="size-3.5 shrink-0" />
				{/if}
				{filename}
			</H3>
			{#if isPropsTable(data) && data.desc}
				<span class="font-mono text-xs text-muted-foreground">
					{data.desc}
				</span>
			{/if}
		</Frame.Header>
	{/if}

	<Frame.Panel class="overflow-hidden rounded-md p-0 before:rounded-md">
		<Table
			wrapperClass="my-0 rounded-none border-0 bg-transparent"
			class="text-sm"
		>
			<Thead>
				<Tr>
					{#each tableHeaders as header (header)}
						<Th class="h-9 px-3">{header}</Th>
					{/each}
				</Tr>
			</Thead>
			<Tbody>
				{#each tableData as row, i (i)}
					<Tr>
						{#each tableKeys as key (key)}
							<Td class="px-3 py-1.5">
								{#if key === "description"}
									<span class="text-xs">
										{row.description}
									</span>
								{:else}
									<code
										class="font-mono text-sm text-muted-foreground"
									>
										{key === "default" && row.required
											? "required"
											: row[key] || ""}
									</code>
								{/if}
							</Td>
						{/each}
					</Tr>
				{/each}
			</Tbody>
		</Table>
	</Frame.Panel>
</Frame.Root>
