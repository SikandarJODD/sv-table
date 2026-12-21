<script lang="ts">
	import { Button } from "#lib/components/ui/button/index.js";
	import * as Card from "#lib/components/ui/card/index.js";
	import { github_repo } from "#lib/config/repo.ts";
</script>

<Card.Root class="gap-2 pt-3 pb-2">
	<Card.Header class="px-4">
		<Card.Title class="text-sm">Support My Work</Card.Title>
		<Card.Description class="text-xs">
			It would help me build and maintain open-source projects for the
			Svelte community.
		</Card.Description>
	</Card.Header>
	<Card.Content class="mt-2 border-none px-2! pb-0">
		<Button
			class="w-full rounded-full"
			size="sm"
			variant="secondary"
			target="_blank"
			data-s-event="sponsor-click"
			href="https://github.com/sponsors/{github_repo.owner}"
		>
			GitHub Sponsors
		</Button>
	</Card.Content>
</Card.Root>
