import type { SupportedLanguage } from "#lib/highlighter.js";

export type CodeBlock = {
	name: string;
	code: string;
	lang?: SupportedLanguage;
	isExpand?: boolean;
	highlight?: (number | [number, number])[];
	hideLines?: boolean;
};
