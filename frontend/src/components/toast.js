// Mensaje breve abajo de la pantalla ("Agregado al carrito"). Lo leen los lectores de pantalla.
let toast;
let timer;

export function showToast(message) {
  if (!toast) {
    toast = document.createElement('p');
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    document.body.append(toast);
  }
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(timer);
  timer = setTimeout(() => {
    toast.hidden = true;
  }, 3000);
}
