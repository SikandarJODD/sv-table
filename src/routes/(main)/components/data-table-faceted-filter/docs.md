# Faceted Filter

A searchable multi-select filter with live facet counts for categorical TanStack Table columns.

## Installation

```txt
registry: https://sv-table.vercel.app/r/data-table-faceted-filter.json
npm: npx shadcn-svelte@latest add https://sv-table.vercel.app/r/data-table-faceted-filter.json
pnpm: pnpm dlx shadcn-svelte@latest add https://sv-table.vercel.app/r/data-table-faceted-filter.json
```

## Table setup

Enable filtering and faceting, then use `filterFn_arrHas` so a scalar column matches any selected value.

```ts
import {
  columnFacetingFeature,
  columnFilteringFeature,
  createFacetedRowModel,
  createFacetedUniqueValues,
  createFilteredRowModel,
  createTable,
  filterFn_arrHas,
  tableFeatures
} from "@tanstack/svelte-table";

const features = tableFeatures({
  columnFilteringFeature,
  columnFacetingFeature,
  filteredRowModel: createFilteredRowModel(),
  facetedRowModel: createFacetedRowModel(),
  facetedUniqueValues: createFacetedUniqueValues(),
  filterFns: { arrHas: filterFn_arrHas }
});

const columns = [
  {
    accessorKey: "status",
    header: "Status",
    filterFn: "arrHas"
  }
];

const table = createTable({
  features,
  columns,
  get data() {
    return rows;
  }
});
```

## Usage

```svelte
<script lang="ts">
  import DataTableFacetedFilter from "#lib/components/table/data-table-faceted-filter/index.ts";

  const options = [
    { label: "Active", value: "active" },
    { label: "Pending", value: "pending" },
    { label: "Inactive", value: "inactive" }
  ];

  const statusColumn = table.getColumn("status")!;
</script>

<DataTableFacetedFilter column={statusColumn} title="Status" {options} />
```

Multiple values in one filter use OR matching. Filters on separate columns combine with AND. Facet counts are calculated after other column filters are applied but before the current column filters itself.

## Server counts

Pass `facets={new Map([...])}` to override counts with backend-provided values.

## Props

### `data-table-faceted-filter.svelte`

| Name                | Type                             | Default               | Description                                                                      |
| ------------------- | -------------------------------- | --------------------- | -------------------------------------------------------------------------------- |
| `column`            | `DataTableFacetedFilterColumn`   | required              | A TanStack-compatible column exposing filter values and optional faceted counts. |
| `title`             | `string`                         | required              | Filter label displayed in the trigger.                                           |
| `options`           | `DataTableFacetedFilterOption[]` | required              | Selectable labels and values, with optional icons.                               |
| `facets`            | `Map<string, number>`            | `column counts`       | Optional count override, useful when counts come from a server.                  |
| `searchPlaceholder` | `string`                         | `"Search {title}..."` | Placeholder for the option search input.                                         |
| `emptyText`         | `string`                         | `"No results found."` | Message displayed when option search has no matches.                             |
| `clearText`         | `string`                         | `"Clear filters"`     | Label for the clear action.                                                      |
| `showCounts`        | `boolean`                        | `true`                | Shows option counts and the selected result total when facet data exists.        |
| `disabled`          | `boolean`                        | `false`               | Disables the filter trigger.                                                     |
| `open`              | `boolean`                        | `false`               | Bindable popover open state.                                                     |
| `class`             | `string`                         | `undefined`           | Classes applied to the trigger button.                                           |
| `contentClass`      | `string`                         | `undefined`           | Classes applied to the popover content.                                          |

### `DataTableFacetedFilterOption`

Defined in `data-table-faceted-filter.svelte`.

| Name    | Type        | Default     | Description                              |
| ------- | ----------- | ----------- | ---------------------------------------- |
| `label` | `string`    | required    | Human-readable option text.              |
| `value` | `string`    | required    | Value stored in the column filter array. |
| `icon`  | `Component` | `undefined` | Optional Svelte icon component.          |
