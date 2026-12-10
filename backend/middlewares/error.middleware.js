// Respuestas de error uniformes: { error: { code, message } }
import { HttpError } from '../utils/HttpError.js';

// Ninguna ruta coincidió
export function notFoundHandler(req, _res) {
  throw new HttpError(404, 'NOT_FOUND', `No existe la ruta ${req.method} ${req.originalUrl}`);
}

// Traduce errores conocidos de Express y Mongoose a un HttpError
function toHttpError(error) {
  if (error instanceof HttpError) return error;

  if (error.type === 'entity.parse.failed') {
    return new HttpError(400, 'BAD_REQUEST', 'El cuerpo no es un JSON válido');
  }
  // ValidationError: se juntan solo los mensajes de cada campo ("El precio no puede ser negativo")
  if (error.name === 'ValidationError') {
    const messages = Object.values(error.errors).map((fieldError) =>
      fieldError.name === 'CastError'
        ? `Valor inválido para ${fieldError.path}`
        : fieldError.message,
    );
    return new HttpError(400, 'BAD_REQUEST', messages.join('. '));
  }
  if (error.name === 'CastError') {
    return new HttpError(400, 'BAD_REQUEST', `Valor inválido para ${error.path}`);
  }
  // 11000: un índice único rechazó un duplicado
  if (error.code === 11000) {
    const message = error.keyValue?.email
      ? 'Ya existe una cuenta con ese correo'
      : 'Ya existe un registro con esos datos';
    return new HttpError(409, 'CONFLICT', message);
  }

  // Error inesperado: se registra en el servidor y no se filtra al cliente
  console.error(error);
  return new HttpError(500, 'INTERNAL_ERROR', 'Error interno del servidor');
}

// Express reconoce un manejador de errores por sus 4 parámetros
export function errorHandler(error, req, res, next) {
  const { status, code, message } = toHttpError(error);
  res.status(status).json({ error: { code, message } });
}
