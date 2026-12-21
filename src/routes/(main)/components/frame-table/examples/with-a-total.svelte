<script lang="ts">
	import * as FrameTable from "#lib/components/ui/frame-table/index.ts";
</script>

<FrameTable.Root aria-label="June expenses" containerClass="min-w-0 max-w-md">
	<FrameTable.Header>
		<FrameTable.Row>
			<FrameTable.Head>Expense</FrameTable.Head>
			<FrameTable.Head align="end">Amount</FrameTable.Head>
		</FrameTable.Row>
	</FrameTable.Header>
	<FrameTable.Body>
		<FrameTable.Row>
			<FrameTable.Head scope="row">Hosting</FrameTable.Head>
			<FrameTable.Cell align="end">$24.00</FrameTable.Cell>
		</FrameTable.Row>
		<FrameTable.Row>
			<FrameTable.Head scope="row">Email</FrameTable.Head>
			<FrameTable.Cell align="end">$12.00</FrameTable.Cell>
		</FrameTable.Row>
	</FrameTable.Body>
	<FrameTable.Footer>
		<FrameTable.Row>
			<FrameTable.Head scope="row">Total</FrameTable.Head>
			<FrameTable.Cell align="end">$36.00</FrameTable.Cell>
		</FrameTable.Row>
	</FrameTable.Footer>
</FrameTable.Root>
