# Row Actions Menu

An accessible dropdown menu for actions on an individual table row. It renders a compact ellipsis trigger and supports icons, shortcuts, separators, destructive actions, and row-aware hidden or disabled states.

## Installation

```txt
registry: https://sv-table.vercel.app/r/row-actions-menu.json
npm: npx shadcn-svelte@latest add https://sv-table.vercel.app/r/row-actions-menu.json
pnpm: pnpm dlx shadcn-svelte@latest add https://sv-table.vercel.app/r/row-actions-menu.json
```

## Usage

Define actions once and pass the current row from a TanStack Table cell.

```svelte
<script lang="ts">
  import PencilIcon from "@lucide/svelte/icons/pencil";
  import Trash2Icon from "@lucide/svelte/icons/trash-2";
  import RowActionsMenu, {
    type RowAction
  } from "#lib/components/table/row-actions-menu/index.ts";

  type Project = { id: string; name: string; archived: boolean };

  const actions: RowAction<Project>[] = [
    {
      id: "edit",
      label: "Edit project",
      icon: PencilIcon,
      onSelect: (project) => editProject(project.id)
    },
    {
      id: "delete",
      label: "Delete project",
      icon: Trash2Icon,
      variant: "destructive",
      separatorBefore: true,
      disabled: (project) => project.archived,
      onSelect: (project) => deleteProject(project.id)
    }
  ];
</script>

<RowActionsMenu
  row={project}
  {actions}
  label={`Open actions for ${project.name}`}
/>
```

For a TanStack Table column, return it with `renderComponent`:

```ts
{
  id: "actions",
  cell: ({ row }) =>
    renderComponent(RowActionsMenu, {
      row: row.original,
      actions,
      label: `Open actions for ${row.original.name}`
    })
}
```

## Accessibility

The trigger has a configurable accessible label. The underlying dropdown handles focus management, arrow-key navigation, Escape, and focus restoration. Supply a row-specific `label` when multiple menus appear in one table.

The `shortcut` field is a visual hint only; register the actual keyboard shortcut in your application.

## Props

### `row-actions-menu.svelte`

| Name           | Type                           | Default              | Description                                                               |
| -------------- | ------------------------------ | -------------------- | ------------------------------------------------------------------------- |
| `row`          | `T`                            | required             | Current row value passed to action callbacks and state functions.         |
| `actions`      | `RowAction<T>[]`               | required             | Actions rendered in the dropdown menu.                                    |
| `label`        | `string`                       | `"Open row actions"` | Accessible label and tooltip for the ellipsis trigger.                    |
| `menuLabel`    | `string`                       | `undefined`          | Optional heading displayed above the actions.                             |
| `disabled`     | `boolean`                      | `false`              | Disables the trigger. It is also disabled when no visible actions remain. |
| `align`        | `"start" \| "center" \| "end"` | `"end"`              | Alignment of the dropdown relative to its trigger.                        |
| `sideOffset`   | `number`                       | `4`                  | Distance between the trigger and menu in pixels.                          |
| `open`         | `boolean`                      | `false`              | Bindable open state for controlled usage.                                 |
| `class`        | `string`                       | `undefined`          | Classes applied to the trigger button.                                    |
| `contentClass` | `string`                       | `undefined`          | Classes applied to the dropdown content.                                  |

### `RowAction<T>`

Defined in `row-actions-menu.svelte`.

| Name              | Type                               | Default     | Description                                                        |
| ----------------- | ---------------------------------- | ----------- | ------------------------------------------------------------------ |
| `id`              | `string`                           | required    | Stable key for the action.                                         |
| `label`           | `string`                           | required    | Visible menu item text.                                            |
| `onSelect`        | `(row: T) => void`                 | required    | Runs with the current row when selected.                           |
| `icon`            | `Component`                        | `undefined` | Optional Svelte icon component.                                    |
| `shortcut`        | `string`                           | `undefined` | Visual shortcut hint; keyboard behavior remains application-owned. |
| `variant`         | `"default" \| "destructive"`       | `"default"` | Visual treatment for the menu item.                                |
| `disabled`        | `boolean \| ((row: T) => boolean)` | `false`     | Disables the action globally or for the current row.               |
| `hidden`          | `boolean \| ((row: T) => boolean)` | `false`     | Hides the action globally or for the current row.                  |
| `separatorBefore` | `boolean`                          | `false`     | Adds a separator before this action.                               |
