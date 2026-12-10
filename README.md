# Termo & Frío — Sauna & Heladería Artesanal
**Examen Final Libre — Programación II (UCSE, 2026)**

* **Estudiante:** Francisco Matos — GitHub: [@MacetaXL](https://github.com/MacetaXL)
* **Token de Autoría:** `LIBRE2026-MATOS-TF`
* **Repositorio Oficial:** `https://github.com/UCSE-Programacion-2/examen-libre-2026-matos`

---

## 🎨 Enfoque de Diseño

Mobile First, con dos colores que cuentan el contraste del local: terracota para el sauna y azul glaciar para la heladería, sobre neutros claros. La paleta cumple WCAG 2.2 AA (detalle en [docs/catalogo-base.md](./docs/catalogo-base.md)).

---

## ⏰ Fechas Inamovibles

| Hito | Fecha y Hora Límite | Modalidad |
| :--- | :--- | :--- |
| **Cierre de Código (commit/merge final en `main`)** | **15/12/2026 23:59 (hora Argentina)** | Repositorio GitHub (último timestamp válido en `main`) |
| **Entrega de Video Demo (3 a 5 min)** | **16/12/2026 23:59 (hora Argentina)** | Comentario con enlace en el **Issue #22** *(sin modificar código)* |
| **Mesa de Examen Presencial** | **17/12/2026 18:30 (presencial)** | Live Coding **React** + **Teoría** + **Defensa del Proyecto** |

> ⚠️ **Leé primero la consigna completa:** toda la especificación de las Etapas 0 a 3, criterios de pre-aprobación y dinámica de la defensa está en **[docs/CONSIGNA.md](./docs/CONSIGNA.md)**.

---

## 🏪 Dominio Asignado: Termo & Frío

Un espacio de contraste térmico en Jujuy que combina sesiones de sauna seco/húmedo y spa con una heladería artesanal de potes, paletas y postres fríos.

### Categorías Mínimas (3 categorías, 12+ productos combinando ambos rubros)
* **Sesiones de Sauna & Spa** (`sesiones-sauna`): ej. Sesión Sauna Seco 45 min, Circuito Sauna Húmedo + Ducha Escocesa, Pase Pareja Relax Térmico.
* **Helados Artesanales** (`helados-artesanales`): ej. Pote 1/4 kg Pistacho & Chocolate Amargo, Pote 1/2 kg Dulce de Leche Granizado, Pote 1 kg Libre Elección.
* **Postres Fríos** (`postres-frios`): ej. Torta Helada Cookies & Cream, Caja Bombón Escocés x6, Almendrado Artesanal Familiar.

### Regla de Negocio Distintiva (Combo Contraste Térmico)
Si el carrito contiene al menos **1 ítem del rubro `sauna` (`calor`)** y **1 ítem del rubro `heladeria` (`frio`)**, aplicar automáticamente un **10% de descuento** ("Combo Contraste Térmico") mostrando Subtotal, Descuento (-10%) y Total Final.

---

## 📋 Mapa de Etapas y Trazabilidad (Trabajo por Tramos)

Este repositorio incluye **22 Issues pre-cargados** en la pestaña **Issues** agrupados en 5 Milestones. Debés trabajarlos **de forma incremental** (`1 Issue = 1 Rama = 1 Pull Request` con `Closes #ID`).

| Etapa | Foco Técnico | Carpeta Principal | Issues | Cierre Sugerido |
| :--- | :--- | :--- | :---: | :---: |
| **Etapa 0** | Setup, hooks y catálogo base | Raíz + `docs/` | `#1 – #2` | `04/12/2026` |
| **Etapa 1** | Frontend Estático (HTML5, CSS3, Responsive, WCAG 2.2 AA) | `frontend/` | `#3 – #8` | `07/12/2026` |
| **Etapa 2** | Backend Core (Node, Express 5, MongoDB/Mongoose, Bcrypt, JWT) | `backend/` | `#9 – #15` | `11/12/2026` |
| **Etapa 3** | Integración JS Vanilla (`fetch`, DOM, `CORS`, Carrito + Combo, Admin) | `frontend/src/` + `backend/` | `#16 – #21` | **`15/12/2026 23:59`** |
| **Video Demo** | Video de respaldo (3–5 min) sin tocar código | **Issue #22** | `#22` | **`16/12/2026 23:59`** |

> 🚫 **Prohibido usar React u otros frameworks JS en este repositorio.** La etapa de **React (U7–U8)** se evalúa presencialmente el **17/12/2026 18:30 (presencial)**.

---

## 🚀 Cómo Ejecutar el Proyecto Localmente

Requisitos: Node.js 24 y una base MongoDB (Atlas o local).

### 1. Activar Git Hooks (Conventional Commits)
```bash
node scripts/install-git-hooks.mjs
```
Instala dos hooks en `.git/hooks/`: `commit-msg` (rechaza mensajes que no sigan `type(scope): subject`) y `pre-push` (bloquea el push directo a `main`).

### 2. Levantar el Backend
```bash
cd backend
npm install
cp .env.example .env   # Configurar MONGO_URI y JWT_SECRET (nunca commitear .env)
npm run seed           # Carga usuarios ficticios y 12+ productos de Termo & Frío
npm run dev            # API en http://localhost:4000/api
```

### 3. Levantar el Frontend (Vanilla)
```bash
cd frontend
npm install
npm run lint
```

Abrir `frontend/index.html` con **Live Server** de VS Code (sirve en `http://localhost:5500`, que ya está permitido por CORS). No funciona abriendo el archivo con doble clic: los módulos ES necesitan un servidor. Si usás otro puerto, agregalo en `FRONTEND_ORIGIN` del `backend/.env`.

El backend tiene que estar corriendo. La URL de la API está en `frontend/src/api/api.js` (`API_BASE_URL`).

### Credenciales Ficticias de Prueba (Seed — Ley 25.326)
Las crea `npm run seed`. Son datos inventados, solo para probar el proyecto.

* **Admin:** `admin@termo-y-frio.test` / `AdminPassword123!`
* **Cliente:** `cliente@termo-y-frio.test` / `ClientePassword123!`

La colección [docs/api-tests.http](./docs/api-tests.http) prueba todos los endpoints.

Si al conectar con Atlas aparece `querySrv ECONNREFUSED`, agregar `DNS_SERVERS=1.1.1.1,8.8.8.8` en `backend/.env`.

---

## 📚 Documentación Incluida en el Repositorio
* **[docs/CONSIGNA.md](./docs/CONSIGNA.md):** Enunciado completo, requisitos técnicos, reglas anti-plagio y rúbrica.
* **[docs/api-contract.md](./docs/api-contract.md):** Contrato REST recomendado para Termo & Frío.
* **[docs/catalogo-base.md](./docs/catalogo-base.md):** Catálogo base del dominio (14 productos, atributos, regla del combo y casos de prueba de filtros).
* **[docs/DEVLOG.md](./docs/DEVLOG.md):** Bitácora técnica obligatoria (decisiones, bloqueos y declaración de uso de IA).
* **[docs/convencional-commits.md](./docs/convencional-commits.md):** Formato de commits exigido por el hook y GitHub Actions.
* **[docs/api-tests.http](./docs/api-tests.http):** Colección de pruebas HTTP para REST Client.
