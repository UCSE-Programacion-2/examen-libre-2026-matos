// Protección de rutas. Uso: router.post('/', verifyToken, requireAdmin, controlador)
import jwt from 'jsonwebtoken';
import { HttpError } from '../utils/HttpError.js';

// Exige "Authorization: Bearer <token>" y deja los datos del token en req.user
export function verifyToken(req, res, next) {
  const [scheme, token] = (req.headers.authorization ?? '').split(' ');

  if (scheme !== 'Bearer' || !token) {
    throw new HttpError(401, 'UNAUTHORIZED', 'Falta el token de acceso');
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    throw new HttpError(401, 'UNAUTHORIZED', 'Token inválido o vencido');
  }

  next();
}

// Va después de verifyToken
export function requireAdmin(req, res, next) {
  if (req.user?.role !== 'admin') {
    throw new HttpError(403, 'FORBIDDEN', 'Se requiere rol de administrador');
  }

  next();
}
