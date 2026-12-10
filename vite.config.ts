import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Relative base ensures seamless deployment on both Vercel root and GitHub Pages subpaths
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/Birthday-Surprise/',
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
  },
});
