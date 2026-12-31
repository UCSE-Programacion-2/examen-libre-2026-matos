// Backoffice de admin.html: listar, crear, editar, dar de baja y reactivar productos.
// Las rutas de escritura de la API exigen token de admin (verifyToken + requireAdmin).
import { apiRequest } from '../api/api.js';
import { CATEGORY_LABELS, formatPrice, RUBRO_LABELS } from '../utils/format.js';
import { clearSession, getUser } from '../utils/session.js';

const status = document.querySelector('#admin-status');
const restricted = document.querySelector('#admin-restricted');
const panel = document.querySelector('#admin-panel');
const form = document.querySelector('#product-form');
const message = document.querySelector('#admin-message');
const submitButton = document.querySelector('#product-submit');
const formTitle = document.querySelector('#form-title');
const tbody = document.querySelector('#inventory-body');

// Productos de la tabla, por id. editingId = null significa "creando"
const productsById = new Map();
let editingId = null;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function showMessage(text, type) {
  message.textContent = text;
  message.className = `form-message field-wide form-message-${type}`;
  message.hidden = false;
}

function showRestricted(text) {
  status.hidden = true;
  panel.hidden = true;
  restricted.hidden = false;
  document.querySelector('#restricted-message').textContent = text;
}

// Si el token venció o no es admin, la API responde 401/403: se corta el acceso
function handleAuthError(error) {
  if (error.status === 401) {
    clearSession();
    showRestricted('Tu sesión venció. Volvé a ingresar como administrador.');
    return true;
  }
  if (error.status === 403) {
    showRestricted('Tu usuario no tiene permisos de administrador.');
    return true;
  }
  return false;
}

function actionButton(className, text, action, product) {
  const button = el('button', className, text);
  button.type = 'button';
  button.dataset.action = action;
  button.dataset.id = product._id;
  button.append(el('span', 'sr-only', ` ${product.name}`));
  return button;
}

function createRow(product) {
  // Eliminación lógica: los productos dados de baja siguen en la tabla
  const row = el('tr', product.active ? '' : 'row-inactive');
  const name = el('th', '', product.name);
  name.scope = 'row';

  const rubro = el('td');
  rubro.append(el('span', `badge badge-${product.rubro}`, RUBRO_LABELS[product.rubro]));

  const actions = el('td');
  const wrapper = el('div', 'row-actions');
  wrapper.append(
    actionButton('btn btn-secondary', 'Editar', 'edit', product),
    product.active
      ? actionButton('btn btn-danger', 'Eliminar', 'delete', product)
      : actionButton('btn btn-primary', 'Reactivar', 'restore', product),
  );
  actions.append(wrapper);

  row.append(
    name,
    el('td', '', CATEGORY_LABELS[product.category]),
    rubro,
    el('td', '', formatPrice(product.price)),
    el('td', '', product.duracionOPeso),
    el('td', '', product.aptoSinTACC ? 'Sí' : 'No'),
    el('td', '', product.stock),
    el('td', '', product.active ? 'Activo' : 'Inactivo'),
    actions,
  );
  return row;
}

function messageRow(text) {
  const row = el('tr');
  const cell = el('td', '', text);
  cell.colSpan = 9;
  row.append(cell);
  return row;
}

async function loadInventory() {
  tbody.replaceChildren(messageRow('Cargando inventario…'));
  try {
    const { items } = await apiRequest('/products/all');
    productsById.clear();
    for (const item of items) productsById.set(item._id, item);
    tbody.replaceChildren(
      ...(items.length ? items.map(createRow) : [messageRow('No hay productos cargados.')]),
    );
  } catch (error) {
    tbody.replaceChildren(messageRow(`No se pudo cargar el inventario: ${error.message}`));
  }
}

// Lee el formulario y convierte los tipos que espera la API
function readProduct() {
  const data = Object.fromEntries(new FormData(form));
  return {
    name: data.name.trim(),
    price: Number(data.price),
    category: data.category,
    rubro: data.rubro,
    temperaturaModo: data.temperaturaModo,
    duracionOPeso: data.duracionOPeso.trim(),
    stock: Number(data.stock),
    image: data.image.trim(),
    description: data.description.trim(),
    aptoSinTACC: form.elements.aptoSinTACC.checked,
  };
}

function setCreateMode() {
  editingId = null;
  formTitle.textContent = 'Crear producto';
  submitButton.textContent = 'Crear producto';
}

function startEdit(product) {
  editingId = product._id;
  for (const field of [
    'name',
    'price',
    'category',
    'rubro',
    'temperaturaModo',
    'duracionOPeso',
    'stock',
    'image',
    'description',
  ]) {
    form.elements[field].value = product[field] ?? '';
  }
  form.elements.aptoSinTACC.checked = product.aptoSinTACC;
  formTitle.textContent = `Editar: ${product.name}`;
  submitButton.textContent = 'Guardar cambios';
  message.hidden = true;
  form.elements.name.focus();
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!form.checkValidity()) {
    message.hidden = true;
    form.reportValidity();
    return;
  }

  const product = readProduct();
  submitButton.disabled = true;

  try {
    if (editingId) {
      await apiRequest(`/products/${editingId}`, { method: 'PUT', body: product });
      showMessage(`Producto actualizado: ${product.name}`, 'success');
    } else {
      await apiRequest('/products', { method: 'POST', body: product });
      showMessage(`Producto creado: ${product.name}`, 'success');
    }
    form.reset();
    setCreateMode();
    await loadInventory();
  } catch (error) {
    if (!handleAuthError(error)) showMessage(`Error ${error.status}: ${error.message}`, 'error');
  } finally {
    submitButton.disabled = false;
  }
});

// "Limpiar" también cancela la edición
form.addEventListener('reset', () => {
  setCreateMode();
  message.hidden = true;
});

// Confirmación con <dialog>: devuelve una promesa que se resuelve con true o false
const dialog = document.querySelector('#confirm-dialog');

function confirmDelete(product) {
  document.querySelector('#confirm-message').textContent =
    `"${product.name}" dejará de verse en el catálogo. Vas a poder reactivarlo desde el inventario.`;
  dialog.returnValue = '';
  dialog.showModal();
  return new Promise((resolve) => {
    // onclose reemplaza al anterior: un "Cancelar" previo no puede confirmar esta baja
    dialog.onclose = () => resolve(dialog.returnValue === 'confirm');
  });
}

// Un listener para todos los botones Editar, Eliminar y Reactivar
tbody.addEventListener('click', async (event) => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  const product = productsById.get(button.dataset.id);

  if (button.dataset.action === 'edit') {
    startEdit(product);
    return;
  }

  const restoring = button.dataset.action === 'restore';
  if (!restoring && !(await confirmDelete(product))) return;

  try {
    if (restoring) {
      await apiRequest(`/products/${product._id}`, { method: 'PATCH', body: { active: true } });
    } else {
      await apiRequest(`/products/${product._id}`, { method: 'DELETE' });
      if (editingId === product._id) form.reset();
    }
    showMessage(
      `Producto ${restoring ? 'reactivado' : 'dado de baja'}: ${product.name}`,
      'success',
    );
    await loadInventory();
  } catch (error) {
    if (!handleAuthError(error)) showMessage(`Error ${error.status}: ${error.message}`, 'error');
  }
});

// Al entrar: solo el admin ve el panel. Es comodidad; la seguridad real está en la API.
const user = getUser();
if (user?.role !== 'admin') {
  showRestricted(
    user
      ? 'Tu usuario no tiene permisos de administrador.'
      : 'Iniciá sesión como administrador para gestionar el inventario.',
  );
} else {
  status.hidden = true;
  panel.hidden = false;
  setCreateMode();
  loadInventory();
}
