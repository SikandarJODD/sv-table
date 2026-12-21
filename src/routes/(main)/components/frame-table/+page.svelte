<script lang="ts">
	import ComponentDocPage from "#lib/components/docs/base/main/component-doc-page.svelte";
	import { FaviconLink, H2, Paragraph } from "$markdown";
	import { data } from "./data";
</script>

<ComponentDocPage {data} />

<section class="mt-8 md:mt-10" aria-labelledby="credits">
	<H2 id="credits" class="mt-0 text-lg">Credits</H2>
	<Paragraph class="mt-2 text-sm">
		Thanks to <FaviconLink
			href="https://www.arene.style/docs/components/table"
			target="_blank"
		>
			Arene
		</FaviconLink>
		for the original table design.
	</Paragraph>
</section>
