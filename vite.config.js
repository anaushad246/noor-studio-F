import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';
import { fileURLToPath } from 'url';

// Recreate __dirname cleanly for ES Modules compatibility
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      // Safely points '@' directly to your 'src' folder
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173, // Default Vite port [cite: 17]
    proxy: {
      // Intercepts all frontend API calls starting with /api/v1 [cite: 17]
      '/api/v1': {
        target: 'http://localhost:8080', // Running Node.js/Express server [cite: 17]
        changeOrigin: true,
        secure: false,
      },
    },
  },
});