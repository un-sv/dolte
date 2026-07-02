import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { downkit, downkitHightlighter } from './src/lib/index.ts';
import { plugins } from './src/lib/theme/svelte/index.ts';

export default defineConfig({
	plugins: [
		sveltekit(),
		downkit({
			title: 'DownKit',
			highlight: downkitHightlighter({ langs: ['sh', 'ts', 'svelte'] })
		}),
		plugins()
	]
});
