/**
 * @swagger
 *
 * /api/users:
 *   get:
 *     tags:
 *       - Users
 *     summary: Listar usuarios
 *     description: Obtiene los usuarios registrados mediante paginación. El límite predeterminado es de 10 usuarios y el máximo permitido es de 100.
 *     parameters:
 *       - in: query
 *         name: page
 *         required: false
 *         description: Número de página solicitada.
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *       - in: query
 *         name: limit
 *         required: false
 *         description: Cantidad de usuarios por página. El máximo permitido es 100.
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 10
 *     responses:
 *       '200':
 *         description: Usuarios obtenidos correctamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               required:
 *                 - status
 *                 - payload
 *                 - pagination
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 payload:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/User'
 *                 pagination:
 *                   type: object
 *                   required:
 *                     - total
 *                     - page
 *                     - limit
 *                     - totalPages
 *                   properties:
 *                     total:
 *                       type: integer
 *                       description: Cantidad total de usuarios registrados.
 *                       example: 25
 *                     page:
 *                       type: integer
 *                       description: Página actual.
 *                       example: 1
 *                     limit:
 *                       type: integer
 *                       description: Cantidad de usuarios por página.
 *                       example: 10
 *                     totalPages:
 *                       type: integer
 *                       description: Cantidad total de páginas disponibles.
 *                       example: 3
 *       '500':
 *         description: Error interno del servidor.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *
 *   post:
 *     tags:
 *       - Users
 *     summary: Crear un usuario
 *     description: Crea un usuario utilizando los datos enviados en el cuerpo.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserInput'
 *     responses:
 *       '201':
 *         description: Usuario creado correctamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               required:
 *                 - status
 *                 - payload
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 payload:
 *                   $ref: '#/components/schemas/User'
 *       '400':
 *         description: Datos enviados inválidos.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       '500':
 *         description: Error interno del servidor.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *
 * /api/users/{id}:
 *   parameters:
 *     - in: path
 *       name: id
 *       required: true
 *       schema:
 *         type: string
 *       description: Identificador MongoDB del usuario.
 *
 *   get:
 *     tags:
 *       - Users
 *     summary: Obtener un usuario por ID
 *     responses:
 *       '200':
 *         description: Usuario encontrado.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               required:
 *                 - status
 *                 - payload
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 payload:
 *                   $ref: '#/components/schemas/User'
 *       '400':
 *         description: El ID proporcionado no es válido.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       '404':
 *         description: Usuario no encontrado.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       '500':
 *         description: Error interno del servidor.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *
 *   put:
 *     tags:
 *       - Users
 *     summary: Actualizar un usuario
 *     description: Actualiza un usuario existente con los datos enviados.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserInput'
 *     responses:
 *       '200':
 *         description: Usuario actualizado correctamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               required:
 *                 - status
 *                 - payload
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 payload:
 *                   $ref: '#/components/schemas/User'
 *       '400':
 *         description: El ID proporcionado no es válido o los datos enviados son incorrectos.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       '404':
 *         description: Usuario no encontrado.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       '500':
 *         description: Error interno del servidor.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *
 *   delete:
 *     tags:
 *       - Users
 *     summary: Eliminar un usuario
 *     responses:
 *       '200':
 *         description: Usuario eliminado correctamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               required:
 *                 - status
 *                 - payload
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 payload:
 *                   $ref: '#/components/schemas/User'
 *       '400':
 *         description: El ID proporcionado no es válido.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       '404':
 *         description: Usuario no encontrado.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       '500':
 *         description: Error interno del servidor.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *
 * /api/users/{id}/documents:
 *   post:
 *     tags:
 *       - Users
 *     summary: Cargar un documento de usuario
 *     description: Permite cargar documentos PDF, JPG, JPEG o PNG asociados a un usuario. El tamaño máximo permitido es de 5 MB.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Identificador MongoDB del usuario.
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - file
 *               - documentType
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *                 description: Archivo PDF, JPG, JPEG o PNG. Máximo 5 MB.
 *               documentType:
 *                 type: string
 *                 description: Tipo de documento que se está cargando.
 *                 enum:
 *                   - DNI
 *                   - DRIVER_LICENSE
 *                   - ADDRESS_PROOF
 *                 example: DNI
 *     responses:
 *       '200':
 *         description: Documento cargado correctamente y asociado al usuario.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 message:
 *                   type: string
 *                   example: Documento cargado correctamente
 *                 payload:
 *                   $ref: '#/components/schemas/User'
 *
 *       '400':
 *         description: Archivo faltante, formato no permitido, campo incorrecto o tipo de documento inválido.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             examples:
 *               FILE_REQUIRED:
 *                 summary: Archivo obligatorio
 *                 value:
 *                   status: error
 *                   code: FILE_REQUIRED
 *                   message: Debes adjuntar un archivo
 *               INVALID_FILE_TYPE:
 *                 summary: Formato de archivo no permitido
 *                 value:
 *                   status: error
 *                   code: INVALID_FILE_TYPE
 *                   message: El tipo de archivo no está permitido
 *               UNEXPECTED_FILE_FIELD:
 *                 summary: Campo de archivo incorrecto
 *                 value:
 *                   status: error
 *                   code: UNEXPECTED_FILE_FIELD
 *                   message: El campo del archivo no es válido
 *               INVALID_DOCUMENT_TYPE:
 *                 summary: Tipo de documento inválido
 *                 value:
 *                   status: error
 *                   code: INVALID_DOCUMENT_TYPE
 *                   message: El tipo de documento no es válido
 *
 *       '404':
 *         description: Usuario no encontrado.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               status: error
 *               code: USER_NOT_FOUND
 *               message: Usuario no encontrado
 *
 *       '413':
 *         description: El archivo supera el tamaño máximo permitido de 5 MB.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               status: error
 *               code: FILE_TOO_LARGE
 *               message: El archivo supera el tamaño máximo permitido de 5 MB
 *
 *       '500':
 *         description: Error al guardar el archivo.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               status: error
 *               code: FILE_SAVE_ERROR
 *               message: No se pudo guardar el archivo
 */

export {};
