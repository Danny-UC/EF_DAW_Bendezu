/**
 * Configuración central de entorno.
 *
 * En desarrollo y producción, Vite reemplaza `process.env.VITE_*` por los
 * valores leídos de `.env` (ver `vite.config.js`). En Jest, `dotenv` carga el
 * mismo archivo antes de ejecutar las pruebas. Así, una sola fuente de verdad
 * define la URL del backend para la aplicación y para los tests.
 */
export const API_BASE_URL =
  process.env.VITE_API_URL || 'http://localhost:3001';

export const API_TIMEOUT = Number(process.env.VITE_API_TIMEOUT || 10000);

export const ENVIRONMENT = process.env.NODE_ENV || 'development';
