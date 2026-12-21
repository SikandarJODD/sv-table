import FrameTableBodySvelteRaw from "#lib/components/ui/frame-table/frame-table-body.svelte?raw";
import FrameTableCaptionSvelteRaw from "#lib/components/ui/frame-table/frame-table-caption.svelte?raw";
import FrameTableCellSvelteRaw from "#lib/components/ui/frame-table/frame-table-cell.svelte?raw";
import FrameTableFooterSvelteRaw from "#lib/components/ui/frame-table/frame-table-footer.svelte?raw";
import FrameTableHeadSvelteRaw from "#lib/components/ui/frame-table/frame-table-head.svelte?raw";
import FrameTableHeaderSvelteRaw from "#lib/components/ui/frame-table/frame-table-header.svelte?raw";
import FrameTableRowSvelteRaw from "#lib/components/ui/frame-table/frame-table-row.svelte?raw";
import FrameTableSvelteRaw from "#lib/components/ui/frame-table/frame-table.svelte?raw";
import IndexTsRaw from "#lib/components/ui/frame-table/index.ts?raw";

import type {
	ComponentDoc,
	ComponentMeta,
	InstallComponentDocs
} from "#lib/types/structure.ts";
import type { Example } from "#lib/types/example.ts";
import type { SEO } from "#lib/types/seo.ts";
import Preview from "./examples/preview.svelte";
import PreviewCode from "./examples/preview.svelte?raw";
import UsageCode from "./examples/frame-table-usage.svelte?raw";
import HighlightedRow from "./examples/highlighted-row.svelte";
import HighlightedRowCode from "./examples/highlighted-row.svelte?raw";
import WithATotal from "./examples/with-a-total.svelte";
import WithATotalCode from "./examples/with-a-total.svelte?raw";

export const meta: ComponentMeta = {
	id: "frame-table",
	title: "Frame Table",
	description: "A native table with a rounded panel around the body rows.",
	category: "ui"
};

const seo: SEO = {
	title: meta.title,
	description: meta.description,
	keywords: ["Svelte table", "Frame Table", "Tailwind table"]
};

const examples: Example[] = [
	{
		name: "With a total",
		description:
			"Put the total in Footer so the amount stays under its column.",
		preview: WithATotal,
		code: {
			name: "with-a-total.svelte",
			code: WithATotalCode,
			lang: "svelte"
		},
		frame: true,
		previewClass: "min-h-0 p-4 sm:p-6"
	},
	{
		name: "Highlighted row",
		description:
			"Use selected to mark the current row and keep the status visible in a cell.",
		preview: HighlightedRow,
		code: {
			name: "highlighted-row.svelte",
			code: HighlightedRowCode,
			lang: "svelte"
		},
		frame: true,
		previewClass: "min-h-0 p-4 sm:p-6"
	}
];

const install_block: InstallComponentDocs = {
	packages: [],
	install_code: [
		{
			name: "frame-table.svelte",
			code: FrameTableSvelteRaw,
			lang: "svelte",
			isExpand: true
		},
		{
			name: "frame-table-body.svelte",
			code: FrameTableBodySvelteRaw,
			lang: "svelte"
		},
		{
			name: "frame-table-caption.svelte",
			code: FrameTableCaptionSvelteRaw,
			lang: "svelte"
		},
		{
			name: "frame-table-cell.svelte",
			code: FrameTableCellSvelteRaw,
			lang: "svelte"
		},
		{
			name: "frame-table-footer.svelte",
			code: FrameTableFooterSvelteRaw,
			lang: "svelte"
		},
		{
			name: "frame-table-head.svelte",
			code: FrameTableHeadSvelteRaw,
			lang: "svelte"
		},
		{
			name: "frame-table-header.svelte",
			code: FrameTableHeaderSvelteRaw,
			lang: "svelte"
		},
		{
			name: "frame-table-row.svelte",
			code: FrameTableRowSvelteRaw,
			lang: "svelte"
		},
		{ name: "index.ts", code: IndexTsRaw, lang: "typescript" }
	],
	folder_structure:
		"src/\n`-- lib/\n    `-- components/\n        `-- ui/\n            `-- frame-table/\n                |-- frame-table-body.svelte\n                |-- frame-table-caption.svelte\n                |-- frame-table-cell.svelte\n                |-- frame-table-footer.svelte\n                |-- frame-table-head.svelte\n                |-- frame-table-header.svelte\n                |-- frame-table-row.svelte\n                |-- frame-table.svelte\n                `-- index.ts"
};

export const data: ComponentDoc = {
	...meta,
	preview_config: {
		component: Preview,
		code: {
			name: "preview.svelte",
			code: PreviewCode,
			lang: "svelte"
		},
		frame: true,
		show_retry: false,
		class: "min-h-0 p-4 sm:p-8"
	},
	install_block,
	usage: {
		description:
			'Put column labels in Header and data rows in Body. Use Head with scope="row" when a cell names its row.',
		code: [
			{
				name: "frame-table-usage.svelte",
				code: UsageCode,
				lang: "svelte"
			}
		]
	},
	examples,
	seo,
	props: [
		{
			name: "frame-table.svelte",
			desc: "Root also accepts native table attributes.",
			props: [
				{
					name: "containerClass",
					type: "ClassValue",
					default: "undefined",
					description: "Classes for the rounded scroll container."
				},
				{
					name: "class",
					type: "ClassValue",
					default: "undefined",
					description:
						"Classes for the table element inside the frame."
				},
				{
					name: "ref",
					type: "HTMLTableElement | null",
					default: "null",
					description: "Bindable reference to the table element."
				}
			]
		},
		{
			name: "Head and Cell",
			props: [
				{
					name: "align",
					type: '"start" | "center" | "end"',
					default: '"start"',
					description:
						"Horizontal alignment. Use end for amounts and durations."
				},
				{
					name: "scope",
					type: '"col" | "row" | "colgroup" | "rowgroup"',
					default: '"col"',
					description:
						"Head only. Identifies which cells the header describes."
				}
			]
		},
		{
			name: "frame-table-row.svelte",
			props: [
				{
					name: "selected",
					type: "boolean",
					default: "undefined",
					description:
						"Highlights a row in Body. Use a cell to show what the highlight means."
				}
			]
		}
	]
};
