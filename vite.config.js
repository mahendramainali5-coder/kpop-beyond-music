import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves the site from /kpop-beyond-music/
export default defineConfig({
  base: '/kpop-beyond-music/',
  plugins: [react()],
  build: {
    outDir: 'dist',
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          charts: ['recharts'],
          geo: ['d3-geo', 'topojson-client'],
        },
      },
    },
  },
});
