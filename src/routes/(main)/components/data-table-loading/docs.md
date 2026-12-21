# Loading State

Skeleton rows that preserve a table layout while its data is loading.

## Installation

```txt
registry: https://sv-table.vercel.app/r/data-table-loading.json
pnpm: pnpm dlx shadcn-svelte@latest add https://sv-table.vercel.app/r/data-table-loading.json
```

## Usage

```svelte
<Table.Body aria-busy={isLoading}>
  {#if isLoading}
    <DataTableLoading columnCount={columns.length} rowCount={5} />
  {:else}
    {#each rows as row (row.id)}
      <!-- Render table rows -->
    {/each}
  {/if}
</Table.Body>
```

## Props

### `data-table-loading.svelte`

| Name          | Type     | Default     | Description                                    |
| ------------- | -------- | ----------- | ---------------------------------------------- |
| `columnCount` | `number` | required    | Number of skeleton cells rendered in each row. |
| `rowCount`    | `number` | `5`         | Number of skeleton rows rendered.              |
| `class`       | `string` | `undefined` | Classes applied to every skeleton bar.         |
