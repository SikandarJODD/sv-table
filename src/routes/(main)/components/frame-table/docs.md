# Frame Table

A native table with a rounded panel around the body rows. Give the table a caption when it needs a label or a date range.

## Installation

```sh
pnpm dlx shadcn-svelte@latest add https://sv-table.vercel.app/r/frame-table.json
```

For a manual install, copy the files into your `ui/frame-table` folder and adjust the import paths to match your project.

## Usage

Put column labels in `Header` and data rows in `Body`. Use `Head` with `scope="row"` when a cell names its row.

```svelte
<script lang="ts">
  import * as FrameTable from "#lib/components/ui/frame-table/index.ts";
</script>

<FrameTable.Root>
  <FrameTable.Caption>Files in the current release.</FrameTable.Caption>
  <FrameTable.Header>
    <FrameTable.Row>
      <FrameTable.Head>File</FrameTable.Head>
      <FrameTable.Head align="end">Size</FrameTable.Head>
    </FrameTable.Row>
  </FrameTable.Header>
  <FrameTable.Body>
    <FrameTable.Row>
      <FrameTable.Head scope="row">app.js</FrameTable.Head>
      <FrameTable.Cell align="end">24 KB</FrameTable.Cell>
    </FrameTable.Row>
  </FrameTable.Body>
</FrameTable.Root>
```

## Examples

### With a total

Place `Footer` after `Body`. Match the alignment of the amount column.

```svelte
<FrameTable.Footer>
  <FrameTable.Row>
    <FrameTable.Head scope="row">Total</FrameTable.Head>
    <FrameTable.Cell align="end">$36.00</FrameTable.Cell>
  </FrameTable.Row>
</FrameTable.Footer>
```

### Highlighted row

Set `selected` on a body row to highlight it. Include a status cell so readers can tell what the highlight means.

```svelte
<FrameTable.Row selected>
  <FrameTable.Head scope="row">Stable</FrameTable.Head>
  <FrameTable.Cell>2.8.0</FrameTable.Cell>
  <FrameTable.Cell align="end">Current</FrameTable.Cell>
</FrameTable.Row>
```

## Props

Each part accepts the attributes of its native HTML element.

| Part       | Prop             | Type                                         | Default     | Description                                     |
| ---------- | ---------------- | -------------------------------------------- | ----------- | ----------------------------------------------- |
| Root       | `containerClass` | `ClassValue`                                 | `undefined` | Classes for the rounded scroll container.       |
| Root       | `class`          | `ClassValue`                                 | `undefined` | Classes for the table inside the frame.         |
| Root       | `ref`            | `HTMLTableElement \| null`                   | `null`      | Bindable reference to the table.                |
| Head, Cell | `align`          | `"start" \| "center" \| "end"`               | `"start"`   | Horizontal alignment.                           |
| Head       | `scope`          | `"col" \| "row" \| "colgroup" \| "rowgroup"` | `"col"`     | Identifies the cells that the header describes. |
| Row        | `selected`       | `boolean`                                    | `undefined` | Highlights a row in `Body`.                     |
