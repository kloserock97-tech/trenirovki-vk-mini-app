import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  esbuild: { jsx: 'automatic' },
  server: { port: 6011, strictPort: true },
  preview: { port: 6011, strictPort: true },
  build: { outDir: 'dist', emptyOutDir: true, target: ['safari15.4', 'chrome108', 'firefox121'] },
});
