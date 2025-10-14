import vue from '@vitejs/plugin-vue';
import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
// import vueDevTools from 'vite-plugin-vue-devtools'

// https://vitejs.dev/config/
export default defineConfig({
  envPrefix: ['VITE_', 'MGNL_'],
  plugins: [
    vue(),
    // vueDevTools()
  ],
  server: {
    port: 8181,
    strictPort: true,
  },
  preview: {
    port: 8181,
    strictPort: true,
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
});
