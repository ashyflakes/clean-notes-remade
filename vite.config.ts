import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import babel from '@rolldown/plugin-babel';
import { defineConfig } from 'vite';
import * as path from 'node:path';

// https://vite.dev/config/
export default defineConfig({
	plugins: [react(), babel({ presets: [reactCompilerPreset()] })],
	resolve: {
		alias: {
			'@': path.resolve(import.meta.dirname, './src'),
			'@reusable': path.resolve(
				import.meta.dirname,
				'./src/components/reusable',
			),
			'@individual': path.resolve(
				import.meta.dirname,
				'./src/components/individual',
			),
		},
	},
});
