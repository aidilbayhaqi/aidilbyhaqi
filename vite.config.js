import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import { resolve } from 'node:path';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        home: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'about/index.html'),
        portfolio: resolve(__dirname, 'portfolio/index.html'),
        creator: resolve(__dirname, 'creator/index.html'),
        contact: resolve(__dirname, 'contact/index.html'),
      },
    },
  },
});
