import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Relative base: works at Cloudflare Pages root AND GitHub Pages subpath.
  base: './',
});
