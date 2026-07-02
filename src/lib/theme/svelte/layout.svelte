<script module lang="ts">
	import { type Component, type Snippet, onMount } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { downkit_page } from 'downkit/context';
	import { App, Icon, isSnippet, Button, type ButtonProps } from 'uisv';
	import { page } from '$app/state';
	import { cn } from 'tailwind-variants';
	import { setMode, mode, userPrefersMode, systemPrefersMode, toggleMode } from 'uisv/mode';
	import defu from 'defu';
	import 'virtual:uno.css';
	import './layout.css';
	import { ScrollState } from 'runed';

	type Hero = {
		name?: string;
		text?: string;
		action?: {
			text?: string;
			href?: string;
		};
		image?: {
			src?: string;
			alt?: string;
		};
	};

	type Feature = {
		icon?: string;
		title?: string;
		details?: string;
	};

	export type NavigationItem = {
		label: string;
		href?: string;
		target?: string;
		collapsed?: boolean;
		children?: NavigationItem[];
	};

	export type LayoutProps = {
		sidebar?: NavigationItem[] | Record<string, NavigationItem[]>;
		navbar?: {
			links?: Record<string, string | Record<string, string>>;
			logo?: Component | Snippet;
			toggles?: Array<
				| ButtonProps
				| {
						dark_icon: string;
						light_icon: string;
						system_icon: string;
				  }
			>;
			external_links?: Array<ButtonProps>;
		};
		children?: Snippet;
		toc?: boolean;
		ui?: {
			navbar?: ClassValue;
			article?: ClassValue;
			sidebar?: ClassValue;
			main?: ClassValue;
			toc?: ClassValue;
			footer?: ClassValue;
			external_link?: ClassValue;
			link?: ClassValue;
		};
	};
</script>

<script lang="ts">
	let { sidebar, navbar, children, toc = true, ui = {} }: LayoutProps = $props();

	let top_most_heading = $state(0);
	const scroll_state = new ScrollState({ element: () => document });

	$effect(() => {
		const headings = document.querySelectorAll<HTMLElement>('h1,h2,h3,h4,h5,h6');
		let most_top_y = 0;

		for (const [index, el] of headings.entries()) {
		}

		// console.log(scroll_state.y,scroll_state.);
	});
</script>

<svelte:head>
	<title>{downkit_page.current.title}</title>
</svelte:head>

<App>
	<a href="#main" class="absolute -top-1/2 left-2 focus:top-2 outline-primary bg-surface-base p-2">
		Skip to main content
	</a>

	{#if navbar}
		<nav
			class={cn(
				'bg-surface-base dark:bg-surface-muted shadow px-10 flex gap-4 items-center',
				ui.navbar
			)}
		>
			{#if isSnippet(navbar.logo)}
				{@render navbar.logo()}
			{:else}
				<Icon name={navbar.logo} />
			{/if}

			{#each Object.entries(navbar?.links || []) as [label, item], idx (idx)}
				{#if typeof item === 'string'}
					<a
						href={item}
						class={cn(
							'h-15 inline-flex items-center justify-center px-2 border-b transition',
							page.url.pathname === item
								? 'border-primary text-primary'
								: 'border-transparent hover:border-surface/25',
							ui.link
						)}
					>
						{label}
					</a>
				{:else}
					<!-- TODO: Dropdown links -->
				{/if}
			{/each}

			<span class="grow"></span>

			{#each navbar.external_links as link, idx (idx)}
				<Button
					variant="link"
					icon={link.icon}
					href={link.href || undefined}
					target="_blank"
					class={cn('text-xl', ui.external_link)}
				/>
			{/each}

			{#each navbar.toggles as btn, idx (idx)}
				{#if 'icon' in btn}
					<Button
						{...btn}
						variant="outline"
						icon={btn.icon}
						href={btn.href || undefined}
						target="_blank"
						ui={{ base: cn('text-xl', ui.external_link) }}
					/>
				{:else if 'dark_icon' in btn}
					<Button
						{...defu(btn, <ButtonProps>{
							variant: 'outline',
							color: 'surface',
							icon: {
								dark: btn.dark_icon,
								light: btn.light_icon,
								system: btn.system_icon
							}[mode.current || 'system'],
							onclick() {
								console.log(userPrefersMode.current, mode.current, systemPrefersMode.current);
								if (mode.current === systemPrefersMode.current) toggleMode();
								else setMode('system');
							},
							ui: {
								base: [
									'shadow-md border-0 inset-shadow-xs inset-shadow-white/10 transition-all',
									'hover:shadow hover:bg-initial hover:inset-shadow-white/1',
									'active:shadow-none active:inset-shadow-sm active:inset-shadow-black/25'
								],
								icon: 'size-5'
							}
						})}
					/>
				{/if}
			{/each}
		</nav>
	{/if}

	<article class="container mx-auto flex pt-16">
		{#if sidebar}
			<aside class="grow max-w-2xs"></aside>
		{/if}

		<main id="main" class="px-8 grow">
			{#if downkit_page.current.frontmatter?.layout === 'home'}
				{@const hero = (downkit_page.current.frontmatter?.hero || {}) as Hero}
				{@const features = (downkit_page.current.frontmatter?.features || []) as Feature[]}
				{@const breadcrumbs = (downkit_page.current.frontmatter?.breadcrumbs || []) as string[]}

				{breadcrumbs}
				<div>
					<div>
						<p></p>
						<a href={hero?.action?.href}>
							{hero?.action?.text}
						</a>
					</div>
					<div>
						<img src="" alt="" />
					</div>
				</div>

				<div>
					{#each features as feature, idx (idx)}
						<div>
							{JSON.stringify(feature)}
						</div>
					{/each}
				</div>
			{:else}
				<header class="pb-8">
					<h1>{downkit_page.current.title}</h1>
				</header>
			{/if}

			{@render children?.()}
		</main>

		{#if toc && downkit_page.current.headings}
			{@const headings = downkit_page.current.headings}

			<aside class="grow max-w-2xs">
				<h3 class="mt-0">On this page</h3>

				<ul>
					{#each downkit_page.current.headings as heading, idx (idx)}
						<li>
							<a
								href="#{heading.id}"
								class={[
									'block text-label-highlighted underline',
									top_most_heading === idx ? '' : 'underline-transparent'
								]}
							>
								{heading.text}
							</a>
						</li>
					{/each}
				</ul>
			</aside>
		{/if}
	</article>

	<footer></footer>
</App>
