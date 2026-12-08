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
* **PRs cerrados:** `#...`
* **Decisiones de UI / Accesibilidad (ADR-001):** *(Paleta elegida, estrategia Mobile First, pruebas de contraste WCAG 2.2 AA)*
* **Bloqueos resueltos:** *(Completar)*
* **Uso y validación de IA:** *(Completar)*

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
