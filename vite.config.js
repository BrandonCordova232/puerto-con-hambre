import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './',
  server: { port: 5173, host: true },
  preview: { port: 4173, host: true },
  // MapLibre pesa ~1 MB y se carga aparte, solo en la página del mapa (con la pantalla nueva el bloque queda en ~1,2 MB).
  build: { chunkSizeWarningLimit: 1300 },
});
