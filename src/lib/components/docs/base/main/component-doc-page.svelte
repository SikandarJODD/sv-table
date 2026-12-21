<script lang="ts">
	import { page } from "$app/state";
	import { H1, H2, H3, Paragraph } from "$markdown";
	import type { ComponentDoc } from "#lib/types/structure.ts";
	import FramedCodeFile from "#lib/components/ui/code/framed-code-file.svelte";
	import { PreviewComponent } from "#lib/components/ui/preview-component/index.ts";
	import ApiTable from "../api-table/api-table.svelte";
	import CopyPageDropdown from "./copy-page-dropdown.svelte";
	import InstallComponent from "./install-component.svelte";
	import Seo from "./seo.svelte";

	let { data }: { data: ComponentDoc } = $props();
	const preview = $derived(data.preview_config);
	const Preview = $derived(preview?.component ?? data.preview);
	const install = $derived(data.install_block);
	const installUrl = $derived(`${page.url.origin}/r/${data.id}.json`);
	const llmsTxtUrl = $derived(
		`${page.url.origin}${page.url.pathname.replace(/\/$/, "")}/llms.txt`
	);
</script>

<Seo
	title={data.seo.title}
	description={data.seo.description}
	keywords={data.seo.keywords}
/>

<div class="space-y-8 md:space-y-10">
	<section class="space-y-3">
		<div
			class="flex flex-col justify-between gap-3 md:flex-row md:items-center md:gap-4"
		>
			<H1 id={data.id}>{data.title}</H1>
			<CopyPageDropdown componentName={data.title} {llmsTxtUrl} />
		</div>

		<div class="max-w-2xl">
			<Paragraph>{data.description}</Paragraph>
		</div>
	</section>

	{#if Preview}
		<section>
			<PreviewComponent
				code={preview?.code ?? data.preview_code}
				class={preview?.class ?? data.preview_class}
				frame={preview?.frame}
				isCentered={preview?.is_centered}
				showRetry={preview?.show_retry}
			>
				<Preview />
			</PreviewComponent>
		</section>
	{/if}

	{#if install}
		<section>
			<H2 id="installation">Installation</H2>
			<InstallComponent
				{installUrl}
				codeBlocks={install.install_code}
				folderStructure={install.folder_structure ??
					data.folder_structure}
				packages={install.packages}
				tailwindConfig={{ code: install.tailwind }}
				class="mt-4"
			/>
		</section>
	{/if}

	{#if data.usage}
		<section class="space-y-3">
			<H2 id="usage">Usage</H2>
			{#if data.usage.description}
				<Paragraph>{data.usage.description}</Paragraph>
			{/if}
			{#each data.usage.code as code, index (index)}
				<FramedCodeFile {code} />
			{/each}
		</section>
	{/if}

	{#if data.examples?.length}
		<section class="space-y-3">
			<H2 id="examples">Examples</H2>
			{#each data.examples as example (example.name)}
				<div>
					<H3>{example.name}</H3>
					{#if example.description}
						<Paragraph>{example.description}</Paragraph>
					{/if}
					<PreviewComponent
						code={example.code}
						class={example.previewClass}
						frame={example.frame}
					>
						<example.preview />
					</PreviewComponent>
				</div>
			{/each}
		</section>
	{/if}

	{#if data.props?.length}
		<section>
			<H2 id="props">Props</H2>
			<div class="mt-3 space-y-4">
				{#each data.props as table, index (index)}
					<ApiTable data={table} />
				{/each}
			</div>
		</section>
	{/if}
</div>
