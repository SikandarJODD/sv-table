import type { Component } from "svelte";
import type { Example } from "./example";
import type { SEO } from "./seo";
import type { CodeBlock } from "./code";

export type ComponentBadge = "new" | "beta" | "updated" | "deprecated";

export type ComponentMeta = {
	id: string;
	title: string;
	description: string;
	category?: string;
	badge?: ComponentBadge;
};

export type PropDef = {
	name: string;
	type: string;
	default?: string;
	required?: boolean;
	description?: string;
};

export type PropsTable = {
	/** Source filename displayed above the API table. */
	name?: string;
	desc?: string;
	props: PropDef[];
};

export type InstallComponentDocs = {
	install_code?: CodeBlock | CodeBlock[];
	tailwind?: CodeBlock;
	folder_structure?: string;
	packages?: string[];
};

export type ComponentPreview = {
	component: Component;
	code?: CodeBlock | CodeBlock[];
	class?: string;
	frame?: boolean;
	is_centered?: boolean;
	show_retry?: boolean;
};

export type ComponentDoc = ComponentMeta & {
	/** @deprecated Use `preview_config.component` instead. */
	preview?: Component;
	/** @deprecated Use `preview_config.code` instead. */
	preview_code?: CodeBlock | CodeBlock[];
	/** @deprecated Use `preview_config.class` instead. */
	preview_class?: string;
	preview_config?: ComponentPreview;
	install_block?: InstallComponentDocs;
	usage?: {
		description?: string;
		code: CodeBlock[];
	};
	examples?: Example[];
	seo: SEO;
	props?: PropsTable[];
	folder_structure?: string;
};
