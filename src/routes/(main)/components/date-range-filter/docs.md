# Date Range Filter

A controlled date-range picker with responsive calendars, optional presets, and explicit clear/apply actions.

## Installation

```txt
registry: https://sv-table.vercel.app/r/date-range-filter.json
npm: npx shadcn-svelte@latest add https://sv-table.vercel.app/r/date-range-filter.json
pnpm: pnpm dlx shadcn-svelte@latest add https://sv-table.vercel.app/r/date-range-filter.json
```

## Basic usage

```svelte
<script lang="ts">
  import DateRangeFilter, {
    type DateRangeFilterValue
  } from "#lib/components/table/date-range-filter/index.ts";

  let range = $state<DateRangeFilterValue | undefined>();
</script>

<DateRangeFilter bind:value={range} title="Created" />
```

The component keeps calendar edits in a draft. The bound value changes only when Apply or Clear is selected.

> In `range-calendar-day.svelte`, if selected dates lose contrast on hover, update both endpoint classes: ~~`hover:text-foreground`~~ → `hover:text-primary-foreground`.

## Connect a TanStack Table column

Register `filterFn_inDateRange`, then store `[start, end]` in the column filter:

```svelte
<script lang="ts">
  import DateRangeFilter, {
    type DateRangeFilterValue
  } from "#lib/components/table/date-range-filter/index.ts";

  const dateColumn = table.getColumn("createdAt")!;
  let range = $state<DateRangeFilterValue | undefined>();

  function changeRange(value: DateRangeFilterValue | undefined) {
    range = value;
    dateColumn.setFilterValue(value ? [value.start, value.end] : undefined);
  }
</script>

<DateRangeFilter value={range} onValueChange={changeRange} title="Created" />
```

## Custom presets

```svelte
<script lang="ts">
  import type { DateRangeFilterPreset } from "#lib/components/table/date-range-filter/index.ts";

  const presets: DateRangeFilterPreset[] = [
    {
      label: "Year to date",
      getValue: (today) => ({
        start: new Date(today.getFullYear(), 0, 1),
        end: today
      })
    }
  ];
</script>

<DateRangeFilter bind:value={range} {presets} />
```

Set `presets={false}` to display only the calendar.

## Calendar only and date limits

```svelte
<DateRangeFilter
  bind:value={range}
  title="Delivery"
  presets={false}
  min={new Date(2026, 0, 1)}
  max={new Date(2026, 11, 31)}
  numberOfMonths={1}
  weekStartsOn={1}
  locale="en-GB"
/>
```

This creates a single-month calendar without presets, limits selection to 2026, and starts weeks on Monday.

## Behavior

- The default presets are Today, Last 7 days, Last 30 days, and This month.
- Preset and calendar choices remain drafts until Apply is selected.
- Clear immediately removes the applied value and closes the popover.
- An active range can also be removed from the clear button beside the trigger.
- Dates are returned at local midnight and both range endpoints are inclusive.
- Two months are shown on desktop by default and one month on mobile.
- `min` and `max` constrain calendar dates and disable presets outside those limits.

## Props

### `date-range-filter.svelte`

| Name             | Type                                | Default               | Description                                                                  |
| ---------------- | ----------------------------------- | --------------------- | ---------------------------------------------------------------------------- |
| `value`          | `DateRangeFilterValue \| undefined` | `undefined`           | Bindable applied range. Draft calendar changes do not update it until Apply. |
| `onValueChange`  | `(value) => void`                   | `undefined`           | Called when a range is applied or cleared.                                   |
| `title`          | `string`                            | `"Date"`              | Filter name displayed in the trigger.                                        |
| `placeholder`    | `string`                            | `"Select date range"` | Trigger text shown before a range is applied.                                |
| `presets`        | `DateRangeFilterPreset[] \| false`  | `default presets`     | Preset choices, or false to render the calendar without presets.             |
| `min`            | `Date`                              | `undefined`           | Earliest selectable date.                                                    |
| `max`            | `Date`                              | `undefined`           | Latest selectable date.                                                      |
| `numberOfMonths` | `number`                            | `2`                   | Months displayed on desktop. Mobile always displays one.                     |
| `weekStartsOn`   | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6`   | `0`                   | First day of the calendar week.                                              |
| `locale`         | `string`                            | `"en-US"`             | Locale for calendar labels and date formatting.                              |
| `clearText`      | `string`                            | `"Clear"`             | Clear action label.                                                          |
| `applyText`      | `string`                            | `"Apply"`             | Apply action label.                                                          |
| `disabled`       | `boolean`                           | `false`               | Disables the filter trigger.                                                 |
| `open`           | `boolean`                           | `false`               | Bindable popover open state.                                                 |
| `class`          | `string`                            | `undefined`           | Classes applied to the trigger button.                                       |
| `contentClass`   | `string`                            | `undefined`           | Classes applied to the popover content.                                      |

`weekStartsOn` uses `0` for Sunday through `6` for Saturday.

### `DateRangeFilterValue`

Defined in `date-range-filter.svelte`.

| Name    | Type                | Default  | Description                             |
| ------- | ------------------- | -------- | --------------------------------------- |
| `start` | `Date \| undefined` | required | Inclusive start date at local midnight. |
| `end`   | `Date \| undefined` | required | Inclusive end date at local midnight.   |

### `DateRangeFilterPreset`

Defined in `date-range-filter.svelte`.

| Name       | Type                                            | Default  | Description                                          |
| ---------- | ----------------------------------------------- | -------- | ---------------------------------------------------- |
| `label`    | `string`                                        | required | Preset button label.                                 |
| `getValue` | `(referenceDate: Date) => DateRangeFilterValue` | required | Builds the preset range from the current local date. |
