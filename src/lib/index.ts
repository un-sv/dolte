import { resolve } from 'path';
import { defu } from 'defu';
import type { Plugin as VitePlugin } from 'vite';
import { watch } from 'chokidar';
import fs from 'fs/promises';
import { compile, escapeSvelte, type MdsvexCompileOptions } from 'mdsvex';
import { existsSync } from 'fs';
import { type Plugin as UnifiedPlugin } from 'unified';
import {
	array,
	lazy,
	number,
	object,
	optional,
	record,
	safeParse,
	string,
	type GenericSchema
} from 'valibot';
import { splitByCase } from 'scule';
import { createHighlighter, type BundledTheme, type BundledLanguage } from 'shiki';
import type { DownKitPage } from './context.svelte.ts';
import { debounce, type DebouncedReturn } from 'perfect-debounce';

export interface DownKitConfig {
	title?: string;
	title_template?: string;
	description?: string;
	head?: [string, Record<string, string>] | [string, Record<string, string>, string];
	lang?: string;
	base?: string;
	rewrites?: Record<string, string>;
	docs_dir?: string;
	highlight?: MdsvexCompileOptions['highlight'];
}

type RehypeNode = {
	type: string;
	tagName?: string;
	value?: string;
	properties?: Record<string, string>;
	position?: {
		start: {
			line: number;
			column: number;
			offset: number;
		};
		end: {
			line: number;
			column: number;
			offset: number;
		};
	};
	children?: RehypeNode[];
};

const POSITION_NODE_SCHEMA = object({
	line: number(),
	column: number(),
	offset: number()
});

const REHYPE_NODE_SCHEMA: GenericSchema<RehypeNode> = object({
	type: string(),
	tagName: optional(string()),
	value: optional(string()),
	properties: optional(record(string(), string())),
	position: optional(
		object({
			start: POSITION_NODE_SCHEMA,
			end: POSITION_NODE_SCHEMA
		})
	),
	children: optional(array(lazy(() => REHYPE_NODE_SCHEMA)))
});

export type DownKitHighlightOption = {
	themes?: BundledTheme | { light: BundledTheme; dark: BundledTheme };
	langs?: BundledLanguage[];
};

export function downkitHightlighter(
	options: DownKitHighlightOption = {}
): MdsvexCompileOptions['highlight'] {
	const themes = {
		dark: 'one-dark-pro',
		light: 'one-light'
	};

	if (typeof options.themes === 'object') {
		themes.dark = options.themes.dark;
		themes.light = options.themes.light;
	} else if (typeof options.themes === 'string') {
		themes.dark = options.themes;
		themes.light = options.themes;
	}

	const highlighter = createHighlighter({
		themes: [themes.dark, themes.light],
		langs: options.langs || []
	});

	return {
		highlighter: async (code, lang) => {
			const html = (await highlighter).codeToHtml(code, {
				lang: lang || 'text',
				themes
			});

			return `{@html \`${escapeSvelte(html)}\` }`;
		}
	};
}

export async function downkit(cfg: DownKitConfig = {}): Promise<VitePlugin> {
	const config = defu(cfg, <DownKitConfig>{
		docs_dir: 'docs',
		title_template: ':title',
		plugins: []
	});
	const docs_dir = resolve('./src', config.docs_dir!);
	const routes_dir = resolve('./src/routes');

	if (existsSync(routes_dir)) await fs.rm(routes_dir, { recursive: true });

	// const routes_types = resolve(process.cwd(), '.svelte-kit/types/src/routes');
	// const downkit_routes = resolve(routes_types, DOCS_DIR, '.dolte/routes');
	// if (existsSync(routes_types)) symlinkSync(routes_types, dolte_routes);
	//

	const debounces: Record<string, DebouncedReturn<[ProcessMarkdownOption], unknown>> = {};

	const watcher = watch('.', { cwd: docs_dir }).on('all', async (event, path) => {
		if (!debounces[path]) debounces[path] = debounce(processMarkdown, 25);

		debounces[path]({ config, docs_dir, routes_dir, event, path });
	});

	// stop when it's sveltekit sync
	if (process.argv[1].endsWith('.bin/svelte-kit') && process.argv[2] === 'sync') watcher.close();

	if (process.argv[1] === 'vite' && process.argv[2] === 'build') watcher.close();

	return {
		name: 'vite-plugin-downkit'
	};
}

export type ProcessMarkdownOption = {
	config: DownKitConfig;
	event: string;
	path: string;
	routes_dir: string;
	docs_dir: string;
};

export async function processMarkdown({
	event,
	path,
	config,
	docs_dir,
	routes_dir
}: ProcessMarkdownOption) {
	if (event.includes('Dir')) return;

	const md = resolve(docs_dir, path);
	const page = path.replace(/(\.md|\/index\.md|index\.md)$/, '/+page.svelte');
	const page_dir = resolve(routes_dir, page.split('/').slice(0, -1).join('/'));
	const page_fullpath = resolve(`${routes_dir}/${page}`);

	if (event === 'unlink') {
		if (!path.endsWith('.md')) return fs.rm(page_fullpath);

		const files = await fs.readdir(page_dir);

		if (files.length === 1 && files[0] === '+page.svelte') {
			fs.rm(page_dir, { recursive: true, force: true });
		} else if (existsSync(page_fullpath)) {
			fs.rm(page_fullpath);
		}

		return;
	}

	if (!path.endsWith('.md')) {
		fs.mkdir(page_dir, { recursive: true });
		fs.writeFile(page_fullpath, String(await fs.readFile(md)));

		return;
	}

	fs.mkdir(page_dir, { recursive: true });

	const headings: DownKitPage['headings'] = [];

	const headings_rehype: UnifiedPlugin = () => {
		return (node) => {
			const { success, output } = safeParse(REHYPE_NODE_SCHEMA, node);
			if (!success || !output.children) return;

			for (const [index, child] of Object.entries(output.children)) {
				if (!['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].includes(child?.tagName || '')) continue;
				if (!child.properties) child.properties = {};

				const text = child.children?.[0].value;
				const depth = parseInt((child.tagName || '').slice(1));
				const id = (text || '')
					.split(' ')
					.map((v) => v.trim())
					.filter((v) => v.length)
					.join('-');

				console.log(id);

				if (!text || Number.isNaN(depth)) continue;

				child.properties.id = id;
				headings.push({ id, text, depth });
				output.children[parseInt(index)] = child;
			}

			return output;
		};
	};

	const result = await compile(String(await fs.readFile(md)), {
		extensions: ['.md'],
		rehypePlugins: [headings_rehype],
		highlight: config.highlight
	});
	if (!result) return;

	result.code = removeModuleScript(result.code);

	// HEAD STUFF
	const head: string[] = [];
	const frontmatter: Record<string, string> = (result.data?.fm as Record<string, string>) || {};
	const title = frontmatter.title || config.title;
	const title_template = frontmatter.title_template || config.title_template || ':title';
	head.push(`<title>${title_template.replace(':title', title || '')}</title>`);

	const description = frontmatter.description || config.description;
	if (description) head.push(`<meta name="description" content="${description}">`);

	const head_index = result.code.indexOf('<svelte:head>');
	if (head_index < 0) {
		result.code += `\n<svelte:head>\n${head.join('\n')}\n</svelte:head>`;
	} else {
		result.code = `${result.code.slice(0, head_index + 13)}\n${head.join('\n')}\n${result.code.slice(0, head_index + 13)}`;
	}

	// SCRIPT STUFF
	const script_lines: string[] = [
		'import { setDownKitPage } from "downkit/context";',
		`setDownKitPage(${JSON.stringify({ title, description, frontmatter, headings })});`
	];

	const closing_script_index = result.code.lastIndexOf('</script>');
	if (closing_script_index > -1) {
		result.code = `${result.code.slice(0, closing_script_index)}${script_lines.join('\n')}${result.code.slice(closing_script_index)}`;
	} else if (script_lines) {
		result.code = `<script lang="ts">\n${script_lines.join('\n')}\n</script>${result.code}`;
	}

	// WRITE ROUTE `+page.svelte` FILE
	fs.writeFile(page_fullpath, result.code);
}

export function removeModuleScript(source: string) {
	if (source.indexOf('<script context="module">') < 0) return source;
	return source.slice(source.indexOf('</script>\n') + 10);
}
