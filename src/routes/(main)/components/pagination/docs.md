# Pagination

Two table pagination components: `pagination` for numbered links and `pagination-arrow` for compact arrow controls. Pagination allows you to divide large amounts of content into smaller chunks across multiple pages.

## Number pagination

Use `pagination` when users should jump between pages directly.

### Install

```txt
registry: https://sv-table.vercel.app/r/pagination.json
npm: npx shadcn-svelte@latest add https://sv-table.vercel.app/r/pagination.json
pnpm: pnpm dlx shadcn-svelte@latest add https://sv-table.vercel.app/r/pagination.json
```

### Usage

```svelte
<script lang="ts">
  import Pagination from "#lib/components/table/pagination/index.ts";

  let currentPage = $state(3);
  const pageCount = 12;

  const canPreviousPage = $derived(currentPage > 1);
  const canNextPage = $derived(currentPage < pageCount);

  function onPrevious() {
    if (!canPreviousPage) return;
    currentPage -= 1;
  }

  function onNext() {
    if (!canNextPage) return;
    currentPage += 1;
  }

  function onGoToPage(page: number) {
    currentPage = page;
  }
</script>

<Pagination
  {currentPage}
  {pageCount}
  {canPreviousPage}
  {canNextPage}
  {onPrevious}
  {onNext}
  {onGoToPage}
/>
```

### Props

#### `pagination.svelte`

| Name              | Type                     | Default  | Description                                                       |
| ----------------- | ------------------------ | -------- | ----------------------------------------------------------------- |
| `currentPage`     | `number`                 | required | Current page number. Use a `1`-based value.                       |
| `pageCount`       | `number`                 | required | Total number of pages.                                            |
| `canPreviousPage` | `boolean`                | required | Disable previous actions when the current page is the first page. |
| `canNextPage`     | `boolean`                | required | Disable next actions when the current page is the last page.      |
| `onPrevious`      | `() => void`             | required | Runs when the previous control is pressed.                        |
| `onNext`          | `() => void`             | required | Runs when the next control is pressed.                            |
| `onGoToPage`      | `(page: number) => void` | required | Runs with a `1`-based page number.                                |
| `siblingCount`    | `number`                 | `1`      | How many page links to show on each side of the active page.      |

## Arrow pagination

Use `pagination-arrow` when you want a compact footer with item range text and arrow buttons.

### Install

```txt
registry: https://sv-table.vercel.app/r/pagination-arrow.json
npm: npx shadcn-svelte@latest add https://sv-table.vercel.app/r/pagination-arrow.json
pnpm: pnpm dlx shadcn-svelte@latest add https://sv-table.vercel.app/r/pagination-arrow.json
packages: @lucide/svelte
```

### Usage

```svelte
<script lang="ts">
  import PaginationArrow from "#lib/components/table/pagination-arrow/index.ts";

  let currentPage = $state(2);
  const pageCount = 8;
  const pageSize = 10;
  const totalRows: number = 73;

  const canPreviousPage = $derived(currentPage > 1);
  const canNextPage = $derived(currentPage < pageCount);
  const firstVisibleRow = $derived(
    totalRows === 0 ? 0 : (currentPage - 1) * pageSize + 1
  );
  const lastVisibleRow = $derived(Math.min(currentPage * pageSize, totalRows));

  function onPrevious() {
    if (!canPreviousPage) return;
    currentPage -= 1;
  }

  function onNext() {
    if (!canNextPage) return;
    currentPage += 1;
  }

  function onGoToPage(page: number) {
    currentPage = page;
  }
</script>

<PaginationArrow
  {currentPage}
  {pageCount}
  {canPreviousPage}
  {canNextPage}
  {onPrevious}
  {onNext}
  {onGoToPage}
  {firstVisibleRow}
  {lastVisibleRow}
  {totalRows}
/>
```

### Props

#### `pagination-arrow.svelte`

| Name              | Type                     | Default  | Description                                                       |
| ----------------- | ------------------------ | -------- | ----------------------------------------------------------------- |
| `currentPage`     | `number`                 | required | Current page number. Use a `1`-based value.                       |
| `pageCount`       | `number`                 | required | Total number of pages.                                            |
| `canPreviousPage` | `boolean`                | required | Disable previous actions when the current page is the first page. |
| `canNextPage`     | `boolean`                | required | Disable next actions when the current page is the last page.      |
| `onPrevious`      | `() => void`             | required | Runs when the previous control is pressed.                        |
| `onNext`          | `() => void`             | required | Runs when the next control is pressed.                            |
| `onGoToPage`      | `(page: number) => void` | required | Runs with a `1`-based page number.                                |
| `siblingCount`    | `number`                 | `1`      | How many page links to show on each side of the active page.      |
| `firstVisibleRow` | `number`                 | required | One-based index of the first visible row.                         |
| `lastVisibleRow`  | `number`                 | required | One-based index of the last visible row.                          |
| `totalRows`       | `number`                 | required | Total rows across all pages.                                      |
| `class`           | `string`                 | `""`     | Optional class for the root navigation wrapper.                   |

## Examples

Coming soon.

## Guides & blogs

- [Design Better Pagination](https://coyleandrew.medium.com/design-better-pagination-a022a3b161e1)
- [Pagination UI Guide](https://www.eleken.co/blog-posts/pagination-ui)
