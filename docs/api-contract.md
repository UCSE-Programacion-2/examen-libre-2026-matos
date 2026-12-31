# API Contract — Termo & Frío (Sauna & Heladería Artesanal)

Contrato REST base para alinear `backend/` (Etapa 2) y `frontend/` (Etapa 3). Si realizás ajustes menores en los nombres de campos, mantené este documento sincronizado.

## Base URL (Desarrollo Local)
`http://localhost:4000/api`

---

## 1. Salud del Servidor

### `GET /api/health`
* **Respuesta `200 OK`:**
```json
{
  "status": "ok",
  "service": "termo_y_frio",
  "token": "LIBRE2026-MATOS-TF"
}
```

---

## 2. Autenticación (`/api/auth`)

### `POST /api/auth/register`
* **Body:**
```json
{
  "name": "Usuario Prueba",
  "email": "usuario@termo-y-frio.test",
  "password": "Password123!"
}
```
* **Reglas:** hashear password con `bcryptjs`, ignorar cualquier campo `role` enviado en el body (siempre crea como `user`), nunca devolver `password`.
* **Respuestas:** `201 Created`, `400 Bad Request` (validación), `409 Conflict` (email existente).

### `POST /api/auth/login`
* **Body:**
```json
{
  "email": "usuario@termo-y-frio.test",
  "password": "Password123!"
}
```
* **Respuesta `200 OK`:**
```json
{
  "token": "<JWT>",
  "user": {
    "id": "66f1...",
    "name": "Usuario Prueba",
    "email": "usuario@termo-y-frio.test",
    "role": "user"
  }
}
```
* **Error:** `401 Unauthorized` si las credenciales son inválidas.

---

## 3. Productos (`/api/products`)

### `GET /api/products` (Público)
* Devuelve solo los productos activos (`active` distinto de `false`).
* **Query Params obligatorios (combinables):**
* `category`: filtra por categoría exacta (`sesiones-sauna`, `helados-artesanales`, `postres-frios`).
* `rubro`: filtra por `sauna` o `heladeria`.
* `temperaturaModo`: filtra por `calor` o `frio`.
* `aptoSinTACC`: filtra ítems con `aptoSinTACC=true`.
* **Ejemplo:** `GET /api/products?rubro=heladeria&aptoSinTACC=true&temperaturaModo=frio`
* **Respuesta `200 OK`:**
```json
{
  "items": [
    {
      "name": "Pote 1/2 kg Pistacho & Chocolate Amargo",
      "price": 11500,
      "category": "helados-artesanales",
      "rubro": "heladeria",
      "description": "Helado artesanal de pistacho tostado y chocolate 70% cacao, elaborado a diario.",
      "image": "https://placehold.co/600x400?text=Helado+Artesanal",
      "temperaturaModo": "frio",
      "duracionOPeso": "500 g",
      "aptoSinTACC": true,
      "stock": 18
    }
  ]
}
```

### `GET /api/products/all` (Protegido: `admin`)
* Igual que el anterior, pero incluye los productos dados de baja (`active: false`). Lo usa el inventario de `admin.html`.
* **Respuestas:** `200 OK`, `401 Unauthorized`, `403 Forbidden`.

### `GET /api/products/:id` (Público)
* **Respuestas:**
  * `200 OK` con `{ "item": { ... } }`
  * `400 Bad Request` si `:id` no es un `ObjectId` válido
  * `404 Not Found` si el producto no existe o está dado de baja

### `POST /api/products` (Protegido: `Bearer <token>` + rol `admin`)
* **Headers:** `Authorization: Bearer <JWT_ADMIN>`
* **Body ejemplo:**
```json
{
  "name": "Pote 1/2 kg Pistacho & Chocolate Amargo",
  "price": 11500,
  "category": "helados-artesanales",
  "rubro": "heladeria",
  "description": "Helado artesanal de pistacho tostado y chocolate 70% cacao, elaborado a diario.",
  "image": "https://placehold.co/600x400?text=Helado+Artesanal",
  "temperaturaModo": "frio",
  "duracionOPeso": "500 g",
  "aptoSinTACC": true,
  "stock": 18
}
```
* **Respuestas:** `201 Created`, `400 Bad Request`, `401 Unauthorized`, `403 Forbidden`.

### `PUT /api/products/:id` o `PATCH /api/products/:id` (Protegido: `admin`)
* **Respuestas:** `200 OK`, `400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`.

### `DELETE /api/products/:id` (Protegido: `admin`)
* **Eliminación lógica:** no borra el documento, lo marca con `active: false`. Se reactiva con `PATCH /api/products/:id` y `{ "active": true }`.
* **Respuestas:** `200 OK`, `400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`.

---

## 4. Formato Estándar de Errores

Todas las respuestas de error (`400`, `401`, `403`, `404`, `409`, `500`) deben respetar un formato uniforme:

```json
{
  "error": {
    "code": "BAD_REQUEST",
    "message": "Descripción clara del error para el cliente"
  }
}
```
