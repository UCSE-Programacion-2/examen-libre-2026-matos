// Consultas públicas del catálogo.
import Product from '../models/Product.js';
import { HttpError } from '../utils/HttpError.js';

const TEXT_FILTERS = ['category', 'rubro', 'temperaturaModo'];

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
