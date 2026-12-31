// Página del carrito: lista, totales con el combo y checkout simulado.
import {
  calculateTotals,
  clearCart,
  getCart,
  removeFromCart,
  updateQuantity,
} from '../utils/cart-storage.js';
import { formatPrice, productImage } from '../utils/format.js';
import { getUser } from '../utils/session.js';

const list = document.querySelector('#cart-items');
const empty = document.querySelector('#cart-empty');
const comboMessage = document.querySelector('#combo-message');
const checkoutForm = document.querySelector('#checkout-form');
const checkoutMessage = document.querySelector('#checkout-message');

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function button(className, text, label, action, id) {
  const node = el('button', className, text);
  node.type = 'button';
  node.setAttribute('aria-label', label);
  node.dataset.action = action;
  node.dataset.id = id;
  return node;
}

function createCartItem(item) {
  const row = el('li', 'cart-item');

  const img = el('img');
  img.src = productImage(item);
  img.alt = '';
  img.width = 96;
  img.height = 62;

  const info = el('div', 'cart-item-info');
  info.append(el('h3', '', item.name), el('p', '', `${formatPrice(item.price)} c/u`));

  const quantity = el('div', 'quantity');
  quantity.setAttribute('role', 'group');
  quantity.setAttribute('aria-label', `Cantidad de ${item.name}`);
  const plus = button('quantity-btn', '+', 'Sumar uno', 'increase', item.id);
  plus.disabled = item.quantity >= item.stock;
  quantity.append(
    button('quantity-btn', '−', 'Quitar uno', 'decrease', item.id),
    el('span', '', item.quantity),
    plus,
  );

  const subtotal = el('p', 'cart-item-subtotal', formatPrice(item.price * item.quantity));

  const remove = button('btn btn-danger', 'Eliminar', `Eliminar ${item.name}`, 'remove', item.id);

  row.append(img, info, quantity, subtotal, remove);
  return row;
}

function renderCart() {
  const items = getCart();
  list.replaceChildren(...items.map(createCartItem));
  empty.hidden = items.length > 0;

  const { subtotal, discount, total, comboActive } = calculateTotals(items);
  document.querySelector('#cart-subtotal').textContent = formatPrice(subtotal);
  document.querySelector('#cart-discount').textContent =
    discount > 0 ? `-${formatPrice(discount)}` : formatPrice(0);
  document.querySelector('#cart-total').textContent = formatPrice(total);
  comboMessage.hidden = !comboActive;

  checkoutForm.querySelector('button[type="submit"]').disabled = items.length === 0;
}

// Un listener para todos los botones +, − y Eliminar
list.addEventListener('click', (event) => {
  const target = event.target.closest('button[data-action]');
  if (!target) return;

  const { action, id } = target.dataset;
  const item = getCart().find((entry) => entry.id === id);

  if (action === 'increase') updateQuantity(id, item.quantity + 1);
  if (action === 'decrease') updateQuantity(id, item.quantity - 1);
  if (action === 'remove') removeFromCart(id);
});

// Con sesión iniciada se usa el nombre de la cuenta; solo el visitante lo escribe
const nameInput = checkoutForm.elements.name;

function renderCustomer() {
  const user = getUser();
  const customer = document.querySelector('#checkout-customer');
  customer.hidden = !user;
  customer.textContent = user ? `Pedido a nombre de ${user.name}` : '';
  document.querySelector('#checkout-name-field').hidden = Boolean(user);
  // Un campo deshabilitado no se valida: así el required no bloquea el envío
  nameInput.disabled = Boolean(user);
}

// La dirección solo es obligatoria si se elige envío
const delivery = checkoutForm.elements.delivery;
const address = checkoutForm.elements.address;
delivery.addEventListener('change', () => {
  address.required = delivery.value === 'envio';
});

checkoutForm.addEventListener('submit', (event) => {
  event.preventDefault();
  address.required = delivery.value === 'envio';

  if (!checkoutForm.checkValidity()) {
    checkoutMessage.hidden = true;
    checkoutForm.reportValidity();
    return;
  }

  const items = getCart();
  if (items.length === 0) return;

  const { total, comboActive } = calculateTotals(items);
  const orderNumber = `TF-${Date.now().toString().slice(-6)}`;
  const name = getUser()?.name ?? nameInput.value.trim();
  const units = items.reduce((sum, item) => sum + item.quantity, 0);

  document.querySelector('#order-summary').textContent =
    `Gracias, ${name}. Tu pedido ${orderNumber} de ${units} producto(s) por ` +
    `${formatPrice(total)}${comboActive ? ' (con Combo Contraste Térmico)' : ''} ` +
    `quedó registrado para ${delivery.value === 'envio' ? 'envío a domicilio' : 'retiro en el local'}.`;

  clearCart();
  checkoutForm.reset();
  document.querySelector('#cart-layout').hidden = true;
  const confirmation = document.querySelector('#order-confirmation');
  confirmation.hidden = false;
  confirmation.focus();
});

window.addEventListener('cart:change', renderCart);
window.addEventListener('storage', () => {
  renderCart();
  renderCustomer(); // por si se inició o cerró sesión en otra pestaña
});
renderCart();
renderCustomer();
