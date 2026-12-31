# Bitácora Técnica (DEVLOG) — Termo & Frío

* **Estudiante:** Francisco Matos
* **Token de Autoría:** `LIBRE2026-MATOS-TF`
* **Proyecto:** Termo & Frío (*Sauna & Heladería Artesanal*)

> **Instrucciones:** Actualizá cada sección al cerrar su etapa correspondiente. Esta bitácora respalda tu trazabilidad y tu defensa oral del **17/12/2026 18:30 (presencial)**.

---

## Etapa 0 — Setup e Identidad (Issues #1–#2)
* **PRs cerrados:** `#23`, `#24`
* **Resumen técnico y decisiones iniciales:**
  * Hooks activados con `node scripts/install-git-hooks.mjs` (`commit-msg` valida Conventional Commits y `pre-push` bloquea el push directo a `main`). Se verificó con un commit real que el hook acepta el formato `type(scope): subject`.
  * `npm install` y `npm run lint` ejecutados en `frontend/` y `backend/` sin errores. Se versionan los `package-lock.json` para que las instalaciones sean reproducibles.
  * `README.md` completado con el usuario de GitHub (`@MacetaXL`).
  * Catálogo base documentado en `docs/catalogo-base.md`: 3 categorías, 14 productos (6 de rubro `sauna`/`calor` y 8 de rubro `heladeria`/`frio`), atributos del modelo `Product`, ejemplo de cálculo del Combo Contraste Térmico y casos de prueba para los filtros.
  * Decisión: `rubro` y `temperaturaModo` siempre coinciden (`sauna` ⇒ `calor`, `heladeria` ⇒ `frio`), pero se mantienen como campos separados porque la consigna los exige y cada uno tiene su propio filtro.
  * Decisión: en las sesiones de sauna `aptoSinTACC` es `false` porque no hay alimentos; en el kit se usa como "libre de alérgenos".
* **Uso y validación de IA:** Usé Claude Code (Anthropic) como asistente. Ejecutó la instalación de hooks y los linters, redactó `docs/catalogo-base.md` (productos, precios, descripciones y casos de prueba) y completó este README/DEVLOG. Yo revisé que el catálogo cumpla la consigna (3 categorías, 12+ productos, ambos rubros, los 5 atributos propios), controlé a mano el cálculo del combo (14.300 − 10 % = 12.870) y los resultados esperados de los filtros, y comprobé que el hook de commits y los linters funcionan.

---

## Etapa 1 — Frontend Estático (Issues #3–#8)
* **PRs cerrados:** `#26` (issue #3), `#27` (#4), `#28` (#5), `#29` (#6), `#30` (#7) y el PR de este issue (#8).
* **Decisiones de UI / Accesibilidad (ADR-001):**
  * **Paleta:** terracota `#c2410c` (sauna) y azul glaciar `#0369a1` (heladería) sobre neutros claros, definida como variables CSS en `styles/variables.css`.
  * **Mobile First:** los estilos base son para móvil y se amplían con `min-width` (48rem y 64rem). Flexbox para ordenar en una dirección y CSS Grid para la grilla de productos y los layouts de dos columnas.
  * **Accesibilidad:** HTML semántico, un `h1` por vista, enlace "Saltar al contenido", `aria-current` en el menú, `:focus-visible`, `<label for>` en los controles y textos `.sr-only` para distinguir botones repetidos.
  * **Verificación:** script en el navegador sobre las 5 vistas (sin desborde horizontal en 360, 768 y 1280px; en 360px además imágenes con `alt`, controles con etiqueta, jerarquía de encabezados, enlaces sin roturas y contraste de texto de al menos 4,5 sobre fondos lisos). No se probó con un lector de pantalla.
* **Bloqueos resueltos:**
  * El azul sugerido (`#0284c7`) no llegaba a AA con texto blanco (4,10); se usó `#0369a1` (5,93).
  * `display: flex/grid` anulaba el atributo `hidden`; se agregó la regla `[hidden] { display: none; }`.
  * La tabla de `admin.html` desbordaba la página por los textos `.sr-only` posicionados; se resolvió con `position: relative` en el contenedor con scroll.
* **Uso y validación de IA:** Usé Claude Code: escribió el HTML, el CSS, las ilustraciones SVG y esta bitácora, y ejecutó los linters y las verificaciones en el navegador. Yo revisé las páginas en el navegador, ajusté el horario del pie e hice los Pull Requests.

---

## Etapa 2 — Backend Core & API REST (Issues #9–#15)
* **PRs cerrados:** `#32` (issue #9), `#33` (#10), `#34` (#11), `#35` (#12), `#36` (#13), `#37` (#14) y `#38` (#15).
* **Decisiones de Modelado NoSQL y Seguridad (ADR-002):**
  * **Arquitectura MVC:** `models/`, `controllers/`, `routes/` y `middlewares/`; `app.js` arma Express y `server.js` valida el entorno, conecta la base y abre el puerto.
  * **Schema `Product`:** un solo modelo para los dos rubros, con `enum` para `category`, `rubro` y `temperaturaModo`, `min: 0` en `price` y `stock`, y `timestamps`. Los productos no se relacionan con otros documentos, así que no hizo falta referenciar colecciones.
  * **Contraseñas:** hash con `bcryptjs` (10 rondas) y `select: false`; nunca se devuelven.
  * **Sesión:** JWT firmado con `JWT_SECRET`, vence en 8 horas y lleva `id` y `role`. El registro ignora cualquier `role` enviado.
  * **Protección:** `verifyToken` (401) y `requireAdmin` (403) en las escrituras; lista de campos editables; errores uniformes `{ error: { code, message } }` sin detalles internos.
  * **Ley 25.326:** solo usuarios ficticios (`.test`) y secretos en `.env`, fuera de Git.
  * **Seed idempotente:** usa `upsert` por correo y por nombre de producto.
* **Bloqueos resueltos:**
  * `querySrv ECONNREFUSED` al conectar con Atlas: el DNS local rechazaba la consulta de Node; se agregó la variable opcional `DNS_SERVERS`.
  * El `.gitignore` de la raíz ignoraba `.env.example`; se agregó una excepción.
  * La cadena de conexión se pegó por error en `.env.example`; se detectó antes de commitear y se movió a `.env`.
* **Uso y validación de IA:** Usé Claude Code: escribió el código del backend, el seed, las pruebas y esta bitácora, diagnosticó los errores y ejecutó las pruebas contra Atlas (las 23 peticiones de `docs/api-tests.http` respondieron el código esperado). Yo configuré el clúster y las credenciales en Atlas, revisé los cambios e hice los Pull Requests.
* **Pendiente:** no se implementó el endpoint opcional `POST /api/orders`.

---

## Etapa 3 — Integración JS Vanilla (Issues #16–#21)
* **PRs cerrados:** `#39` (issue #16), `#40` (#17), `#41` (#18), `#42` (#19), `#43` (#20) y el PR de este issue (#21).
* **Decisiones de Integración Cliente-Servidor (ADR-003):**
  * **CORS:** paquete `cors` con una lista de orígenes permitidos (`FRONTEND_ORIGIN` más los puertos locales de Live Server y Vite), solo los métodos y encabezados que usa la API. Un origen que no está en la lista no recibe el encabezado y el navegador bloquea la respuesta.
  * **Cliente HTTP único (`src/api/api.js`):** todas las vistas llaman a `apiRequest`, que arma la URL, agrega `Content-Type` y `Authorization: Bearer`, convierte el cuerpo a JSON y transforma cualquier fallo en un `ApiError` con `status`, `code` y `message` (status `0` si no hay conexión).
  * **Sesión (`src/utils/session.js`):** el token y un objeto mínimo `{ name, role }` se guardan en `localStorage`. `navbar.js` adapta el menú en las 5 vistas. Ocultar el enlace Admin es solo comodidad: la seguridad real la dan `verifyToken` y `requireAdmin` en el backend (se comprobó falsificando el rol en `localStorage`: la API respondió 401 y el panel se cerró).
  * **Seguridad del DOM:** todo lo que viene del servidor se inserta con `createElement` y `textContent`, nunca con `innerHTML`, para evitar XSS.
  * **Catálogo y detalle:** los filtros se envían como query params con `URLSearchParams`; cada vista tiene estados de carga, vacío y error con reintentar. El detalle traduce 400, 404 y falta de `?id=` a mensajes claros.
  * **Combo Contraste Térmico (`src/utils/cart-storage.js`):** `hasCombo` usa `some()` para exigir al menos un ítem `sauna`/`calor` y uno `heladeria`/`frio`; el descuento es `Math.round(subtotal × 0,10)`. El carrito respeta el stock, se guarda en `localStorage` y avisa los cambios con el evento propio `cart:change` (y `storage` entre pestañas). El checkout es simulado: valida los datos, muestra un número de pedido y vacía el carrito.
  * **Backoffice (`src/views/admin.js`):** verifica el rol al entrar, lista con `GET`, crea con `POST`, edita con `PUT` (el mismo formulario cambia de modo) y elimina con `DELETE` tras confirmar en un `<dialog>` nativo. Ante 401 borra la sesión; ante 403 muestra acceso restringido.
  * **Delegación de eventos:** un solo listener por lista (catálogo, carrito, inventario) identifica el botón con `closest()` y `data-*`.
* **Bloqueos resueltos:**
  * Los módulos ES no cargan abriendo el HTML con doble clic (`file://`); hay que servir `frontend/` con Live Server.
  * El mensaje de duplicado era genérico; ahora el backend responde "Ya existe una cuenta con ese correo".
  * Los errores de validación salían en inglés y con detalles internos de Mongoose; ahora se devuelven solo los mensajes de cada campo, en castellano.
  * ESLint marca `confirm()` (`no-alert`); se reemplazó por un `<dialog>`, que además se puede estilizar. El reset de `base.css` le quitaba el `margin: auto` que lo centra.
* **Uso y validación de IA:** Usé Claude Code: escribió los módulos JS, los ajustes de HTML/CSS y backend y esta bitácora, y probó cada flujo en el navegador contra Atlas (filtros contra los casos de `docs/catalogo-base.md`, ids inválidos, registro y login, combo con montos calculados a mano, límite de stock, checkout, permisos y CRUD completo). Los datos de prueba se borraron después. Yo revisé los cambios, probé las páginas e hice los Pull Requests.
* **Pendiente:** el endpoint opcional `POST /api/orders` no se implementó, así que los pedidos no se guardan en la base.

---

## Correcciones posteriores a la mesa del 17/12/2026
* **Observaciones del docente:**
  * El checkout volvía a pedir el nombre aunque hubiera una sesión iniciada.
  * La eliminación de productos debía ser lógica (activo / inactivo).
* **Decisiones:**
  * **Checkout (`src/views/cart.js`):** con sesión iniciada se usa el nombre de la cuenta (`getUser()`) y se oculta el campo. El visitante lo sigue completando.
  * **Eliminación lógica:** `Product` tiene un campo `active` (por defecto `true`). `DELETE` lo pasa a `false` en lugar de borrar el documento. El catálogo y el detalle públicos solo devuelven activos; el administrador ve todos con `GET /api/products/all` y puede reactivar con `PATCH`.
  * **Datos existentes:** se filtra con `{ active: { $ne: false } }` para que los productos guardados antes del cambio, que no tienen el campo, se sigan viendo sin migrar la base.
* **Bloqueo resuelto:** si el evento `close` del `<dialog>` se demoraba, un "Cancelar" anterior podía repetir el `DELETE`. Se reemplazó `addEventListener` por `onclose`, que deja un solo manejador.
* **Uso y validación de IA:** Usé Claude Code: escribió estos cambios y esta entrada, y los probó en el navegador y contra la API con una colección simulada en memoria (no contra MongoDB).
