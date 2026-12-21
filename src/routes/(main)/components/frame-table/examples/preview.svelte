<script lang="ts">
	import * as FrameTable from "#lib/components/ui/frame-table/index.ts";

	const people = [
		{
			id: 1,
			name: "Katharina Franey",
			email: "katharina.franey@yahoo.com",
			status: "Active"
		},
		{
			id: 2,
			name: "Dedric Effertz",
			email: "dedric_effertz0@gmail.com",
			status: "Inactive"
		},
		{
			id: 3,
			name: "Roxane Sporer III",
			email: "roxane.sporer0@hotmail.com",
			status: "Pending"
		},
		{
			id: 4,
			name: "Adrienne Conroy",
			email: "adrienne_conroy9@yahoo.com",
			status: "Active"
		}
	] as const;

	const statusClasses = {
		Active: "border-transparent bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
		Inactive: "border-border text-muted-foreground",
		Pending:
			"border-transparent bg-amber-500/10 text-amber-800 dark:text-amber-300"
	};
</script>

<FrameTable.Root containerClass="min-w-0 max-w-2xl">
	<FrameTable.Caption>Sample users</FrameTable.Caption>
	<FrameTable.Header>
		<FrameTable.Row>
			<FrameTable.Head>ID</FrameTable.Head>
			<FrameTable.Head>Name</FrameTable.Head>
			<FrameTable.Head>Email</FrameTable.Head>
			<FrameTable.Head align="end">Status</FrameTable.Head>
		</FrameTable.Row>
	</FrameTable.Header>
	<FrameTable.Body>
		{#each people as person (person.id)}
			<FrameTable.Row>
				<FrameTable.Cell class="text-muted-foreground">
					{person.id}
				</FrameTable.Cell>
				<FrameTable.Head scope="row">{person.name}</FrameTable.Head>
				<FrameTable.Cell class="text-muted-foreground">
					{person.email}
				</FrameTable.Cell>
				<FrameTable.Cell align="end">
					<span
						class={[
							"inline-flex rounded-full border px-2 py-0.5 text-xs font-medium",
							statusClasses[person.status]
						]}
					>
						{person.status}
					</span>
				</FrameTable.Cell>
			</FrameTable.Row>
		{/each}
	</FrameTable.Body>
</FrameTable.Root>
