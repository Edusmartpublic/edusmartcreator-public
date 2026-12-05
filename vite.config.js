import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
    strictPort: true
  },
  build: {
    target: 'es2022',
    rollupOptions: {
      input: {
        main: 'index.html',
        register: 'register.html',
        store: 'store.html',
        dashboard: 'dashboard/index.html',
        settings: 'dashboard/settings.html',
        products: 'dashboard/products.html',
        categories: 'dashboard/categories.html',
        websites: 'dashboard/websites.html',
        about: 'dashboard/about.html'
      }
    }
  }
});
