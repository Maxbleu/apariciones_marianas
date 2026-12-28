import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  /* rutas relativas: la web funciona igual en la raíz de un dominio que dentro de una carpeta */
  base: './',
  build: {
    /* Three.js y la lista de apariciones pesan lo suyo; por debajo de esto no hay nada que avisar */
    chunkSizeWarningLimit: 1500,
  },
});
