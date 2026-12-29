// @ts-check

import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://www.parzello.my.id',
	build: {
		inlineStylesheets: 'always',
	},
	integrations: [react()],
	vite: {
		plugins: [tailwindcss()],
	},
});
