// Simple Name -> simple-name
function toKebabCase(str: string) {
	return str
		.replace(/([a-z])([A-Z])/g, "$1-$2")
		.replace(/[\s_]+/g, "-")
		.toLowerCase();
}

export function toKebabCaseWithPrefix(str: string, prefix: string) {
	const kebabCaseStr = toKebabCase(str);
	return `${prefix}:${kebabCaseStr}`;
}

// kebab-case-book -> Kebab Case Book
export function toCapitalize(str: string) {
	return str
		.split("-")
		.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
		.join(" ");
}
