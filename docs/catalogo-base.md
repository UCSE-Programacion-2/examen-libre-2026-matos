# Catálogo Base — Termo & Frío

Catálogo inicial del dominio. Es la **fuente de verdad** que después se usa para:

* maquetar las tarjetas de la Etapa 1 (`frontend/`),
* definir el schema `Product` de Mongoose y el `scripts/seed.js` de la Etapa 2 (`backend/`),
* probar los filtros y el **Combo Contraste Térmico** en la Etapa 3.

Precios en pesos argentinos (ARS), verosímiles a diciembre de 2026. Imágenes: rutas previstas dentro de `frontend/assets/img/`.

---

## Propuesta e identidad visual

**Termo & Frío** es un local de contraste térmico en Jujuy: primero el calor del sauna y después el frío de un helado artesanal. La identidad refleja ese contraste con un color cálido para `sauna` y uno frío para `heladeria`, sobre neutros claros.

| Uso | HEX | Contraste medido (WCAG 2.2) |
| :--- | :--- | :--- |
| Sauna / calor (terracota) | `#c2410c` | 5,18 con texto blanco |
| Heladería / frío (azul glaciar) | `#0369a1` | 5,93 con texto blanco |
| Texto principal | `#1c1917` | 16,37 sobre el fondo |
| Texto secundario | `#57534e` | 7,14 sobre el fondo |
| Fondo | `#faf7f2` | — |
| Superficie (tarjetas) | `#ffffff` | — |

AA exige al menos 4,5 en texto normal. El azul sugerido en el issue (`#0284c7`) da 4,10 con blanco, por eso se usa `#0369a1`.

Logo: [`frontend/assets/logo.svg`](../frontend/assets/logo.svg).

---

## 1. Categorías

| Slug (`category`) | Nombre visible | `rubro` | `temperaturaModo` |
| :--- | :--- | :--- | :--- |
| `sesiones-sauna` | Sesiones de Sauna & Spa | `sauna` | `calor` |
| `helados-artesanales` | Helados Artesanales | `heladeria` | `frio` |
| `postres-frios` | Postres Fríos | `heladeria` | `frio` |

**Decisión:** el `rubro` y la `temperaturaModo` van de la mano (`sauna` ⇒ `calor`, `heladeria` ⇒ `frio`). Igual se guardan como campos separados porque la consigna los pide así y porque los filtros los usan por separado.

---

## 2. Atributos del producto

| Campo | Tipo / restricción | Ejemplo |
| :--- | :--- | :--- |
| `name` | `String`, requerido | `Sesión Sauna Seco 45 min` |
| `price` | `Number`, requerido, `min: 0` | `9500` |
| `category` | `String`, enum de las 3 categorías | `sesiones-sauna` |
| `description` | `String`, requerido | Texto breve para la ficha |
| `image` | `String` (ruta o URL) | `assets/img/sauna-seco.webp` |
| `rubro` | `String`, enum `['sauna', 'heladeria']`, requerido | `sauna` |
| `temperaturaModo` | `String`, enum `['calor', 'frio']`, requerido | `calor` |
| `duracionOPeso` | `String`, requerido | `45 min`, `500 g`, `6 unidades` |
| `aptoSinTACC` | `Boolean`, requerido, `default: false` | `true` |
| `stock` | `Number`, requerido, `min: 0` | `12` (cupos diarios o unidades) |

`timestamps: true` agrega `createdAt` y `updatedAt` automáticamente.

**Decisión sobre `aptoSinTACC`:** en las sesiones de sauna no se consume comida, así que se marca `false` (no aplica). En los kits sí se usa en el sentido de "libre de alérgenos".

---

## 3. Productos (14)

### 3.1. Sesiones de Sauna & Spa — `sesiones-sauna` · `sauna` · `calor`

| # | `name` | `price` | `duracionOPeso` | `aptoSinTACC` | `stock` | `description` |
| :-: | :--- | --: | :--- | :-: | --: | :--- |
| 1 | Sesión Sauna Seco 45 min | 9500 | 45 min | `false` | 12 | Sauna finlandés de calor seco (80–90 °C) con banco de madera de lenga y reposo final. |
| 2 | Circuito Sauna Húmedo + Ducha Escocesa | 14000 | 75 min | `false` | 10 | Baño de vapor con aromaterapia seguido de duchas alternadas de agua caliente y fría. |
| 3 | Pase Pareja Relax Térmico | 26000 | 90 min | `false` | 6 | Circuito completo para dos: sauna seco, sauna húmedo, ducha escocesa e infusión de cortesía. |
| 4 | Kit Toalla + Esencia de Eucalipto | 7800 | 1 kit | `true` | 25 | Toalla de algodón, ojotas descartables y esencia natural de eucalipto, libre de alérgenos. |
| 5 | Pase Mensual Sauna Seco (8 sesiones) | 62000 | 8 sesiones | `false` | 15 | Ocho sesiones de sauna seco de 45 min para usar en un mes, con reserva previa. |
| 6 | Sesión Express Sauna 25 min | 6000 | 25 min | `false` | 20 | Sesión corta de sauna seco para el mediodía, ideal antes de volver al trabajo. |

### 3.2. Helados Artesanales — `helados-artesanales` · `heladeria` · `frio`

| # | `name` | `price` | `duracionOPeso` | `aptoSinTACC` | `stock` | `description` |
| :-: | :--- | --: | :--- | :-: | --: | :--- |
| 7 | Pote 1/4 kg Pistacho & Chocolate Amargo | 5200 | 250 g | `true` | 40 | Pistacho siciliano y chocolate amargo 70 % de cacao, elaborados en el día. |
| 8 | Pote 1/2 kg Dulce de Leche Granizado | 9000 | 500 g | `false` | 35 | Dulce de leche artesanal con escamas de chocolate (las escamas contienen TACC). |
| 9 | Pote 1 kg Libre Elección | 16500 | 1 kg | `true` | 30 | Hasta 4 sabores a elección; se informa al cliente cuáles no son aptos Sin TACC. |
| 10 | Paleta Artesanal Frutilla al Agua | 2400 | 1 unidad | `true` | 60 | Paleta de frutilla natural al agua, sin lácteos ni gluten. |

### 3.3. Postres Fríos — `postres-frios` · `heladeria` · `frio`

| # | `name` | `price` | `duracionOPeso` | `aptoSinTACC` | `stock` | `description` |
| :-: | :--- | --: | :--- | :-: | --: | :--- |
| 11 | Torta Helada Cookies & Cream | 21000 | 1,2 kg | `false` | 8 | Base de galletas de chocolate y helado de crema americana con trozos de cookies. |
| 12 | Caja Bombón Escocés x6 | 8700 | 6 unidades | `false` | 20 | Bombones de helado de crema bañados en chocolate semiamargo. |
| 13 | Almendrado Artesanal Familiar | 15500 | 1 kg | `true` | 10 | Helado de crema con praliné de almendras, para 8 porciones. |
| 14 | Vaso Affogato Frío de Especialidad | 4300 | 1 vaso | `true` | 25 | Bocha de helado de crema con espresso de especialidad frío. |

### 3.4. Resumen de distribución

| | Cantidad |
| :--- | --: |
| `sauna` / `calor` | 6 |
| `heladeria` / `frio` | 8 |
| `aptoSinTACC = true` | 6 |
| **Total** | **14** |

---

## 4. Regla de negocio: Combo Contraste Térmico

Si el carrito tiene **al menos 1 ítem de rubro `sauna` (`calor`)** y **al menos 1 ítem de rubro `heladeria` (`frio`)**, se aplica automáticamente un **10 % de descuento** sobre el subtotal.

**Ejemplo con combo:** 1 × Sesión Sauna Seco 45 min + 2 × Paleta Artesanal Frutilla al Agua.

| Concepto | Monto |
| :--- | --: |
| Subtotal (9500 + 2 × 2400) | $ 14.300 |
| Descuento Combo Contraste Térmico (-10 %) | -$ 1.430 |
| **Total final** | **$ 12.870** |

**Ejemplo sin combo:** 2 × Pote 1/4 kg Pistacho & Chocolate Amargo → Subtotal $ 10.400, sin descuento, Total $ 10.400 (solo hay ítems `frio`).

---

## 5. Casos de prueba para los filtros

| Consulta | Resultado esperado |
| :--- | :--- |
| `?category=sesiones-sauna` | Productos 1 a 6 |
| `?rubro=heladeria` | Productos 7 a 14 |
| `?temperaturaModo=calor` | Productos 1 a 6 |
| `?aptoSinTACC=true` | Productos 4, 7, 9, 10, 13 y 14 |
| `?rubro=heladeria&aptoSinTACC=true` | Productos 7, 9, 10, 13 y 14 |
| `?category=postres-frios&aptoSinTACC=true` | Productos 13 y 14 |
