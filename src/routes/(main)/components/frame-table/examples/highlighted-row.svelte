<script lang="ts">
	import * as FrameTable from "#lib/components/ui/frame-table/index.ts";
</script>

<FrameTable.Root
	aria-label="Release channels"
	containerClass="min-w-0 max-w-md"
>
	<FrameTable.Header>
		<FrameTable.Row>
			<FrameTable.Head>Channel</FrameTable.Head>
			<FrameTable.Head>Version</FrameTable.Head>
			<FrameTable.Head align="end">Status</FrameTable.Head>
		</FrameTable.Row>
	</FrameTable.Header>
	<FrameTable.Body>
		<FrameTable.Row selected>
			<FrameTable.Head scope="row">Stable</FrameTable.Head>
			<FrameTable.Cell>2.8.0</FrameTable.Cell>
			<FrameTable.Cell align="end">Current</FrameTable.Cell>
		</FrameTable.Row>
		<FrameTable.Row>
			<FrameTable.Head scope="row">Beta</FrameTable.Head>
			<FrameTable.Cell>2.9.0-beta.1</FrameTable.Cell>
			<FrameTable.Cell align="end">Available</FrameTable.Cell>
		</FrameTable.Row>
	</FrameTable.Body>
</FrameTable.Root>
