---
breadcrumbs:
  - downkit
  - Introduction
title: Getting Started
---

DownKit is a pre-preproccessor that turns markdown content into SvelteKit routes.

## Installation

```sh
npm i -D downkit
# pnpm i -D downkit
# bun i -D downkit
```

## Vite setup

Import the `downkit` Vite plugin, as well as any theme plugins you choose. The available themes are `svelte`, `bits`, and `melt`.

```ts
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { downkit } from 'downkit';
// import { plugins } from 'downkit/theme/svelte';

export default defineConfig({
	plugins: [sveltekit(), downkit(), /* plugins() */]
});
```

## Layout setup

In `src/docs/+layout.svelte`:

```svelte
<script lang="ts">
	import Layout from 'downkit/theme/svelte/layout.svelte';
	// import Layout from 'downkit/theme/bits/layout.svelte';
	// import Layout from 'downkit/theme/melt/layout.svelte';
	
	let { children } = $props();
</script>

<Layout {children} />
```

Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus, sunt. Incidunt perspiciatis

totam debitis, quos molestiae non ratione omnis optio nemo aliquid! Sint necessitatibus totam

nostrum. Quasi ipsam atque recusandae?

Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus, sunt. Incidunt perspiciatis

totam debitis, quos molestiae non ratione omnis optio nemo aliquid! Sint necessitatibus totam

nostrum. Quasi ipsam atque recusandae?

Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus, sunt. Incidunt perspiciatis

totam debitis, quos molestiae non ratione omnis optio nemo aliquid! Sint necessitatibus totam

nostrum. Quasi ipsam atque recusandae?

Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus, sunt. Incidunt perspiciatis

totam debitis, quos molestiae non ratione omnis optio nemo aliquid! Sint necessitatibus totam

nostrum. Quasi ipsam atque recusandae?

Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus, sunt. Incidunt perspiciatis

totam debitis, quos molestiae non ratione omnis optio nemo aliquid! Sint necessitatibus totam

nostrum. Quasi ipsam atque recusandae?

Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus, sunt. Incidunt perspiciatis

totam debitis, quos molestiae non ratione omnis optio nemo aliquid! Sint necessitatibus totam

nostrum. Quasi ipsam atque recusandae?

Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus, sunt. Incidunt perspiciatis

totam debitis, quos molestiae non ratione omnis optio nemo aliquid! Sint necessitatibus totam

nostrum. Quasi ipsam atque recusandae?

Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus, sunt. Incidunt perspiciatis

totam debitis, quos molestiae non ratione omnis optio nemo aliquid! Sint necessitatibus totam

nostrum. Quasi ipsam atque recusandae?

Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus, sunt. Incidunt perspiciatis

totam debitis, quos molestiae non ratione omnis optio nemo aliquid! Sint necessitatibus totam

nostrum. Quasi ipsam atque recusandae?

Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus, sunt. Incidunt perspiciatis

totam debitis, quos molestiae non ratione omnis optio nemo aliquid! Sint necessitatibus totam

nostrum. Quasi ipsam atque recusandae?

Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus, sunt. Incidunt perspiciatis

totam debitis, quos molestiae non ratione omnis optio nemo aliquid! Sint necessitatibus totam

nostrum. Quasi ipsam atque recusandae?

Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus, sunt. Incidunt perspiciatis

totam debitis, quos molestiae non ratione omnis optio nemo aliquid! Sint necessitatibus totam

nostrum. Quasi ipsam atque recusandae?

Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus, sunt. Incidunt perspiciatis

totam debitis, quos molestiae non ratione omnis optio nemo aliquid! Sint necessitatibus totam

nostrum. Quasi ipsam atque recusandae?

Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus, sunt. Incidunt perspiciatis

totam debitis, quos molestiae non ratione omnis optio nemo aliquid! Sint necessitatibus totam

nostrum. Quasi ipsam atque recusandae?

Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus, sunt. Incidunt perspiciatis

totam debitis, quos molestiae non ratione omnis optio nemo aliquid! Sint necessitatibus totam

nostrum. Quasi ipsam atque recusandae?

Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus, sunt. Incidunt perspiciatis

totam debitis, quos molestiae non ratione omnis optio nemo aliquid! Sint necessitatibus totam

nostrum. Quasi ipsam atque recusandae?

Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus, sunt. Incidunt perspiciatis

totam debitis, quos molestiae non ratione omnis optio nemo aliquid! Sint necessitatibus totam

nostrum. Quasi ipsam atque recusandae?

Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus, sunt. Incidunt perspiciatis

totam debitis, quos molestiae non ratione omnis optio nemo aliquid! Sint necessitatibus totam

nostrum. Quasi ipsam atque recusandae?

Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus, sunt. Incidunt perspiciatis

totam debitis, quos molestiae non ratione omnis optio nemo aliquid! Sint necessitatibus totam

nostrum. Quasi ipsam atque recusandae?

Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus, sunt. Incidunt perspiciatis

totam debitis, quos molestiae non ratione omnis optio nemo aliquid! Sint necessitatibus totam

nostrum. Quasi ipsam atque recusandae?

Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus, sunt. Incidunt perspiciatis

totam debitis, quos molestiae non ratione omnis optio nemo aliquid! Sint necessitatibus totam

nostrum. Quasi ipsam atque recusandae?

Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus, sunt. Incidunt perspiciatis

totam debitis, quos molestiae non ratione omnis optio nemo aliquid! Sint necessitatibus totam

nostrum. Quasi ipsam atque recusandae?

Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus, sunt. Incidunt perspiciatis

totam debitis, quos molestiae non ratione omnis optio nemo aliquid! Sint necessitatibus totam

nostrum. Quasi ipsam atque recusandae?

Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus, sunt. Incidunt perspiciatis

totam debitis, quos molestiae non ratione omnis optio nemo aliquid! Sint necessitatibus totam

nostrum. Quasi ipsam atque recusandae?

Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus, sunt. Incidunt perspiciatis

totam debitis, quos molestiae non ratione omnis optio nemo aliquid! Sint necessitatibus totam

nostrum. Quasi ipsam atque recusandae?

Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus, sunt. Incidunt perspiciatis

totam debitis, quos molestiae non ratione omnis optio nemo aliquid! Sint necessitatibus totam

nostrum. Quasi ipsam atque recusandae?

Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus, sunt. Incidunt perspiciatis

totam debitis, quos molestiae non ratione omnis optio nemo aliquid! Sint necessitatibus totam

nostrum. Quasi ipsam atque recusandae?
