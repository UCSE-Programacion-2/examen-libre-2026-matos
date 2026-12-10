// Ficha de detalle.html: lee ?id= de la URL y muestra el producto real.
import { apiRequest } from '../api/api.js';
import { showToast } from '../components/toast.js';
import { addToCart } from '../utils/cart-storage.js';
import {
  CATEGORY_LABELS,
  formatPrice,
  productImage,
  RUBRO_LABELS,
  TEMPERATURA_LABELS,
} from '../utils/format.js';

const status = document.querySelector('#detail-status');
const detail = document.querySelector('#product-detail');
const notFound = document.querySelector('#product-not-found');
const form = document.querySelector('#add-to-cart');
const quantity = document.querySelector('#quantity');

// Escribe un texto en el elemento con ese id (textContent evita XSS)
function setText(id, text) {
  document.querySelector(`#${id}`).textContent = text;
}

function showNotFound(message) {
  status.hidden = true;
  detail.hidden = true;
  notFound.hidden = false;
  setText('not-found-message', message);
  document.title = 'Producto no encontrado | Termo & Frío';
}

function renderProduct(product) {
  const image = document.querySelector('#product-image');
  image.src = productImage(product);
  image.alt = `Ilustración de ${product.name}`;

  const badge = document.querySelector('#product-badge');
  badge.className = `badge badge-${product.rubro}`;
  badge.textContent = RUBRO_LABELS[product.rubro];

  setText('product-name', product.name);
  setText('product-category', CATEGORY_LABELS[product.category]);
  setText('product-description', product.description);
  setText('product-price', formatPrice(product.price));
  setText('product-rubro', RUBRO_LABELS[product.rubro]);
  setText('product-temperatura', TEMPERATURA_LABELS[product.temperaturaModo]);
  setText('product-duracion', product.duracionOPeso);
  setText('product-tacc', product.aptoSinTACC ? 'Sí' : 'No');
  setText('product-stock', product.stock > 0 ? product.stock : 'Sin stock');

  // No se puede pedir más que el stock disponible
  quantity.max = product.stock;
  const sinStock = product.stock === 0;
  quantity.disabled = sinStock;
  form.querySelector('button').disabled = sinStock;
  form.onsubmit = (event) => {
    event.preventDefault();
    const added = addToCart(product, Number(quantity.value));
    showToast(
      added ? `Agregaste ${added} al carrito` : 'Ya tenés en el carrito todo el stock disponible',
    );
  };

  document.title = `${product.name} | Termo & Frío`;
  status.hidden = true;
  detail.hidden = false;
}

async function loadProduct() {
  const id = new URLSearchParams(window.location.search).get('id');

  if (!id) {
    showNotFound('No se indicó qué producto mostrar.');
    return;
  }

  try {
    const { item } = await apiRequest(`/products/${encodeURIComponent(id)}`);
    renderProduct(item);
  } catch (error) {
    // 400: id mal formado · 404: no existe · 0: sin conexión
    const messages = {
      400: 'El enlace del producto no es válido.',
      404: 'El producto que buscás no existe o fue dado de baja.',
    };
    showNotFound(messages[error.status] ?? `No se pudo cargar el producto: ${error.message}`);
  }
}

loadProduct();
