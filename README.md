# API REST Express (MVC)

API REST construida con Express siguiendo una estructura de carpetas tipo MVC (Models, Services, Controllers, Routes), con middlewares comunes y respuestas JSON unificadas.

### Pasos que seguí para crear este proyecto

1) Estructura de carpetas base
- Crear directorios principales:
  - `src/controllers`
  - `src/routes`
  - `src/models`
  - `src/services`
  - `src/middlewares`
  - `src/config`
  - `src/utils`

2) Configuración de Node/Express
- Crear `package.json` con scripts:
  - `dev`: `nodemon src/server.js`
  - `start`: `node src/server.js`
- Dependencias añadidas: `express`, `cors`, `helmet`, `morgan`, `dotenv`
- Dependencias de desarrollo: `nodemon`

3) App y servidor
- `src/app.js`: configura Express (helmet, cors, json, morgan), monta rutas en `/api/v1`, y registra middlewares de 404 y errores.
- `src/server.js`: carga variables de entorno y levanta el servidor en `process.env.PORT`.

4) Rutas y módulo de usuarios (CRUD en memoria)
- `src/routes/index.js`: endpoint `GET /api/v1/health` y montaje de `/api/v1/users`.
- `src/routes/user.routes.js`: define rutas CRUD.
- `src/controllers/user.controller.js`: orquesta peticiones y respuestas.
- `src/services/user.service.js`: lógica de negocio y validaciones (id, datos requeridos).
- `src/models/user.model.js`: almacenamiento en memoria y operaciones (find, create, update, delete).

5) Middlewares y utilidades
- `src/middlewares/notFound.js`: respuesta 404 para rutas inexistentes.
- `src/middlewares/errorHandler.js`: manejo de errores centralizado con código y mensaje.
- `src/utils/response.js`: helper para respuestas exitosas `{ success: true, data }`.
- `src/config/index.js`: configuración simple (env y port).

6) Documentación y entorno
- Este `README.md` con guía de uso.
- Variables de entorno: `PORT`, `NODE_ENV` (crea un archivo `.env` localmente si lo necesitas).

### Dependencias y por qué

- `express`: Framework HTTP minimalista y robusto para construir APIs.
- `cors`: Habilita CORS para permitir peticiones desde frontends en otros orígenes.
- `helmet`: Añade cabeceras de seguridad por defecto para mitigar riesgos comunes.
- `morgan`: Logger HTTP para registrar requests en desarrollo y ayudar al debugging.
- `dotenv`: Carga variables de entorno desde un archivo `.env` (config fuera del código).
- `nodemon` (dev): Reinicia el servidor automáticamente al detectar cambios en archivos.

### Estructura de carpetas y propósito

- `src/`
  - `app.js`: instancia de Express, middlewares globales y registro de rutas.
  - `server.js`: punto de entrada; levanta el servidor en el puerto configurado.
  - `routes/`
    - `index.js`: router raíz de la API (`/api/v1`), healthcheck y montaje de subrutas.
    - `user.routes.js`: rutas CRUD del recurso `users`.
  - `controllers/`
    - `user.controller.js`: recibe la request, llama a servicios y envía respuestas.
  - `services/`
    - `user.service.js`: validaciones y lógica de negocio para usuarios.
  - `models/`
    - `user.model.js`: acceso a datos (aquí en memoria; fácilmente reemplazable por DB).
  - `middlewares/`
    - `notFound.js`: 404 para rutas no definidas.
    - `errorHandler.js`: captura errores y devuelve JSON consistente.
  - `config/`
    - `index.js`: valores de configuración (env, port).
  - `utils/`
    - `response.js`: helper para respuestas exitosas estándar.

### Cómo ejecutar

- Instalar dependencias:
  - `npm install`
- Desarrollo:
  - `npm run dev`
- Producción:
  - `npm start`

Variables de entorno (opcional):
- `PORT` (por defecto 3000)
- `NODE_ENV` (`development` | `production`)

### Endpoints principales
- `GET /api/v1/health` — Healthcheck.
- Recurso `users`:
  - `GET /api/v1/users`
  - `GET /api/v1/users/:id`
  - `POST /api/v1/users`
  - `PUT /api/v1/users/:id`
  - `DELETE /api/v1/users/:id`

### Convención de respuestas
- Éxito: `{ "success": true, "data": <payload> }`
- Error: `{ "success": false, "message": "<detalle>" }` (y en `development`, puede incluir `details` con el stack)
