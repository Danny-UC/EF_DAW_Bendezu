import axios from 'axios';
import { API_BASE_URL, API_TIMEOUT } from '../config/env';

/**
 * Cliente HTTP único de la aplicación.
 * - URL base y timeout tomados de `.env`.
 * - Interceptor de request: agrega cabeceras de trazabilidad.
 * - Interceptor de response: normaliza los errores HTTP a mensajes en español.
 */
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

apiClient.interceptors.request.use(
  (config) => {
    config.headers['X-Client-App'] = 'EventAcad-Web';
    if (process.env.NODE_ENV === 'development') {
      // Traza útil durante las pruebas manuales; no se ejecuta en Jest ni en producción.
      // eslint-disable-next-line no-console
      console.debug(`[API] ${config.method?.toUpperCase()} ${config.url}`);
    }
    return config;
  },
  (error) => Promise.reject(error),
);

const HTTP_ERROR_MESSAGES = {
  400: 'La solicitud contiene datos inválidos. Revisa la información e inténtalo nuevamente.',
  401: 'No tienes autorización para realizar esta operación.',
  403: 'No tienes permisos para realizar esta operación.',
  404: 'No se encontró el recurso solicitado. Es posible que haya sido eliminado.',
  409: 'Ya existe un registro con esos datos.',
  422: 'Los datos enviados no pudieron ser procesados.',
  500: 'Ocurrió un error en el servidor. Inténtalo nuevamente en unos minutos.',
  502: 'El servidor no está disponible en este momento.',
  503: 'El servicio no está disponible temporalmente. Inténtalo más tarde.',
};

export const getErrorMessage = (
  error,
  fallback = 'No se pudo completar la operación. Inténtalo nuevamente.',
) =>
  error?.userMessage ||
  error?.response?.data?.message ||
  error?.response?.data?.error ||
  error?.message ||
  fallback;

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    let message;

    if (error?.code === 'ECONNABORTED' || /timeout/i.test(error?.message || '')) {
      message = 'La solicitud tardó demasiado. Verifica tu conexión e inténtalo nuevamente.';
    } else if (!error?.response) {
      message =
        'No se pudo conectar con el servidor. Verifica que el backend esté en ejecución (npm run api).';
    } else if (status >= 500) {
      message =
        HTTP_ERROR_MESSAGES[status] ||
        'El servidor presentó un problema. Inténtalo nuevamente en unos minutos.';
    } else {
      message =
        HTTP_ERROR_MESSAGES[status] ||
        'No se pudo completar la operación. Revisa los datos e inténtalo nuevamente.';
    }

    // Se conserva la instancia de Axios y se agrega un mensaje apto para la UI.
    error.userMessage = message;
    return Promise.reject(error);
  },
);

export default apiClient;
