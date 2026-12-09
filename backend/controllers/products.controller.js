// Consultas públicas del catálogo y escritura para administradores.
import Product from '../models/Product.js';
import { HttpError } from '../utils/HttpError.js';

const TEXT_FILTERS = ['category', 'rubro', 'temperaturaModo'];

// Únicos campos que el cliente puede escribir (no _id ni las fechas)
const EDITABLE_FIELDS = [
  'name',
  'price',
  'category',
  'description',
  'image',
  'rubro',
  'temperaturaModo',
  'duracionOPeso',
  'aptoSinTACC',
  'stock',
];

function pickFields(body = {}) {
  return Object.fromEntries(
    EDITABLE_FIELDS.filter((field) => body[field] !== undefined).map((field) => [
      field,
      body[field],
    ]),
  );
}

// Traduce los query params a un filtro de MongoDB. Se combinan con "Y".
function buildFilter(query) {
  const filter = {};

  for (const field of TEXT_FILTERS) {
    // Solo texto: un parámetro repetido llega como array y se ignora
    if (typeof query[field] === 'string' && query[field] !== '') {
      filter[field] = query[field];
    }
  }

  if (query.aptoSinTACC === 'true') {
    filter.aptoSinTACC = true;
  }

  return filter;
}

export async function listProducts(req, res) {
  const items = await Product.find(buildFilter(req.query)).sort({ category: 1, name: 1 });
  res.status(200).json({ items });
}

export async function getProduct(req, res) {
  const item = await Product.findById(req.params.id);

  if (!item) {
    throw new HttpError(404, 'NOT_FOUND', 'Producto no encontrado');
  }

  res.status(200).json({ item });
}

export async function createProduct(req, res) {
  // Si faltan datos o son inválidos, Mongoose lanza ValidationError => 400
  const item = await Product.create(pickFields(req.body));
  res.status(201).json({ item });
}

// Sirve para PUT y PATCH: modifica solo los campos enviados
export async function updateProduct(req, res) {
  const changes = pickFields(req.body);

  if (Object.keys(changes).length === 0) {
    throw new HttpError(400, 'BAD_REQUEST', 'No se envió ningún campo para modificar');
  }

  const item = await Product.findByIdAndUpdate(req.params.id, changes, {
    new: true, // devuelve el documento ya modificado
    runValidators: true, // al editar, Mongoose no valida si no se pide
  });

  if (!item) {
    throw new HttpError(404, 'NOT_FOUND', 'Producto no encontrado');
  }

  res.status(200).json({ item });
}

export async function deleteProduct(req, res) {
  const item = await Product.findByIdAndDelete(req.params.id);

  if (!item) {
    throw new HttpError(404, 'NOT_FOUND', 'Producto no encontrado');
  }

  res.status(200).json({ item });
}
