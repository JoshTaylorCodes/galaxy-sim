// `npm run build` writes a static bundle to dist/ for hosting (the site copies it to
// public/demos/galaxy-sim/). Vite follows the `new URL(..., import.meta.url)` calls, so
// the tree worker and the WGSL shaders get hashed files of their own.
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    target: 'es2022',
    assetsInlineLimit: 0,
  },
  worker: { format: 'es' },
});
