// Menú según la sesión. Se carga en las 5 páginas.
//   Visitante: "Ingresar"            (sin Admin)
//   user:      saludo + Cerrar sesión (sin Admin)
//   admin:     Admin + saludo + Cerrar sesión
import { clearSession, getUser } from '../utils/session.js';

const list = document.querySelector('.nav-list');
const loginItem = list.querySelector('a[href="auth.html"]').closest('li');
const adminItem = list.querySelector('a[href="admin.html"]').closest('li');

function renderNavbar() {
  const user = getUser();

  list.querySelector('.nav-session')?.remove();
  loginItem.hidden = Boolean(user);
  adminItem.hidden = user?.role !== 'admin';

  if (!user) return;

  const item = document.createElement('li');
  item.className = 'nav-session';

  const greeting = document.createElement('span');
  greeting.className = 'nav-greeting';
  greeting.textContent = `Hola, ${user.name}`;

  const logout = document.createElement('button');
  logout.type = 'button';
  logout.className = 'nav-link nav-logout';
  logout.textContent = 'Cerrar sesión';
  logout.addEventListener('click', () => {
    clearSession();
    window.location.href = 'index.html';
  });

  item.append(greeting, logout);
  list.append(item);
}

renderNavbar();
