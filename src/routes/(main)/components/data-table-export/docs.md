# CSV Export

A dependency-free CSV download button for Svelte tables. You provide the rows to export and an explicit list of export columns, so the same component works with plain arrays and TanStack Table row models.

## Installation

```txt
registry: https://sv-table.vercel.app/r/data-table-export.json
npm: npx shadcn-svelte@latest add https://sv-table.vercel.app/r/data-table-export.json
pnpm: pnpm dlx shadcn-svelte@latest add https://sv-table.vercel.app/r/data-table-export.json
```

## Usage

Define the exported headers and values separately from your rendered cells.

```svelte
<script lang="ts">
  import DataTableExport, {
    type CsvExportColumn
  } from "#lib/components/table/data-table-export/index.ts";

  type Project = {
    name: string;
    owner: string;
    budget: number;
  };

  let projects: Project[] = $state([]);

  const exportColumns: CsvExportColumn<Project>[] = [
    { id: "name", header: "Project", accessor: "name" },
    { id: "owner", header: "Owner", accessor: "owner" },
    { id: "budget", header: "Budget", accessor: "budget" }
  ];
</script>

<DataTableExport rows={projects} columns={exportColumns} filename="projects" />
```

## Exporting TanStack rows

Pass the row model that matches the user's current scope. For example, this exports the filtered and sorted rows currently returned by the table:

```svelte
<script lang="ts">
  const exportRows = $derived(
    table.getRowModel().rows.map((row) => row.original)
  );
</script>

<DataTableExport rows={exportRows} columns={exportColumns} />
```

If your table uses server-side pagination, the browser only knows about the loaded page. Fetch the complete filtered dataset before passing it to the component, or implement the export on your server.

## Formatting values

Use `format` when the downloaded value should differ from the raw accessor value:

```ts
type Project = {
  budget: number;
  owner: { name: string };
};

const exportColumns: CsvExportColumn<Project>[] = [
  {
    id: "budget",
    header: "Budget",
    accessor: "budget",
    format: (value) => `$${Number(value).toFixed(2)}`
  },
  {
    id: "owner",
    header: "Owner",
    accessor: (row) => row.owner.name
  }
];
```

Rendered Svelte cells, badges, checkboxes, and action menus are not serialized. Add only meaningful data columns to `exportColumns`.

## CSV behavior

- Values containing delimiters, quotes, or line breaks are escaped automatically.
- A UTF-8 byte order mark is included by default for better spreadsheet compatibility.
- `Date` values use ISO format.
- Strings beginning with spreadsheet formula characters are prefixed safely by default.
- The component uses browser download APIs and must be triggered in the browser.

## Props

### `data-table-export.svelte`

| Name              | Type                                | Default          | Description                                                         |
| ----------------- | ----------------------------------- | ---------------- | ------------------------------------------------------------------- |
| `rows`            | `T[]`                               | required         | Rows included in the downloaded CSV file.                           |
| `columns`         | `CsvExportColumn<T>[]`              | required         | Ordered column definitions used to create headers and cell values.  |
| `filename`        | `string`                            | `"table-export"` | Downloaded filename. The .csv extension is added when missing.      |
| `label`           | `string`                            | `"Export CSV"`   | Text displayed in the export button.                                |
| `delimiter`       | `string`                            | `","`            | Separator placed between exported cells.                            |
| `includeBom`      | `boolean`                           | `true`           | Adds a UTF-8 byte order mark for spreadsheet compatibility.         |
| `protectFormulas` | `boolean`                           | `true`           | Prefixes formula-like strings to prevent spreadsheet execution.     |
| `disabled`        | `boolean`                           | `false`          | Disables export. Empty rows or columns also disable the button.     |
| `class`           | `string`                            | `undefined`      | Classes applied to the export button.                               |
| `onExport`        | `(result: CsvExportResult) => void` | `undefined`      | Runs after the browser download starts with filename and row count. |

### `CsvExportColumn<T>`

Defined in `data-table-export.svelte`.

| Name       | Type                                    | Default     | Description                                          |
| ---------- | --------------------------------------- | ----------- | ---------------------------------------------------- |
| `id`       | `string`                                | required    | Stable column identifier.                            |
| `header`   | `string`                                | required    | Header written to the first CSV row.                 |
| `accessor` | `keyof T \| ((row: T) => CsvValue)`     | required    | Row key or function that returns the exported value. |
| `format`   | `(value: CsvValue, row: T) => CsvValue` | `undefined` | Optional exported-value transformation.              |
