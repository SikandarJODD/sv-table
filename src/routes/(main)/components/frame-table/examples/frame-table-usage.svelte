<script lang="ts">
	import * as FrameTable from "#lib/components/ui/frame-table/index.ts";
</script>

<FrameTable.Root>
	<FrameTable.Caption>Files in the current release.</FrameTable.Caption>
	<FrameTable.Header>
		<FrameTable.Row>
			<FrameTable.Head>File</FrameTable.Head>
			<FrameTable.Head align="end">Size</FrameTable.Head>
		</FrameTable.Row>
	</FrameTable.Header>
	<FrameTable.Body>
		<FrameTable.Row>
			<FrameTable.Head scope="row">app.js</FrameTable.Head>
			<FrameTable.Cell align="end">24 KB</FrameTable.Cell>
		</FrameTable.Row>
	</FrameTable.Body>
</FrameTable.Root>
