import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// Vite carga .env y expone las variables en tiempo de build.
// Se inyectan como process.env.VITE_* para que el mismo código funcione
// tanto en el navegador (Vite) como en Jest (Node + dotenv).
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const apiUrl = env.VITE_API_URL || 'http://localhost:3001';
  const apiTimeout = env.VITE_API_TIMEOUT || '10000';

  return {
    plugins: [react()],
    define: {
      'process.env.VITE_API_URL': JSON.stringify(apiUrl),
      'process.env.VITE_API_TIMEOUT': JSON.stringify(apiTimeout),
    },
    server: {
      port: 5173,
      strictPort: true,
      open: false,
    },
    preview: {
      port: 4173,
      strictPort: true,
    },
  };
});
