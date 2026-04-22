# STOCKHAUS — Sistema de Gestión de Productos

API REST con frontend moderno para administrar inventario de productos. Construido con **Node.js**, **Express.js**, **Mongoose** y **MongoDB Atlas**.

---

## Requisitos previos

- [Node.js](https://nodejs.org/) v18 o superior
- Cuenta en [MongoDB Atlas](https://www.mongodb.com/atlas) (o MongoDB local)
- [Postman](https://www.postman.com/) (opcional, para pruebas de API)

---

## Estructura del proyecto

```
productos/
├── public/
│   └── index.html          # Frontend estático (GSAP + vanilla JS)
├── src/
│   ├── config/
│   │   └── db.js           # Conexión a MongoDB
│   ├── controllers/
│   │   └── productoController.js
│   ├── models/
│   │   └── Producto.js     # Schema Mongoose
│   ├── routes/
│   │   └── productoRoutes.js
│   └── server.js           # Punto de entrada
├── .env                    # Variables de entorno (no subir a git)
├── package.json
└── README.md
```

---

## Instalación

### 1. Entrar a la carpeta del proyecto

```bash
cd productos
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Edita el archivo `.env` en la raíz del proyecto:

```env
MONGO_URI=mongodb+srv://<usuario>:<password>@<cluster>.mongodb.net/<base_de_datos>
PORT=4000
```

> **Ejemplo con MongoDB Atlas:**
> ```env
> MONGO_URI=mongodb+srv://db_user:miPassword@cluster0.abc123.mongodb.net/bd_semana06
> PORT=4000
> ```

> **Ejemplo con MongoDB local:**
> ```env
> MONGO_URI=mongodb://localhost:27017/bd_semana06
> PORT=4000
> ```

### 4. Ejecutar en modo desarrollo

```bash
npm run dev
```

El servidor arrancará en **http://localhost:4000**

---

## Frontend

Abre el navegador en:

```
http://localhost:4000
```

Desde ahí puedes:

| Acción | Cómo hacerlo |
|--------|-------------|
| Crear producto | Botón **"Nuevo Producto"** → llenar formulario |
| Listar productos | Se carga automáticamente al abrir la página |
| Editar producto | Botón **"Editar"** en cada card |
| Eliminar producto | Botón **"Eliminar"** en cada card |
| Filtrar por categoría | Select **"Categoría"** en la barra de controles |
| Buscar por nombre | Campo de búsqueda (se actualiza al escribir) |
| Ordenar por precio | Select **"Ordenar precio"** (↑ asc / ↓ desc) |
| Cambiar paginación | Select **"Por página"** + botones de página |

---

## API REST

Base URL: `http://localhost:4000/api/productos`

### Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| `POST` | `/api/productos` | Crear producto |
| `GET` | `/api/productos` | Listar productos |
| `GET` | `/api/productos/:id` | Obtener producto por ID |
| `PUT` | `/api/productos/:id` | Actualizar producto |
| `DELETE` | `/api/productos/:id` | Eliminar producto |

### Query params para GET /api/productos

| Parámetro | Tipo | Descripción | Ejemplo |
|-----------|------|-------------|---------|
| `page` | Number | Número de página | `?page=1` |
| `limit` | Number | Resultados por página | `?limit=5` |
| `sort` | String | Orden por precio: `asc` o `desc` | `?sort=desc` |
| `nombre` | String | Búsqueda parcial por nombre | `?nombre=camisa` |
| `categoria` | Number | Filtrar por categoría | `?categoria=2` |

**Ejemplo combinado:**
```
GET /api/productos?page=1&limit=5&sort=asc&nombre=polo&categoria=1
```

### Campos del producto

| Campo | Tipo | Requerido | Descripción |
|-------|------|-----------|-------------|
| `nombre` | String | ✓ | Nombre del producto |
| `precio` | Number | ✓ | Precio del producto |
| `stock` | Number | ✓ | Unidades disponibles |
| `categoria` | Number | ✓ | Número de categoría |
| `fechaCreacion` | Date | Auto | Se genera automáticamente |

### Ejemplo de body (POST / PUT)

```json
{
  "nombre": "Zapatilla Deportiva",
  "precio": 89.99,
  "stock": 50,
  "categoria": 1
}
```

---

## Códigos de respuesta

| Código | Situación |
|--------|-----------|
| `200` | OK — consulta / actualización exitosa |
| `201` | Created — producto creado exitosamente |
| `400` | Bad Request — ID inválido o error de validación |
| `404` | Not Found — producto no encontrado |
| `500` | Server Error — error interno del servidor |

---

## Pruebas con Postman

### Crear producto
```
POST http://localhost:4000/api/productos
Content-Type: application/json

{ "nombre": "Polo básico", "precio": 35.00, "stock": 100, "categoria": 2 }
```

### Escenarios de error a verificar

| Prueba | Endpoint | Resultado esperado |
|--------|----------|--------------------|
| ID inválido | `GET /api/productos/123` | 400 — ID inválido |
| ID inexistente | `GET /api/productos/661f8c123abc456def789999` | 404 — no encontrado |
| Sin campos obligatorios | `POST` con body `{}` | 400 — error validación |
| Actualizar ID inexistente | `PUT /api/productos/661f8c123abc456def789999` | 404 — no encontrado |
| Eliminar ID inexistente | `DELETE /api/productos/661f8c123abc456def789999` | 404 — no encontrado |

---

## Scripts disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Inicia con Nodemon (recarga automática) |

---

## Dependencias

| Paquete | Uso |
|---------|-----|
| `express` | Framework HTTP |
| `mongoose` | ODM para MongoDB |
| `dotenv` | Variables de entorno |
| `cors` | Habilitar CORS |
| `morgan` | Logger de requests |
| `nodemon` | Recarga automática (dev) |
