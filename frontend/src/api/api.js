// Único lugar que habla con el backend. Las vistas importan apiRequest.
import { getToken } from '../utils/session.js';

// Para cambiar el servidor, se modifica solo esta línea
export const API_BASE_URL = 'http://localhost:4000/api';

// Error con el código HTTP y el mensaje que mandó la API
export class ApiError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

/**
 * Hace un pedido a la API y devuelve el JSON de la respuesta.
 * Ejemplo: await apiRequest('/products?rubro=sauna')
 *          await apiRequest('/products', { method: 'POST', body: producto })
 */
export async function apiRequest(endpoint, options = {}) {
  const { body, headers, ...rest } = options;
  const token = getToken();

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...rest,
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...headers,
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    // fetch solo falla así si no hubo respuesta (servidor apagado, CORS, sin red)
    throw new ApiError(0, 'NETWORK_ERROR', 'No se pudo conectar con el servidor');
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new ApiError(
      response.status,
      data?.error?.code ?? 'HTTP_ERROR',
      data?.error?.message ?? `Error ${response.status}`,
    );
  }

  return data;
}
