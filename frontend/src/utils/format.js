// Textos y formatos que se repiten en varias vistas.
export const CATEGORY_LABELS = {
  'sesiones-sauna': 'Sesiones de Sauna & Spa',
  'helados-artesanales': 'Helados Artesanales',
  'postres-frios': 'Postres Fríos',
};

export const RUBRO_LABELS = { sauna: 'Sauna', heladeria: 'Heladería' };

export const TEMPERATURA_LABELS = { calor: 'Calor', frio: 'Frío' };

const priceFormat = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  maximumFractionDigits: 0,
});

// 9500 => "$ 9.500"
export function formatPrice(value) {
  return priceFormat.format(value);
}

// Si el producto no tiene imagen, usa la ilustración de su categoría
export function productImage(product) {
  return product.image || `assets/img/${product.category}.svg`;
}
