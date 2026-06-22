import { defineConfig } from 'vitest/config';
import { svelte } from '@sveltejs/vite-plugin-svelte';

export default defineConfig({
	// GitHub Pages serves this fork at https://jurjendevries.github.io/kanbanstr/
	// so assets must resolve under the /kanbanstr/ subpath. Set to '/' for a
	// custom root domain.
	base: '/kanbanstr/',
	plugins: [svelte()],
	// Tell Vitest to use the `browser` entry points in `package.json` files, even though it's running in Node
	resolve: process.env.VITEST
		? {
				conditions: ['browser']
			}
		: undefined,
	test: {
		environment: 'jsdom',
		coverage: {
			enabled: true
		}
	}
}); 