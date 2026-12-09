// Registro e inicio de sesión.
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const SALT_ROUNDS = 10;

function sendError(res, status, code, message) {
  return res.status(status).json({ error: { code, message } });
}

// Arma el usuario que se puede devolver al cliente (sin password)
function toPublicUser(user) {
  return { id: user._id, name: user.name, email: user.email, role: user.role };
}

export async function register(req, res) {
  // Solo se toman estos tres campos: un "role" enviado por el cliente se ignora
  const { name, email, password } = req.body ?? {};

  // Exigir texto evita que lleguen objetos usados para inyección NoSQL
  if (typeof name !== 'string' || typeof email !== 'string' || typeof password !== 'string') {
    return sendError(res, 400, 'BAD_REQUEST', 'name, email y password son obligatorios');
  }
  // bcrypt solo usa los primeros 72 bytes
  if (password.length < 8 || Buffer.byteLength(password) > 72) {
    return sendError(res, 400, 'BAD_REQUEST', 'La contraseña debe tener entre 8 y 72 caracteres');
  }

  try {
    const hash = await bcrypt.hash(password, SALT_ROUNDS);
    const user = await User.create({ name, email, password: hash });
    return res.status(201).json({ user: toPublicUser(user) });
  } catch (error) {
    // 11000: el índice único de email rechazó un duplicado
    if (error.code === 11000) {
      return sendError(res, 409, 'CONFLICT', 'Ya existe una cuenta con ese correo');
    }
    if (error.name === 'ValidationError') {
      return sendError(res, 400, 'BAD_REQUEST', error.message);
    }
    throw error;
  }
}

export async function login(req, res) {
  const { email, password } = req.body ?? {};

  if (typeof email !== 'string' || typeof password !== 'string') {
    return sendError(res, 400, 'BAD_REQUEST', 'email y password son obligatorios');
  }

  const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+password');
  const valid = user && (await bcrypt.compare(password, user.password));

  // Mismo mensaje en ambos casos: no revela si el correo está registrado
  if (!valid) {
    return sendError(res, 401, 'UNAUTHORIZED', 'Correo o contraseña incorrectos');
  }

  const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: '8h',
  });

  return res.status(200).json({ token, user: toPublicUser(user) });
}
