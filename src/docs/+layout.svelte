<script lang="ts">
	import Layout, { type LayoutProps } from '$lib/theme/svelte/layout.svelte';

	const navbar: LayoutProps['navbar'] = {
		logo,
		external_links: [
			{
				icon: 'i-simple-icons:github',
				href: 'https://github.com/un-sv/downkit'
			}
		],
		links: { Guides: '/guides/getting-started', Themes: '/themes', Reference: '/reference' },
		toggles: [
			{
				dark_icon: 'i-lucide:moon',
				light_icon: 'i-lucide:sun',
				system_icon: 'i-lucide:computer'
			}
		]
	};

	let { children } = $props();
</script>

<Layout
	{navbar}
	sidebar={{
		'/guide': [{ label: '' }]
	}}
	{children}
/>

{#snippet logo()}
	<a href="/">DownKit</a>
{/snippet}
