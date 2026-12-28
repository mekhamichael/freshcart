import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api': {
        target: 'https://ecommerce.routemisr.com',
        changeOrigin: true,
        secure: true,
      },
      '/Route-Academy': {
        target: 'https://ecommerce.routemisr.com',
        changeOrigin: true,
        secure: true,
      },
    },
  },
});
