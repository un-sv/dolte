export interface DownKitPage {
	title?: string;
	description?: string;
	frontmatter?: Record<string, unknown>;
	headings?: Array<{ id: string; text: string; depth: number }>;
}

export const downkit_page = $state<{ current: DownKitPage }>({ current: {} });

export function setDownKitPage(page: DownKitPage) {
	downkit_page.current = page;
}
