// Rechaza ids mal formados antes de consultar la base.
import mongoose from 'mongoose';
import { HttpError } from '../utils/HttpError.js';

export function validateObjectId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    throw new HttpError(400, 'BAD_REQUEST', 'El id no es válido');
  }

  next();
}
