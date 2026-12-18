import { defineConfig } from 'vite';

// GitHub Pages 项目站点地址：https://zideer.github.io/joye-u2s2/
export default defineConfig({
  base: '/joye-u2s2/',
  server: {
    port: 5198,
    open: false
  },
  preview: {
    port: 4198
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    chunkSizeWarningLimit: 900
  }
});
