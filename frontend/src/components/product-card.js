// Crea la tarjeta de un producto con nodos del DOM.
// Se usa textContent (no innerHTML) para que un texto del servidor nunca se ejecute como HTML.
import { formatPrice, productImage, RUBRO_LABELS, TEMPERATURA_LABELS } from '../utils/format.js';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function createProductCard(product) {
  const item = el('li');
  const card = el('article', 'card');

  const img = el('img', 'card-image');
  img.src = productImage(product);
  img.alt = `Ilustración de ${product.name}`;
  img.width = 400;
  img.height = 260;
  img.loading = 'lazy';

  const body = el('div', 'card-body');
  const badge = el('span', `badge badge-${product.rubro}`, RUBRO_LABELS[product.rubro]);
  const title = el('h3', '', product.name);

  const attributes = el('ul', 'card-attributes');
  const values = [product.duracionOPeso, TEMPERATURA_LABELS[product.temperaturaModo]];
  if (product.aptoSinTACC) values.push('Sin TACC');
  for (const value of values) attributes.append(el('li', '', value));

  const price = el('p', 'card-price', formatPrice(product.price));

  const actions = el('div', 'card-actions');
  const detail = el('a', 'btn btn-secondary', 'Ver detalle');
  detail.href = `detalle.html?id=${encodeURIComponent(product._id)}`;
  detail.append(el('span', 'sr-only', ` de ${product.name}`));

  const add = el('button', 'btn btn-primary', 'Agregar al carrito');
  add.type = 'button';
  add.dataset.addToCart = product._id;
  add.disabled = product.stock === 0;
  add.append(el('span', 'sr-only', `: ${product.name}`));

  actions.append(detail, add);
  body.append(badge, title, attributes, price, actions);
  card.append(img, body);
  item.append(card);
  return item;
}
