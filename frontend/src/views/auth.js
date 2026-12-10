// Formularios de auth.html: iniciar sesión y registrarse.
import { apiRequest } from '../api/api.js';
import { getUser, saveSession } from '../utils/session.js';

const loginForm = document.querySelector('#login-form');
const registerForm = document.querySelector('#register-form');

function showMessage(form, text, type) {
  const message = form.querySelector('.form-message');
  message.textContent = text;
  message.className = `form-message form-message-${type}`;
  message.hidden = false;
}

// Valida en el navegador (required, type="email", minlength) antes de llamar a la API
function readForm(form) {
  if (!form.checkValidity()) {
    form.querySelector('.form-message').hidden = true;
    form.reportValidity();
    return null;
  }
  const data = Object.fromEntries(new FormData(form));
  if (data.email) data.email = data.email.trim();
  if (data.name) data.name = data.name.trim();
  return data;
}

async function login(email, password) {
  const { token, user } = await apiRequest('/auth/login', {
    method: 'POST',
    body: { email, password },
  });
  saveSession(token, user);
  // El admin va al backoffice; el cliente, al catálogo
  window.location.href = user.role === 'admin' ? 'admin.html' : 'index.html';
}

// Deshabilita el botón mientras espera, para no enviar dos veces
async function handleSubmit(event, action) {
  event.preventDefault();
  const form = event.currentTarget;
  const data = readForm(form);
  if (!data) return;

  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  showMessage(form, 'Procesando…', 'info');

  try {
    await action(data, form);
  } catch (error) {
    // Muestra el mensaje del servidor: credenciales inválidas, correo repetido, etc.
    showMessage(form, error.message, 'error');
  } finally {
    button.disabled = false;
  }
}

loginForm.addEventListener('submit', (event) =>
  handleSubmit(event, ({ email, password }) => login(email, password)),
);

registerForm.addEventListener('submit', (event) =>
  handleSubmit(event, async ({ name, email, password }, form) => {
    await apiRequest('/auth/register', { method: 'POST', body: { name, email, password } });
    showMessage(form, 'Cuenta creada. Iniciando sesión…', 'success');
    await login(email, password);
  }),
);

// Si ya hay sesión, se avisa arriba de los formularios
const user = getUser();
if (user) {
  showMessage(loginForm, `Ya iniciaste sesión como ${user.name}.`, 'info');
}
