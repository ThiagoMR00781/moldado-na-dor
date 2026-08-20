import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Em desenvolvimento, o front (Vite, porta 5173) encaminha /api e /uploads
// para o backend simples (server.js, porta 3001) definido em BACKEND_PORT.
const BACKEND_PORT = process.env.BACKEND_PORT || 3001;

// Caminho base dos arquivos publicados. Só importa quando o site fica num
// subcaminho, como o GitHub Pages de "Project Pages"
// (usuario.github.io/nome-do-repo/) — nesse caso é preciso "/nome-do-repo/".
// Em qualquer outro host (Render, domínio próprio, GitHub Pages do tipo
// usuario.github.io), deixe como está: "/".
const BASE_PATH = process.env.VITE_BASE_PATH || '/';

export default defineConfig({
  base: BASE_PATH,
  plugins: [react()],
  server: {
    proxy: {
      '/api': `http://localhost:${BACKEND_PORT}`,
      '/uploads': `http://localhost:${BACKEND_PORT}`,
    },
  },
});
