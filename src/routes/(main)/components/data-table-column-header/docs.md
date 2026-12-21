# Column Header

A TanStack Table column heading with sorting, pinning, ordering, and visibility actions.

## Installation

```txt
registry: https://sv-table.vercel.app/r/data-table-column-header.json
npm: npx shadcn-svelte@latest add https://sv-table.vercel.app/r/data-table-column-header.json
pnpm: pnpm dlx shadcn-svelte@latest add https://sv-table.vercel.app/r/data-table-column-header.json
```

## Usage

Create a TanStack Table v9 instance with your columns and data. Each `header` comes from the table’s start, center, or end leaf headers. Pass `header.column` to the component and render the visible cells in the same order.

The menu detects the features configured on the table. Add only the actions your table needs.

<!-- usage-example -->

Click the title to cycle from ascending to descending to unsorted. The action menu provides:

- Asc, Desc, and Reset sort with `rowSortingFeature`
- Pin left, Pin right, and Unpin with `columnPinningFeature`
- Move left and Move right with `columnOrderingFeature`
- Hide with `columnVisibilityFeature`

Move actions reorder the column within its current start, center, or end pinning region. TanStack v9 uses logical `start` and `end` pinning internally; the menu presents these as left and right for the default left-to-right layout.

Pinning updates TanStack's column regions. Sticky positioning and offsets remain the responsibility of the table renderer.

Shift-clicking the title supports multi-column sorting when multi-sort is enabled.

## Props

### `data-table-column-header.svelte`

| Name     | Type              | Default     | Description                                                                                                                 |
| -------- | ----------------- | ----------- | --------------------------------------------------------------------------------------------------------------------------- |
| `column` | `TanStack column` | required    | A TanStack column. Menu actions appear for the sorting, visibility, pinning, and ordering features configured on its table. |
| `title`  | `string`          | required    | The visible and accessible column label.                                                                                    |
| `class`  | `string`          | `undefined` | Optional classes for the root header controls.                                                                              |
