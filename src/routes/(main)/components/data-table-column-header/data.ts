import type { ComponentDoc } from "#lib/types/structure.ts";
import DataTableColumnHeaderCode from "$table/data-table-column-header/data-table-column-header.svelte?raw";
import DataTableColumnHeaderIndexCode from "$table/data-table-column-header/index.ts?raw";
import UsageCode from "./examples/column-header-usage.svelte?raw";
import Preview from "./examples/data-table-column-header-preview.svelte";
import PreviewCode from "./examples/data-table-column-header-preview.svelte?raw";

const title = "Column Header";
const description =
	"A table heading with sorting, pinning, ordering, and visibility actions.";

export const data = {
	id: "data-table-column-header",
	title,
	description,
	seo: {
		title,
		description,
		keywords: [
			"data table column header",
			"svelte table sorting",
			"tanstack table",
			"column actions"
		]
	},
	preview_config: {
		component: Preview,
		code: {
			name: "data-table-column-header-preview.svelte",
			lang: "svelte",
			code: PreviewCode
		},
		frame: true,
		is_centered: false,
		class: "min-h-96 p-4 md:p-6"
	},
	install_block: {
		install_code: [
			{
				name: "table/data-table-column-header/data-table-column-header.svelte",
				lang: "svelte",
				code: DataTableColumnHeaderCode,
				isExpand: true
			},
			{
				name: "table/data-table-column-header/index.ts",
				lang: "typescript",
				code: DataTableColumnHeaderIndexCode
			}
		],
		folder_structure: `src/
└── lib/
    └── components/
        └── table/
            └── data-table-column-header/
                ├── data-table-column-header.svelte
                └── index.ts`
	},
	usage: {
		description:
			"Create a TanStack Table v9 instance from your columns and data. Loop over its leaf headers and pass each header’s column to the component. Render the visible cells in the same pinning order so they stay under the right headings.",
		code: [
			{
				name: "column-header-usage.svelte",
				lang: "svelte",
				code: UsageCode
			}
		]
	},
	props: [
		{
			name: "data-table-column-header.svelte",
			props: [
				{
					name: "column",
					type: "TanStack column",
					default: "required",
					required: true,
					description:
						"A TanStack column. Menu actions appear for the sorting, visibility, pinning, and ordering features configured on its table."
				},
				{
					name: "title",
					type: "string",
					default: "required",
					required: true,
					description: "The visible and accessible column label."
				},
				{
					name: "class",
					type: "string",
					default: "undefined",
					description:
						"Optional classes for the root header controls."
				}
			]
		}
	]
} satisfies ComponentDoc;
