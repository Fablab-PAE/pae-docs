/** What the page holds, from top to bottom: a heading of the "Sur cette page" list, or an illustration. */
export type PageItem = { slug: string } | { illustration: true };

/** The sections with at least one interactive illustration: the nearest heading above each one. */
export function illustratedSections(items: PageItem[]): string[] {
	const found = new Set<string>();
	let section: string | undefined;
	for (const item of items) {
		if ('slug' in item) section = item.slug;
		else if (section !== undefined) found.add(section);
	}
	return [...found];
}
