<script lang="ts">
	import BadgeCheckIcon from "@lucide/svelte/icons/badge-check";
	import BanknoteIcon from "@lucide/svelte/icons/banknote";
	import Building2Icon from "@lucide/svelte/icons/building-2";
	import CalendarDaysIcon from "@lucide/svelte/icons/calendar-days";
	import ChevronDownIcon from "@lucide/svelte/icons/chevron-down";
	import ChevronUpIcon from "@lucide/svelte/icons/chevron-up";
	import ChevronsUpDownIcon from "@lucide/svelte/icons/chevrons-up-down";
	import GlobeIcon from "@lucide/svelte/icons/globe";
	import UserRoundIcon from "@lucide/svelte/icons/user-round";
	import PaginationControls from "./pagination-controls.svelte";

	import {
		type ColumnDef,
		createPaginatedRowModel,
		createSortedRowModel,
		createTable,
		rowPaginationFeature,
		rowSortingFeature,
		sortFn_alphanumeric,
		sortFn_basic,
		tableFeatures
	} from "@tanstack/svelte-table";

	import { DataTableFilter } from "#lib/components/data-table/components/index.ts";
	import { createColumnConfigHelper } from "#lib/components/data-table/core/filters.ts";
	import type {
		Column,
		FilterModel
	} from "#lib/components/data-table/core/types.ts";
	import {
		dateFilterFn,
		numberFilterFn,
		optionFilterFn,
		textFilterFn
	} from "#lib/components/data-table/utils/filter-fns.ts";
	import { createFilters } from "#lib/hooks/index.ts";
	import { makePeople, type Person } from "#lib/seed/seed.ts";
	import { Badge } from "#lib/components/ui/spell/badge/index.ts";
	import { Button } from "#lib/components/ui/button/index.ts";
	import * as Table from "#lib/components/ui/table/index.ts";

	const people = makePeople(300, 9);

	const statusOptions = [
		{ label: "Active", value: "active" },
		{ label: "Pending", value: "pending" },
		{ label: "Inactive", value: "inactive" }
	] as const;

	const departmentOptions = createOptions(
		"department",
		people.map((person) => person.department)
	);
	const countryOptions = createOptions(
		"country",
		people.map((person) => person.country)
	);

	const dtf = createColumnConfigHelper<Person>();

	const filterColumnsConfig = [
		dtf
			.text()
			.id("fullName")
			.accessor((row) => `${row.firstName} ${row.lastName}`)
			.displayName("Name")
			.icon(UserRoundIcon)
			.build(),
		dtf
			.option()
			.id("status")
			.accessor((row) => row.status)
			.displayName("Status")
			.icon(BadgeCheckIcon)
			.options([...statusOptions])
			.build(),
		dtf
			.option()
			.id("department")
			.accessor((row) => row.department)
			.displayName("Department")
			.icon(Building2Icon)
			.options(departmentOptions)
			.build(),
		dtf
			.option()
			.id("country")
			.accessor((row) => row.country)
			.displayName("Country")
			.icon(GlobeIcon)
			.options(countryOptions)
			.build(),
		dtf
			.number()
			.id("salary")
			.accessor((row) => row.salary)
			.displayName("Salary")
			.icon(BanknoteIcon)
			.min(35000)
			.max(200000)
			.build(),
		dtf
			.date()
			.id("joinedAt")
			.accessor((row) => new Date(row.joinedAt))
			.displayName("Joined")
			.icon(CalendarDaysIcon)
			.build()
	] as const;

	const filterController = createFilters({
		strategy: "client",
		data: people,
		columnsConfig: filterColumnsConfig
	});

	const columnsById = new Map(
		filterController.columns.map((column) => [column.id, column] as const)
	);

	const filteredPeople = $derived.by(() =>
		people.filter((person) =>
			filterController.filters.every((filter) =>
				matchesFilter(person, filter)
			)
		)
	);

	const currencyFormatter = new Intl.NumberFormat("en-US", {
		style: "currency",
		currency: "USD",
		maximumFractionDigits: 0
	});

	const percentFormatter = new Intl.NumberFormat("en-US", {
		style: "percent",
		maximumFractionDigits: 0
	});

	const features = tableFeatures({
		rowPaginationFeature,
		rowSortingFeature,
		paginatedRowModel: createPaginatedRowModel(),
		sortedRowModel: createSortedRowModel(),
		sortFns: {
			alphanumeric: sortFn_alphanumeric,
			basic: sortFn_basic
		}
	});

	const headerLabels: Record<string, string> = {
		name: "Name",
		email: "Email",
		department: "Department",
		status: "Status",
		joinedAt: "Joined",
		salary: "Salary",
		performance: "Performance"
	};

	const columns: ColumnDef<typeof features, Person, any>[] = [
		{
			id: "name",
			header: headerLabels.name,
			accessorFn: (row) => `${row.firstName} ${row.lastName}`,
			sortFn: "alphanumeric"
		},
		{
			id: "email",
			header: headerLabels.email,
			accessorKey: "email",
			sortFn: "alphanumeric"
		},
		{
			id: "department",
			header: headerLabels.department,
			accessorKey: "department",
			sortFn: "alphanumeric"
		},
		{
			id: "status",
			header: headerLabels.status,
			accessorKey: "status",
			sortFn: "alphanumeric"
		},
		{
			id: "joinedAt",
			header: headerLabels.joinedAt,
			accessorKey: "joinedAt",
			sortFn: "alphanumeric"
		},
		{
			id: "salary",
			header: headerLabels.salary,
			accessorKey: "salary",
			sortFn: "basic"
		},
		{
			id: "performance",
			header: headerLabels.performance,
			accessorKey: "performance",
			sortFn: "basic"
		}
	];

	const table = createTable({
		features,
		columns,
		get data() {
			return filteredPeople;
		},
		pageCount: 10
	});

	const paginatedRows = $derived(table.getRowModel().rows);
	const totalMatchingRows = $derived(table.getRowCount());

	function matchesFilter(person: Person, filter: FilterModel) {
		const column = columnsById.get(filter.columnId) as
			Column<Person> | undefined;

		if (!column) return true;

		const value = column.accessor(person) as unknown;

		switch (filter.type) {
			case "text":
				return textFilterFn(
					String(value ?? ""),
					filter as FilterModel<"text">
				);
			case "number":
				return numberFilterFn(
					Number(value ?? 0),
					filter as FilterModel<"number">
				);
			case "date":
				return dateFilterFn(
					value as Date,
					filter as FilterModel<"date">
				);
			case "option":
				return optionFilterFn(
					String(value ?? ""),
					filter as FilterModel<"option">
				);
			default:
				return true;
		}
	}

	function createOptions(_scope: string, values: string[]) {
		return [...new Set(values)]
			.sort((left, right) => left.localeCompare(right))
			.map((value) => ({ label: value, value }));
	}

	function formatDate(value: string) {
		return new Date(value).toLocaleDateString("en-US", {
			month: "short",
			day: "numeric",
			year: "numeric"
		});
	}

	function formatStatus(value: Person["status"]) {
		return value.charAt(0).toUpperCase() + value.slice(1);
	}

	function getHeaderLabel(columnId: string) {
		return headerLabels[columnId] ?? columnId;
	}

	function getCellText(person: Person, columnId: string) {
		switch (columnId) {
			case "name":
				return `${person.firstName} ${person.lastName}`;
			case "email":
				return person.email;
			case "department":
				return person.department;
			case "status":
				return formatStatus(person.status);
			case "joinedAt":
				return formatDate(person.joinedAt);
			case "salary":
				return currencyFormatter.format(person.salary);
			case "performance":
				return percentFormatter.format(person.performance / 100);
			default:
				return "";
		}
	}

	function getStatusVariant(status: Person["status"]) {
		switch (status) {
			case "active":
				return "emerald";
			case "pending":
				return "amber";
			default:
				return "secondary";
		}
	}
</script>

<div class="flex w-full flex-col gap-4">
	<DataTableFilter
		columns={filterController.columns}
		filters={filterController.filters}
		actions={filterController.actions}
		strategy={filterController.strategy}
	/>

	<div class="overflow-hidden rounded-lg border">
		<Table.Root>
			<Table.Header>
				{#each table.getHeaderGroups() as headerGroup (headerGroup.id)}
					<Table.Row>
						{#each headerGroup.headers as header (header.id)}
							{const sortDirection = $derived(
								header.column.getIsSorted()
							)}

							<Table.Head
								aria-sort={sortDirection === "asc"
									? "ascending"
									: sortDirection === "desc"
										? "descending"
										: "none"}
							>
								{#if header.isPlaceholder}
									&nbsp;
								{:else if header.column.getCanSort()}
									<Button
										variant="ghost"
										size="sm"
										class="h-auto px-0 font-medium hover:bg-transparent"
										onclick={header.column.getToggleSortingHandler()}
									>
										{getHeaderLabel(header.column.id)}

										{#if sortDirection === "asc"}
											<ChevronUpIcon
												class="size-4 text-muted-foreground"
											/>
										{:else if sortDirection === "desc"}
											<ChevronDownIcon
												class="size-4 text-muted-foreground"
											/>
										{:else}
											<ChevronsUpDownIcon
												class="size-4 text-muted-foreground"
											/>
										{/if}
									</Button>
								{:else}
									{getHeaderLabel(header.column.id)}
								{/if}
							</Table.Head>
						{/each}
					</Table.Row>
				{/each}
			</Table.Header>

			<Table.Body>
				{#if totalMatchingRows === 0}
					<Table.Row>
						<Table.Cell
							colspan={columns.length}
							class="py-10 text-center text-sm text-muted-foreground"
						>
							No matching people. Change the filters or clear them
							to restore the seeded rows.
						</Table.Cell>
					</Table.Row>
				{:else}
					{#each paginatedRows as row (row.id)}
						<Table.Row>
							{#each row.getAllCells() as cell (cell.id)}
								<Table.Cell
									class={[
										cell.column.id === "salary" ||
										cell.column.id === "performance"
											? "tabular-nums"
											: "",
										cell.column.id === "email"
											? "text-muted-foreground"
											: ""
									]}
								>
									{#if cell.column.id === "status"}
										<Badge
											variant={getStatusVariant(
												row.original.status
											)}
										>
											{formatStatus(row.original.status)}
										</Badge>
									{:else}
										{getCellText(
											row.original,
											cell.column.id
										)}
									{/if}
								</Table.Cell>
							{/each}
						</Table.Row>
					{/each}
				{/if}
			</Table.Body>
		</Table.Root>
	</div>

	<PaginationControls {table} />
</div>
