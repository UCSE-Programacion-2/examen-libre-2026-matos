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
* **PRs cerrados:** `#...`
* **Decisiones de Modelado NoSQL y Seguridad (ADR-002):** *(Estructura del schema `Product`, validaciones, hashing `bcryptjs`, estrategia `JWT` y anonimización Ley 25.326)*
* **Bloqueos resueltos:** *(Completar)*
* **Uso y validación de IA:** *(Completar)*

---

## Etapa 3 — Integración JS Vanilla (Issues #16–#21)
* **PRs cerrados:** `#...`
* **Decisiones de Integración Cliente-Servidor (ADR-003):** *(Configuración CORS, diseño de `api.js`, manejo de sesión, implementación del **Combo Contraste Térmico (-10%)** y CRUD Admin)*
* **Bloqueos resueltos:** *(Completar)*
* **Uso y validación de IA:** *(Completar)*
