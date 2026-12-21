# Number Range Filter

A number range picker with exact inputs, an optional slider, and explicit Apply and Clear actions.

## Installation

```txt
registry: https://sv-table.vercel.app/r/number-range-filter.json
npm: npx shadcn-svelte@latest add https://sv-table.vercel.app/r/number-range-filter.json
pnpm: pnpm dlx shadcn-svelte@latest add https://sv-table.vercel.app/r/number-range-filter.json
```

## Basic usage

```svelte
<script lang="ts">
  import NumberRangeFilter, {
    type NumberRangeFilterValue
  } from "#lib/components/table/number-range-filter/index.ts";

  let range = $state<NumberRangeFilterValue | undefined>();
</script>

<NumberRangeFilter
  bind:value={range}
  title="Price"
  min={0}
  max={5000}
  step={100}
/>
```

Typed values move the slider on blur or Enter. A committed slider change updates both inputs.

## Connect a table column

```svelte
<script lang="ts">
  const priceColumn = table.getColumn("price")!;

  function changeRange(value: NumberRangeFilterValue | undefined) {
    range = value;
    priceColumn.setFilterValue(value ? [value.min, value.max] : undefined);
  }
</script>

<NumberRangeFilter value={range} onValueChange={changeRange} title="Price" />
```

Use TanStack Table's inclusive `filterFn_inNumberRange` filter for the column.

## Inputs only

```svelte
<NumberRangeFilter
  bind:value={range}
  title="Score"
  min={0}
  max={100}
  showSlider={false}
/>
```

Either input may be left empty for an open-ended range.

## Props

### `number-range-filter.svelte`

| Name            | Type                                  | Default             | Description                              |
| --------------- | ------------------------------------- | ------------------- | ---------------------------------------- |
| `value`         | `NumberRangeFilterValue \| undefined` | `undefined`         | Bindable applied range.                  |
| `onValueChange` | `(value) => void`                     | `undefined`         | Called after Apply or Clear.             |
| `title`         | `string`                              | `"Value"`           | Trigger label.                           |
| `placeholder`   | `string`                              | `"Any value"`       | Text shown without a range.              |
| `min`           | `number`                              | `undefined`         | Lowest allowed value.                    |
| `max`           | `number`                              | `undefined`         | Highest allowed value.                   |
| `step`          | `number`                              | `1`                 | Input and slider increment.              |
| `showSlider`    | `boolean`                             | `true`              | Shows the slider when min and max exist. |
| `formatValue`   | `(value: number) => string`           | `Intl.NumberFormat` | Formats displayed numbers.               |
| `locale`        | `string`                              | `"en-US"`           | Default number format locale.            |
| `minimumText`   | `string`                              | `"Minimum"`         | Label for the lower-bound input.         |
| `maximumText`   | `string`                              | `"Maximum"`         | Label for the upper-bound input.         |
| `clearText`     | `string`                              | `"Clear"`           | Label for the Clear button.              |
| `applyText`     | `string`                              | `"Apply"`           | Label for the Apply button.              |
| `disabled`      | `boolean`                             | `false`             | Disables the trigger.                    |
| `open`          | `boolean`                             | `false`             | Bindable popover state.                  |
| `class`         | `string`                              | `undefined`         | CSS classes for the trigger.             |
| `contentClass`  | `string`                              | `undefined`         | CSS classes for the popover content.     |

### `NumberRangeFilterValue`

Defined in `number-range-filter.svelte`.

| Name  | Type                  | Default  | Description            |
| ----- | --------------------- | -------- | ---------------------- |
| `min` | `number \| undefined` | required | Inclusive lower value. |
| `max` | `number \| undefined` | required | Inclusive upper value. |
