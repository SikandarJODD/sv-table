# Bulk Actions Bar

A floating action bar that appears when one or more items are selected. The parent owns selection and action behavior; the component handles visibility, positioning, animation, responsive overflow, and clearing the selection.

## Installation

```txt
registry: https://sv-table.vercel.app/r/bulk-actions-bar.json
npm: npx shadcn-svelte@latest add https://sv-table.vercel.app/r/bulk-actions-bar.json
pnpm: pnpm dlx shadcn-svelte@latest add https://sv-table.vercel.app/r/bulk-actions-bar.json
```

## Usage

```svelte
<script lang="ts">
  import BulkActionsBar from "#lib/components/table/bulk-actions-bar/index.ts";
  import { Button } from "#lib/components/ui/button/index.ts";

  const selectedIds = $derived.by(() =>
    Object.entries(table.atoms.rowSelection.get())
      .filter(([, selected]) => selected)
      .map(([id]) => id)
  );
</script>

<BulkActionsBar
  selectedCount={selectedIds.length}
  onClear={() => table.resetRowSelection(true)}
>
  <Button onclick={() => exportProjects(selectedIds)}>Export</Button>
  <Button variant="destructive" onclick={() => deleteProjects(selectedIds)}>
    Delete
  </Button>
</BulkActionsBar>
```

## Add it to a table

### Step 1: Enable row selection and stable row IDs

Register `rowSelectionFeature` and set `getRowId` to a stable database or application ID.

```ts
const features = tableFeatures({ rowSelectionFeature });

const table = createTable({
  features,
  columns,
  get data() {
    return projects;
  },
  getRowId: (row) => row.id
});
```

### Step 2: Derive selected IDs

Filter for truthy values before counting because selection records can retain keys whose value is `false`.

```ts
const selectedIds = $derived.by(() =>
  Object.entries(table.atoms.rowSelection.get())
    .filter(([, selected]) => selected)
    .map(([id]) => id)
);
```

### Step 3: Add custom actions

Pass the selected count and clear callback, then compose any buttons, menus, dialogs, permission checks, or loading states as children.

```svelte
<BulkActionsBar
  selectedCount={selectedIds.length}
  onClear={() => table.resetRowSelection(true)}
>
  <Button onclick={() => exportProjects(selectedIds)}>Export</Button>
  <Button variant="destructive" onclick={() => deleteProjects(selectedIds)}>
    Delete
  </Button>
</BulkActionsBar>
```

For manual/server pagination, use selected IDs from row-selection state for bulk API calls. The selected row model can only contain rows currently loaded by the client.

## Props

### `bulk-actions-bar.svelte`

| Name            | Type                             | Default                    | Description                                                                        |
| --------------- | -------------------------------- | -------------------------- | ---------------------------------------------------------------------------------- |
| `selectedCount` | `number`                         | required                   | Number of selected items. The bar is rendered only when this is greater than zero. |
| `onClear`       | `() => void`                     | required                   | Called when the built-in clear-selection button is pressed.                        |
| `children`      | `Snippet`                        | required                   | Custom action buttons, menus, dialogs, or other controls.                          |
| `summary`       | `Snippet<[number]>`              | `"{count} items selected"` | Optional custom selected-count content for localization or richer markup.          |
| `clearLabel`    | `string`                         | `"Clear selection"`        | Accessible label and tooltip for the clear button.                                 |
| `class`         | `string`                         | `""`                       | Optional classes for the visible action bar surface.                               |
| `...restProps`  | `HTMLAttributes<HTMLDivElement>` | `—`                        | Additional HTML attributes forwarded to the action bar region.                     |
