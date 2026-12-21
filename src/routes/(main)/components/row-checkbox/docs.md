# Row Checkbox

A controlled checkbox for selecting an individual table row.

## Installation

```txt
registry: https://sv-table.vercel.app/r/row-checkbox.json
pnpm: pnpm dlx shadcn-svelte@latest add https://sv-table.vercel.app/r/row-checkbox.json
```

## Column definition

Register `rowSelectionFeature`, then return the component from the cell definition with `renderComponent`.

```ts
import {
  renderComponent,
  rowSelectionFeature,
  tableFeatures,
  type ColumnDef
} from "@tanstack/svelte-table";
import RowCheckbox from "#lib/components/table/row-checkbox/index.ts";

type Project = { id: string; name: string };
const features = tableFeatures({ rowSelectionFeature });

const columns: ColumnDef<typeof features, Project>[] = [
  {
    id: "select",
    cell: ({ row }) =>
      renderComponent(RowCheckbox, {
        checked: row.getIsSelected(),
        onCheckedChange: (checked) => row.toggleSelected(checked),
        "aria-label": `Select ${row.original.name}`
      })
  },
  { accessorKey: "name", header: "Project" }
];
```

Render each cell with `<FlexRender {cell} />`.

## Props

### `row-checkbox.svelte`

| Name              | Type                         | Default        | Description                                                          |
| ----------------- | ---------------------------- | -------------- | -------------------------------------------------------------------- |
| `checked`         | `boolean`                    | required       | Whether the row is selected.                                         |
| `onCheckedChange` | `(checked: boolean) => void` | required       | Called when the user changes the checkbox.                           |
| `aria-label`      | `string`                     | `"Select row"` | Accessible label for the checkbox.                                   |
| `class`           | `string`                     | `undefined`    | Classes forwarded to the underlying checkbox.                        |
| `...restProps`    | `Checkbox props`             | `undefined`    | Forwards supported checkbox props such as disabled, name, and value. |
