# Backend III — ShipNow

API REST desarrollada con Node.js, Express y MongoDB para gestionar usuarios, productos, pedidos y entregas de una plataforma logística.

## Tecnologías

- Node.js
- Express
- MongoDB y Mongoose
- Mocha, Chai y Supertest
- dotenv
- Faker.js
- Winston
- Swagger / OpenAPI
- Multer
- Docker y Docker Compose
- Postman

## Arquitectura

**Router → Controller → Service → Repository → Model**

- **Router:** define los endpoints de la API.
- **Controller:** gestiona las solicitudes y las respuestas HTTP.
- **Service:** contiene la lógica de negocio y las validaciones.
- **Repository:** encapsula el acceso a MongoDB.
- **Model:** define los esquemas y las validaciones de los documentos.
- **Errors:** centraliza los errores de dominio y el middleware global.
- **Config:** centraliza la configuración del entorno, Swagger, base de datos, Winston y Multer.
- **Docs:** contiene la documentación OpenAPI de los endpoints y esquemas.
- **Middlewares:** contiene los middlewares de validación y procesamiento de solicitudes, incluida la carga de archivos.

## Instalación y ejecución local

### Requisitos previos

Para instalar y ejecutar el proyecto se necesita:

- Node.js.
- npm.
- MongoDB instalado y funcionando localmente en el puerto `27017`.

### Clonar el repositorio e instalar dependencias

```bash
git clone https://github.com/Gomez-Dev/backend-101970.git

cd backend-101970

npm install
```

### Configurar el entorno de desarrollo

Crear el archivo `.env` a partir del archivo de ejemplo:

```bash
cp .env.example .env
```

El archivo `.env` debe contener:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/shipnow
NODE_ENV=development
LOG_LEVEL=debug
```

La aplicación utiliza la base de datos `shipnow` para el entorno de desarrollo.

El archivo `.env` contiene la configuración local y no debe subirse al repositorio.

### Iniciar la aplicación

Verificar que el servicio de MongoDB esté iniciado y ejecutar:

```bash
npm run dev
```

La API estará disponible en:

http://localhost:3000

Para ejecutar la aplicación sin el modo de desarrollo:

```bash
npm start
```

## Configuración de entornos

El proyecto contempla tres entornos de ejecución:

| Entorno    | NODE_ENV      | LOG_LEVEL |
| ---------- | ------------- | --------- |
| Desarrollo | `development` | `debug`   |
| Testing    | `test`        | `error`   |
| Producción | `production`  | `info`    |

Los archivos de ejemplo disponibles son:

- `.env.example`
- `.env.test.example`
- `.env.production.example`

Cada entorno utiliza su propia configuración y puede conectarse a una base de datos independiente.

Las variables requeridas son:

| Variable      | Descripción                   |
| ------------- | ----------------------------- |
| `PORT`        | Puerto de ejecución de la API |
| `MONGODB_URI` | Cadena de conexión a MongoDB  |
| `NODE_ENV`    | Entorno de ejecución          |
| `LOG_LEVEL`   | Nivel mínimo de logging       |

La configuración se centraliza en `src/config/env.config.js`.

Al iniciar la aplicación se validan las variables obligatorias, el entorno, el nivel de logging y el puerto. Si falta una variable requerida o su valor es inválido, la aplicación no inicia.

Los archivos `.env` reales no deben subirse al repositorio ni incluirse dentro de las imágenes Docker.

## Documentación interactiva con Swagger

La documentación de la API se encuentra en:

http://localhost:3000/api/docs

Swagger UI permite consultar los métodos HTTP, las rutas, los parámetros, los cuerpos de las solicitudes, las respuestas y los esquemas reutilizables.

La documentación incluye los módulos Users, Products, Orders, Deliveries, Mocks, Logger y Health, además de esquemas reutilizables para usuarios, productos, pedidos, entregas, artículos de pedido y respuestas de éxito y error.

También documenta los endpoints de carga de archivos mediante `multipart/form-data` y los parámetros de paginación de los listados correspondientes.

## Health Check

La API dispone de un endpoint para consultar su estado:

```http
GET /health
```

Ejemplo de respuesta:

```json
{
  "status": "ok",
  "environment": "development",
  "uptime": 125,
  "timestamp": "2026-11-30T13:03:22.388Z"
}
```

Los campos devueltos son:

- `status`: estado de respuesta de la API.
- `environment`: entorno de ejecución.
- `uptime`: tiempo de actividad expresado en segundos.
- `timestamp`: fecha y hora de la consulta.

El endpoint no expone credenciales, cadenas de conexión ni información sensible.

## Endpoints

### Usuarios — `/api/users`

| Método | Ruta                       | Acción                         |
| ------ | -------------------------- | ------------------------------ |
| GET    | `/api/users`               | Listar usuarios                |
| POST   | `/api/users`               | Crear un usuario               |
| GET    | `/api/users/:id`           | Obtener un usuario por ID      |
| PUT    | `/api/users/:id`           | Actualizar un usuario          |
| DELETE | `/api/users/:id`           | Eliminar un usuario            |
| POST   | `/api/users/:id/documents` | Cargar un documento de usuario |

El listado de usuarios admite paginación mediante los parámetros `page` y `limit`.

Ejemplo:

```http
GET /api/users?page=1&limit=10
```

Valores predeterminados:

- `page`: 1.
- `limit`: 10.
- Límite máximo: 100 usuarios por página.

### Productos — `/api/products`

| Método | Ruta                | Acción                     |
| ------ | ------------------- | -------------------------- |
| GET    | `/api/products`     | Listar productos           |
| POST   | `/api/products`     | Crear un producto          |
| GET    | `/api/products/:id` | Obtener un producto por ID |
| PUT    | `/api/products/:id` | Actualizar un producto     |
| DELETE | `/api/products/:id` | Eliminar un producto       |

El listado devuelve únicamente productos cuyo stock es mayor que cero y admite paginación.

Ejemplo:

```http
GET /api/products?page=1&limit=10
```

Valores predeterminados:

- `page`: 1.
- `limit`: 10.
- Límite máximo: 100 productos por página.

Ejemplo de creación de un producto:

```json
{
  "title": "Notebook",
  "description": "Notebook para trabajo",
  "price": 500000,
  "stock": 10
}
```

El servicio determina automáticamente el estado del producto según su stock.

### Pedidos — `/api/orders`

| Método | Ruta              | Acción                   |
| ------ | ----------------- | ------------------------ |
| GET    | `/api/orders`     | Listar pedidos           |
| POST   | `/api/orders`     | Crear un pedido          |
| GET    | `/api/orders/:id` | Obtener un pedido por ID |
| PUT    | `/api/orders/:id` | Actualizar un pedido     |

El listado admite paginación mediante `page` y `limit`.

Ejemplo:

```http
GET /api/orders?page=1&limit=10
```

Valores predeterminados:

- `page`: 1.
- `limit`: 10.
- Límite máximo: 100 pedidos por página.

Los pedidos contienen información del cliente, artículos, dirección de entrega, total, estado y prioridad.

### Entregas — `/api/deliveries`

| Método | Ruta                           | Acción                           |
| ------ | ------------------------------ | -------------------------------- |
| GET    | `/api/deliveries`              | Listar entregas                  |
| POST   | `/api/deliveries`              | Crear una entrega                |
| POST   | `/api/deliveries/:id/receipts` | Cargar un comprobante de entrega |

El listado admite paginación mediante `page` y `limit`, con un valor predeterminado de 10 y un máximo de 100 entregas por página.

Las entregas relacionan un pedido con un conductor y contemplan estados y prioridades definidos mediante constantes.

## Carga de archivos — Multer

El proyecto incorpora Multer para gestionar la carga de documentos y comprobantes mediante solicitudes `multipart/form-data`.

Los archivos se almacenan físicamente en el servidor y sus metadatos se registran en MongoDB, asociados a la entidad correspondiente.

### Tipos de archivos permitidos

- PDF
- JPG
- JPEG
- PNG

**Tamaño máximo permitido: 5 MB por archivo.**

### Documentos de usuarios

Endpoint:

```http
POST /api/users/:id/documents
```

Parámetros:

| Campo          | Tipo   | Descripción                       |
| -------------- | ------ | --------------------------------- |
| `id`           | Path   | Identificador MongoDB del usuario |
| `file`         | File   | Archivo PDF, JPG, JPEG o PNG      |
| `documentType` | String | Tipo de documento                 |

Tipos de documentos admitidos:

- `DNI`
- `DRIVER_LICENSE`
- `ADDRESS_PROOF`

Ejemplo de solicitud mediante Postman:

- Método: `POST`.
- URL: `/api/users/:id/documents`.
- Body: `form-data`.
- Campo `file`: seleccionar el archivo.
- Campo `documentType`: indicar el tipo de documento.

### Comprobantes de entregas

Endpoint:

```http
POST /api/deliveries/:id/receipts
```

Parámetros:

| Campo  | Tipo | Descripción                         |
| ------ | ---- | ----------------------------------- |
| `id`   | Path | Identificador MongoDB de la entrega |
| `file` | File | Archivo PDF, JPG, JPEG o PNG        |

Se permite asociar múltiples comprobantes a una misma entrega mediante solicitudes sucesivas. Cada solicitud permite cargar un archivo.

### Metadatos almacenados

MongoDB almacena los metadatos de los archivos, no su contenido binario.

La información registrada incluye:

- Nombre original.
- Nombre generado para el archivo.
- Ruta de almacenamiento.
- Tipo MIME.
- Tamaño en bytes.
- Tipo de documento, cuando corresponde.
- Fecha de carga.

Los archivos se organizan en las siguientes carpetas:

```text
uploads/
├── users/
└── deliveries/
```

La configuración de Multer se encuentra centralizada en `src/config/multer.config.js` y separada de los routers.

Los directorios de almacenamiento se crean automáticamente cuando se realiza una carga y no necesitan estar incluidos previamente en el repositorio.

La carpeta `uploads/` está excluida del repositorio mediante `.gitignore`.

### Validaciones de carga

La implementación contempla:

- Archivo obligatorio.
- Validación de extensión y tipo MIME.
- Tamaño máximo de 5 MB.
- Validación del campo esperado (`file`).
- Validación del tipo de documento.
- Verificación de existencia del usuario o entrega antes de procesar la carga.
- Manejo de errores durante el almacenamiento y la asociación de archivos.
- Eliminación del archivo físico cuando ocurre un error durante su persistencia.

Los errores de carga se integran con el sistema centralizado de manejo de errores.

Entre los códigos específicos de carga se encuentran:

- `FILE_REQUIRED`
- `INVALID_FILE_TYPE`
- `FILE_TOO_LARGE`
- `UNEXPECTED_FILE_FIELD`
- `INVALID_DOCUMENT_TYPE`
- `FILE_SAVE_ERROR`

## Mocks — `/api/mocks`

| Método | Ruta                      | Acción                              |
| ------ | ------------------------- | ----------------------------------- |
| GET    | `/api/mocks/users?qty=5`  | Generar usuarios simulados          |
| GET    | `/api/mocks/orders?qty=5` | Generar pedidos simulados           |
| POST   | `/api/mocks/seed?qty=3`   | Insertar datos de prueba en MongoDB |

El parámetro `qty` es opcional, tiene un valor predeterminado de `1` y admite cantidades enteras entre `1` y `100`.

- **GET `/api/mocks/users`:** genera usuarios ficticios en memoria, sin persistirlos en MongoDB.
- **GET `/api/mocks/orders`:** genera pedidos ficticios en memoria.
- **POST `/api/mocks/seed`:** crea clientes, un conductor, pedidos y entregas relacionadas en MongoDB.

Las cantidades inválidas o superiores al máximo permitido generan una respuesta HTTP `400`.

**Disponibilidad:** estos endpoints están habilitados únicamente en los entornos de desarrollo y testing. En producción se encuentran deshabilitados.

## Logger — `/loggerTest`

El endpoint `GET /loggerTest` permite validar el sistema de logging de Winston.

Genera registros de prueba para los niveles configurados y devuelve una respuesta de confirmación.

No realiza operaciones de negocio.

Para probarlo:

http://localhost:3000/loggerTest

También puede ejecutarse desde Postman mediante el método GET.

**Disponibilidad:** este endpoint está habilitado únicamente en los entornos de desarrollo y testing. En producción se encuentra deshabilitado.

## Manejo de errores

Los errores se centralizan mediante clases de error de dominio, un diccionario de errores y un middleware global.

La respuesta de error utiliza la siguiente estructura:

```json
{
  "status": "error",
  "code": "USER_NOT_FOUND",
  "message": "Usuario no encontrado"
}
```

Entre los códigos de error definidos se encuentran:

- `USER_NOT_FOUND`
- `PRODUCT_NOT_FOUND`
- `ORDER_NOT_FOUND`
- `DELIVERY_NOT_FOUND`
- `INVALID_ID`
- `INVALID_MOCK_QUANTITY`
- `MOCK_QUANTITY_EXCEEDED`
- `DATABASE_ERROR`
- `INTERNAL_SERVER_ERROR`
- `ROUTE_NOT_FOUND`
- `VALIDATION_ERROR`
- `FILE_REQUIRED`
- `INVALID_FILE_TYPE`
- `FILE_TOO_LARGE`
- `UNEXPECTED_FILE_FIELD`
- `INVALID_DOCUMENT_TYPE`
- `FILE_SAVE_ERROR`

Los errores de validación de Mongoose se responden con HTTP `400` y código `VALIDATION_ERROR`.

Los errores personalizados utilizan los códigos HTTP definidos en el diccionario de errores. Los errores inesperados se procesan mediante el middleware global.

Las rutas inexistentes devuelven HTTP `404` con el código `ROUTE_NOT_FOUND`.

## Testing funcional

El proyecto utiliza las siguientes herramientas:

- **Mocha:** ejecución y organización de las pruebas.
- **Chai:** validación de resultados y respuestas.
- **Supertest:** pruebas HTTP sobre la aplicación Express.

Las pruebas están organizadas dentro de la carpeta `tests/`, separadas por recurso:

```text
tests/
├── app.test.js
├── deliveries.test.js
├── health.test.js
├── logger.test.js
├── mocks.test.js
├── orders.test.js
├── products.test.js
├── setup.js
├── swagger.test.js
└── users.test.js
```

### Configuración del entorno de testing

El entorno de pruebas utiliza una base de datos independiente de la utilizada durante el desarrollo.

Antes de ejecutar los tests, es necesario:

1. Tener MongoDB instalado y funcionando localmente en el puerto `27017`, o utilizar la instancia MongoDB de Docker Compose.
2. Crear el archivo `.env.test` a partir del archivo `.env.test.example`.

Desde Git Bash, ejecutar:

```bash
cp .env.test.example .env.test
```

El archivo `.env.test` debe contener los valores correspondientes a la instancia MongoDB utilizada.

Si se utiliza MongoDB local:

```env
PORT=3001
MONGODB_URI=mongodb://127.0.0.1:27017/shipnow_test
NODE_ENV=test
LOG_LEVEL=error
```

Si se utiliza el servicio MongoDB de Docker Compose, publicado en el puerto `27018`:

```env
PORT=3001
MONGODB_URI=mongodb://127.0.0.1:27018/shipnow_test
NODE_ENV=test
LOG_LEVEL=error
```

La base de datos `shipnow_test` es independiente de la base de desarrollo `shipnow` y de la base de producción `shipnow_production`.

El archivo `tests/setup.js` se encarga de:

- Establecer la conexión con MongoDB.
- Limpiar la base de datos antes de cada prueba.
- Cerrar la conexión al finalizar la ejecución.

La limpieza automática permite ejecutar las pruebas repetidamente sin necesitar una limpieza manual de la base de datos.

### Ejecutar las pruebas

Desde la raíz del proyecto, ejecutar:

```bash
npm test
```

El comando utiliza `.env.test` para cargar las variables del entorno de testing y ejecuta Mocha junto con la configuración inicial definida en `tests/setup.js`.

No es necesario iniciar manualmente el servidor de desarrollo para ejecutar las pruebas. Supertest realiza las solicitudes directamente sobre la aplicación Express.

Es necesario que MongoDB esté iniciado y que el archivo `.env.test` esté correctamente configurado.

### Cobertura de las pruebas

Las pruebas funcionales contemplan:

- **Aplicación:** verificación de respuestas HTTP `404` para rutas inexistentes.
- **Users:** creación, consulta, actualización, eliminación, paginación, validaciones y carga de documentos.
- **Products:** operaciones CRUD, listado paginado y validaciones.
- **Orders:** creación, listado, consulta por ID, actualización de estado y validaciones.
- **Deliveries:** creación, listado paginado, valores predeterminados, validaciones y carga de comprobantes.
- **Mocks:** generación de usuarios y pedidos, validación de cantidades y persistencia mediante seed.
- **Logger:** verificación del endpoint y del manejo de rutas inexistentes.
- **Health Check:** verificación del estado de la API, entorno, uptime y timestamp.
- **Swagger:** generación de la especificación OpenAPI, presencia de los endpoints documentados y acceso HTTP a Swagger UI.

Los escenarios de carga de archivos incluyen:

- Carga correcta de documentos y comprobantes.
- Rechazo de solicitudes sin archivos.
- Rechazo de formatos no permitidos.
- Rechazo de tipos de documento inválidos.
- Rechazo de comprobantes asociados a entregas inexistentes.
- Asociación de múltiples comprobantes a una misma entrega.
- Limpieza del archivo físico cuando falla la persistencia.

**Última ejecución de referencia: 80 pruebas aprobadas.**

## Logging con Winston

Winston registra eventos con fecha, hora y nivel.

Los niveles configurados son `debug`, `http`, `info`, `warning`, `error` y `fatal`.

El nivel mínimo se configura mediante la variable `LOG_LEVEL`.

- **Desarrollo:** `debug`.
- **Testing:** `error`.
- **Producción:** `info`.

Los archivos generados incluyen:

- `logs/combined.log`: registro general de actividad según el nivel mínimo configurado.
- `logs/error.log`: registro exclusivo de errores y niveles superiores.

La salida por consola se habilita exclusivamente en el entorno de desarrollo.

Los archivos de logs generados se excluyen de Git mediante `.gitignore` y de la imagen Docker mediante `.dockerignore`.

En Docker Compose, los logs se conservan mediante el volumen `logs_data`, montado en `/app/logs`.

## Modelos, relaciones y constantes

Los roles, estados y prioridades están centralizados en `src/constants/index.js`.

- Los pedidos referencian al cliente mediante un `ObjectId`.
- Las entregas referencian al pedido y al conductor.
- Los modelos de pedidos y entregas se utilizan en la generación de datos de prueba.
- Los documentos se asocian al modelo de usuario.
- Los comprobantes se asocian al modelo de entrega.
- Los estados y prioridades se definen mediante constantes para mantener valores consistentes en la aplicación.

## Docker

El proyecto incorpora Docker y Docker Compose para construir y ejecutar la API y MongoDB dentro de contenedores independientes.

La imagen de la API se construye a partir de `node:24-slim` mediante un proceso multi-stage:

1. Etapa de dependencias: instala las dependencias necesarias para producción mediante `npm ci --omit=dev`.
2. Etapa de producción: copia las dependencias y los archivos necesarios de la aplicación.

El contenedor de la API:

- Ejecuta la aplicación mediante `npm start`.
- Utiliza el entorno `production`.
- Ejecuta Node.js con un usuario sin privilegios de root.
- Expone el puerto `3000`.
- Crea los directorios necesarios para logs y archivos cargados.
- Incluye un `HEALTHCHECK` que consulta el endpoint `/health`.

### Requisitos previos

- Docker Desktop instalado y en ejecución.
- Docker Compose disponible.

### Servicios de Docker Compose

El archivo `docker-compose.yml` define dos servicios:

| Servicio  | Imagen                                       | Función                      |
| --------- | -------------------------------------------- | ---------------------------- |
| `api`     | Construida localmente mediante el Dockerfile | Ejecuta la API ShipNow       |
| `mongodb` | `mongo:8.0`                                  | Proporciona la base de datos |

La API se conecta a MongoDB mediante la red interna de Docker:

```text
mongodb://mongodb:27017/shipnow_production
```

MongoDB utiliza el puerto `27017` dentro de la red Docker y se publica en el puerto `27018` del equipo anfitrión.

La API utiliza el puerto `3000` dentro del contenedor y se publica en el puerto `3001` del equipo anfitrión.

### Construir y ejecutar los servicios

Desde la raíz del proyecto, donde se encuentran `Dockerfile`, `.dockerignore` y `docker-compose.yml`, ejecutar:

```bash
docker compose up -d --build
```

Docker Compose:

- Construye la imagen de la API.
- Crea la red interna de los servicios.
- Crea los volúmenes persistentes.
- Inicia MongoDB.
- Espera a que MongoDB supere su healthcheck.
- Inicia la API después de verificar la disponibilidad de MongoDB.

### Verificar los contenedores

Consultar los servicios:

```bash
docker compose ps
```

Consultar los registros de la API:

```bash
docker compose logs --tail=30 api
```

Consultar los registros de MongoDB:

```bash
docker compose logs --tail=30 mongodb
```

### Acceder a la API

La API estará disponible en:

http://localhost:3001

La documentación Swagger estará disponible en:

http://localhost:3001/api/docs

El Health Check estará disponible en:

http://localhost:3001/health

MongoDB estará disponible desde el equipo anfitrión en:

```text
mongodb://127.0.0.1:27018/shipnow_production
```

Dentro de la red Docker, los servicios se comunican utilizando sus nombres de servicio y puertos internos.

### Healthchecks

El servicio MongoDB cuenta con una comprobación de salud mediante `mongosh` y `db.adminCommand('ping')`.

El contenedor de la API incluye un `HEALTHCHECK` que realiza una solicitud al endpoint `/health`.

Esto permite comprobar el estado de los servicios y facilita la detección de contenedores que no responden correctamente.

### Persistencia mediante volúmenes

Docker Compose define tres volúmenes:

| Volumen        | Directorio del contenedor | Contenido         |
| -------------- | ------------------------- | ----------------- |
| `mongodb_data` | `/data/db`                | Datos de MongoDB  |
| `uploads_data` | `/app/uploads`            | Archivos cargados |
| `logs_data`    | `/app/logs`               | Archivos de logs  |

Los volúmenes permiten conservar los datos aunque los contenedores se detengan, se eliminen o se vuelvan a crear.

### Administrar los servicios

Detener y eliminar los contenedores y la red, conservando los volúmenes:

```bash
docker compose down
```

Volver a iniciar los servicios:

```bash
docker compose up -d
```

Reconstruir la imagen de la API sin utilizar la caché:

```bash
docker compose build --no-cache api
```

Recrear los contenedores utilizando la imagen reconstruida:

```bash
docker compose up -d --force-recreate
```

Para eliminar también los volúmenes y sus datos persistentes:

```bash
docker compose down -v
```

**Importante:** el último comando elimina los datos persistidos en los volúmenes, incluidos los datos de MongoDB, los archivos cargados y los logs. Esta operación no puede deshacerse.

### Ejecución alternativa con Docker

También es posible construir y ejecutar únicamente la API sin Docker Compose.

Construir la imagen:

```bash
docker build -t shipnow-api .
```

Ejecutar el contenedor:

```bash
docker run -d \
  --name shipnow-api \
  --restart unless-stopped \
  -p 3001:3000 \
  -e NODE_ENV=production \
  -e PORT=3000 \
  -e LOG_LEVEL=info \
  -e MONGODB_URI=mongodb://host.docker.internal:27017/shipnow_production \
  -v shipnow-uploads:/app/uploads \
  -v shipnow-logs:/app/logs \
  shipnow-api:latest
```

Esta modalidad requiere que MongoDB esté disponible y accesible desde el contenedor.

En Windows, `host.docker.internal` permite acceder a servicios que se ejecutan en el equipo anfitrión.

La API estará disponible en:

http://localhost:3001

Los volúmenes `shipnow-uploads` y `shipnow-logs` permiten conservar los archivos cargados y los logs generados.

### Archivos excluidos de la imagen

El archivo `.dockerignore` evita incorporar archivos innecesarios o sensibles al contexto de construcción.

Entre los elementos excluidos se encuentran:

- `node_modules/`
- `.env` y archivos de entorno reales.
- `.git/`
- `logs/`
- Archivos generados en `uploads/`.
- `tests/`
- `coverage/`
- Archivos temporales.

Los archivos de ejemplo de configuración se conservan como referencia, pero no contienen credenciales reales.

## Control de versiones

El repositorio excluye archivos que no deben compartirse, como:

- `node_modules/`
- `.env`
- `.env.test`
- `.env.production`
- Archivos de logs generados.
- Archivos cargados por usuarios en `uploads/`.
- Archivos temporales y resultados de cobertura.

Los archivos de ejemplo de configuración se mantienen disponibles para facilitar la instalación y ejecución del proyecto:

- `.env.example`
- `.env.test.example`
- `.env.production.example`
