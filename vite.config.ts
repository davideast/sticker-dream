// TODO: Upgrade this project to use the Astro Framework with React as the component system.
import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    port: 7767,
    host: true,
    allowedHosts: ['local.wesbos.com'],
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
});

