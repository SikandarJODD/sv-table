# Header Checkbox

A select-all checkbox with support for an indeterminate state.

## Installation

```txt
registry: https://sv-table.vercel.app/r/header-checkbox.json
pnpm: pnpm dlx shadcn-svelte@latest add https://sv-table.vercel.app/r/header-checkbox.json
```

## Column definition

Register `rowSelectionFeature`, then return the component from the header definition with `renderComponent`.

```ts
import {
  renderComponent,
  rowSelectionFeature,
  tableFeatures,
  type ColumnDef
} from "@tanstack/svelte-table";
import HeaderCheckbox from "#lib/components/table/header-checkbox/index.ts";

type Project = { id: string; name: string };
const features = tableFeatures({ rowSelectionFeature });

const columns: ColumnDef<typeof features, Project>[] = [
  {
    id: "select",
    header: ({ table }) => {
      const allSelected = table.getIsAllRowsSelected();

      return renderComponent(HeaderCheckbox, {
        checked: allSelected,
        indeterminate: table.getIsSomeRowsSelected() && !allSelected,
        onCheckedChange: (checked) => table.toggleAllRowsSelected(checked)
      });
    }
  },
  { accessorKey: "name", header: "Project" }
];
```

Render each header with `<FlexRender {header} />`. For page-only selection, use the matching `getIsAllPageRowsSelected`, `getIsSomePageRowsSelected`, and `toggleAllPageRowsSelected` APIs.

## Props

### `header-checkbox.svelte`

| Name              | Type                         | Default             | Description                                                          |
| ----------------- | ---------------------------- | ------------------- | -------------------------------------------------------------------- |
| `checked`         | `boolean`                    | required            | Whether all target rows are selected.                                |
| `indeterminate`   | `boolean`                    | `false`             | Shows that some, but not all, target rows are selected.              |
| `onCheckedChange` | `(checked: boolean) => void` | required            | Called when the user toggles select all.                             |
| `aria-label`      | `string`                     | `"Select all rows"` | Accessible label for the checkbox.                                   |
| `class`           | `string`                     | `undefined`         | Classes forwarded to the underlying checkbox.                        |
| `...restProps`    | `Checkbox props`             | `undefined`         | Forwards supported checkbox props such as disabled, name, and value. |
