// Carrito guardado en localStorage y regla del Combo Contraste Térmico.
const CART_KEY = 'tf_cart';
export const COMBO_DISCOUNT = 0.1;

export function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) ?? [];
  } catch {
    return [];
  }
}

// Guarda y avisa a la página (menú, vista del carrito) que el carrito cambió
function saveCart(items) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
  window.dispatchEvent(new CustomEvent('cart:change'));
}

// Agrega un producto respetando el stock. Devuelve cuántas unidades se sumaron.
export function addToCart(product, quantity = 1) {
  const items = getCart();
  const existing = items.find((item) => item.id === product._id);
  const current = existing?.quantity ?? 0;
  const added = Math.max(0, Math.min(quantity, product.stock - current));

  if (added === 0) return 0;

  if (existing) {
    existing.quantity += added;
  } else {
    // Solo los datos que necesita el carrito
    items.push({
      id: product._id,
      name: product.name,
      price: product.price,
      category: product.category,
      rubro: product.rubro,
      temperaturaModo: product.temperaturaModo,
      image: product.image,
      stock: product.stock,
      quantity: added,
    });
  }

  saveCart(items);
  return added;
}

// Cambia la cantidad (entre 1 y el stock). Con 0 o menos, elimina el ítem.
export function updateQuantity(id, quantity) {
  const items = getCart();
  const item = items.find((entry) => entry.id === id);
  if (!item) return;

  if (quantity <= 0) {
    removeFromCart(id);
    return;
  }
  item.quantity = Math.min(quantity, item.stock);
  saveCart(items);
}

export function removeFromCart(id) {
  saveCart(getCart().filter((item) => item.id !== id));
}

export function clearCart() {
  saveCart([]);
}

export function getCartCount() {
  return getCart().reduce((total, item) => total + item.quantity, 0);
}

// Combo: al menos un ítem de sauna (calor) y uno de heladería (frío)
export function hasCombo(items) {
  const hasSauna = items.some((i) => i.rubro === 'sauna' && i.temperaturaModo === 'calor');
  const hasHeladeria = items.some((i) => i.rubro === 'heladeria' && i.temperaturaModo === 'frio');
  return hasSauna && hasHeladeria;
}

export function calculateTotals(items) {
  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);
  const comboActive = hasCombo(items);
  const discount = comboActive ? Math.round(subtotal * COMBO_DISCOUNT) : 0;
  return { subtotal, discount, total: subtotal - discount, comboActive };
}
