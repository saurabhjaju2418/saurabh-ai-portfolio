import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
  plugins: [react()],
  base: './',
  build: { target: 'es2020', minify: 'oxc', cssMinify: 'lightningcss', sourcemap: false, assetsInlineLimit: 4096, reportCompressedSize: false, chunkSizeWarningLimit: 600 },
});
