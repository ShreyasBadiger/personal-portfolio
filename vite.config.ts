import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // GitHub Pages project site is served from https://<user>.github.io/personal-portfolio/
  base: '/personal-portfolio/',
  plugins: [react()],
  build: {
    // GitHub Pages branch deployment can serve /(root) or /docs, not /dist
    outDir: 'docs',
    emptyOutDir: true,
  },
  server: {
    port: 5173,
    strictPort: true,
  },
  preview: {
    port: 4173,
    strictPort: true,
  },
});
