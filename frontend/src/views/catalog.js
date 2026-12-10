// Catálogo de index.html: trae los productos de la API y aplica los filtros.
import { apiRequest } from '../api/api.js';
import { createProductCard } from '../components/product-card.js';
import { showToast } from '../components/toast.js';
import { addToCart } from '../utils/cart-storage.js';

const form = document.querySelector('#filters');
const grid = document.querySelector('#product-grid');
const status = document.querySelector('#catalog-status');

// Productos mostrados, por id (para el botón Agregar)
const productsById = new Map();

// Cuenta los pedidos: si llega tarde una respuesta vieja, se descarta
let lastRequest = 0;

// Lee el formulario y arma la query: "rubro=sauna&aptoSinTACC=true"
function buildQuery() {
  const params = new URLSearchParams();

  for (const name of ['category', 'rubro', 'temperaturaModo']) {
    const value = form.elements[name].value;
    if (value) params.set(name, value);
  }
  if (form.elements.aptoSinTACC.checked) {
    params.set('aptoSinTACC', 'true');
  }

  return params.toString();
}

// Muestra un mensaje (cargando, vacío o error) con un botón opcional
function showStatus(message, button) {
  status.replaceChildren();
  status.hidden = false;
  status.append(Object.assign(document.createElement('p'), { textContent: message }));

  if (button) {
    const action = document.createElement('button');
    action.type = 'button';
    action.className = 'btn btn-secondary';
    action.textContent = button.text;
    action.addEventListener('click', button.onClick);
    status.append(action);
  }
}

async function loadProducts() {
  const requestId = ++lastRequest;
  const query = buildQuery();

  grid.setAttribute('aria-busy', 'true');
  showStatus('Cargando productos…');

  try {
    const { items } = await apiRequest(`/products${query ? `?${query}` : ''}`);
    if (requestId !== lastRequest) return;

    productsById.clear();
    for (const item of items) productsById.set(item._id, item);
    grid.replaceChildren(...items.map(createProductCard));

    if (items.length === 0) {
      showStatus('No hay productos con esos filtros.', {
        text: 'Limpiar filtros',
        onClick: () => {
          form.reset();
          loadProducts();
        },
      });
    } else {
      status.hidden = true;
    }
  } catch (error) {
    if (requestId !== lastRequest) return;

    grid.replaceChildren();
    showStatus(`No se pudo cargar el catálogo: ${error.message}`, {
      text: 'Reintentar',
      onClick: loadProducts,
    });
  } finally {
    if (requestId === lastRequest) grid.removeAttribute('aria-busy');
  }
}

// Un solo listener para todos los botones "Agregar" (delegación de eventos)
grid.addEventListener('click', (event) => {
  const button = event.target.closest('[data-add-to-cart]');
  if (!button) return;

  const product = productsById.get(button.dataset.addToCart);
  const added = addToCart(product, 1);
  showToast(added ? `Agregado al carrito: ${product.name}` : `No hay más stock de ${product.name}`);
});

// Cada cambio de filtro vuelve a consultar la API
form.addEventListener('change', loadProducts);
form.addEventListener('submit', (event) => {
  event.preventDefault();
  loadProducts();
});

loadProducts();
