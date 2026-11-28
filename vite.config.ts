import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
// Configurato per deploy su GitHub Pages (repository: pizzerialebontademo)
export default defineConfig({
  base: '/pizzerialebontademo/',
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    target: 'es2020',
  },
});
