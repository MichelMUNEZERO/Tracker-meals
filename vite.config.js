import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

/** @type {import('vite').UserConfig} */
export default defineConfig({
	plugins: [sveltekit()],
	build: {
		// exceljs ships a ~1MB browser bundle; it is loaded only via dynamic import.
		chunkSizeWarningLimit: 1100,
		rolldownOptions: {
			checks: {
				eval: false
			}
		}
	}
});
