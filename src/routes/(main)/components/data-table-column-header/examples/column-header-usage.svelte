<script lang="ts">
	import {
		columnOrderingFeature,
		columnPinningFeature,
		columnVisibilityFeature,
		createSortedRowModel,
		createTable,
		rowSortingFeature,
		sortFn_alphanumeric,
		tableFeatures,
		type ColumnDef
	} from "@tanstack/svelte-table";
	import DataTableColumnHeader from "#lib/components/table/data-table-column-header/index.ts";

	type Project = { name: string; owner: string };

	// Sample rows
	const projects: Project[] = [
		{ name: "Website redesign", owner: "Maya" },
		{ name: "Analytics dashboard", owner: "Aarav" },
		{ name: "Customer portal", owner: "Sofia" }
	];

	const features = tableFeatures({
		columnOrderingFeature,
		columnPinningFeature,
		columnVisibilityFeature,
		rowSortingFeature,
		sortedRowModel: createSortedRowModel(),
		sortFns: { alphanumeric: sortFn_alphanumeric }
	});

	// Match each accessorKey to a field in Project.
	const columns: ColumnDef<typeof features, Project, unknown>[] = [
		{ accessorKey: "name", header: "Project", sortFn: "alphanumeric" },
		{ accessorKey: "owner", header: "Owner", sortFn: "alphanumeric" }
	];

	const table = createTable({ features, columns, data: projects });

	// Get the headers in pinning order.
	const headers = $derived([
		...table.getStartLeafHeaders(),
		...table.getCenterLeafHeaders(),
		...table.getEndLeafHeaders()
	]);
	const rows = $derived(table.getRowModel().rows);

	function getAriaSort(sort: "asc" | "desc" | false) {
		if (sort === "asc") return "ascending";
		if (sort === "desc") return "descending";
	}
</script>

<table>
	<thead>
		<tr>
			<!-- Pass each header's column to the component. -->
			{#each headers as header (header.id)}
				<th
					scope="col"
					aria-sort={getAriaSort(header.column.getIsSorted())}
				>
					<DataTableColumnHeader
						column={header.column}
						title={String(header.column.columnDef.header)}
					/>
				</th>
			{/each}
		</tr>
	</thead>
	<tbody>
		{#each rows as row (row.id)}
			<tr>
				<!-- Keep cells in the same order as the headers. -->
				{#each [...row.getStartVisibleCells(), ...row.getCenterVisibleCells(), ...row.getEndVisibleCells()] as cell (cell.id)}
					<td>{cell.getValue()}</td>
				{/each}
			</tr>
		{/each}
	</tbody>
</table>
