/**
 * @swagger
 * /api/deliveries:
 *   get:
 *     tags:
 *       - Deliveries
 *     summary: Listar entregas paginadas
 *     description: Devuelve las entregas registradas mediante paginación. El valor predeterminado es de 10 entregas por página y el máximo permitido es de 100. Si los parámetros son inválidos o menores que 1, se utilizan los valores predeterminados. Los límites superiores a 100 se ajustan automáticamente a 100.
 *     parameters:
 *       - in: query
 *         name: page
 *         required: false
 *         description: Número de página solicitada. Si el valor es inválido o menor que 1, se utiliza 1.
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *       - in: query
 *         name: limit
 *         required: false
 *         description: Cantidad de entregas por página. Si el valor es inválido o menor que 1, se utiliza 10. Los valores superiores a 100 se limitan automáticamente a 100.
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 10
 *     responses:
 *       '200':
 *         description: Entregas obtenidas correctamente.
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
 *                     $ref: '#/components/schemas/Delivery'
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
 *                       description: Cantidad total de entregas registradas.
 *                       example: 25
 *                     page:
 *                       type: integer
 *                       description: Página actual.
 *                       example: 1
 *                     limit:
 *                       type: integer
 *                       description: Cantidad de entregas por página.
 *                       example: 10
 *                     totalPages:
 *                       type: integer
 *                       description: Cantidad total de páginas disponibles.
 *                       example: 3
 *       '500':
 *         description: Error interno al consultar las entregas.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *
 *   post:
 *     tags:
 *       - Deliveries
 *     summary: Crear una entrega
 *     description: Registra una entrega asociada a un pedido y un conductor existentes.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - order
 *               - driver
 *             properties:
 *               order:
 *                 type: string
 *                 description: ID del pedido.
 *                 example: 65a123456789abcdef123456
 *               driver:
 *                 type: string
 *                 description: ID del conductor.
 *                 example: 65b123456789abcdef123456
 *               status:
 *                 type: string
 *                 enum:
 *                   - ASSIGNED
 *                 default: ASSIGNED
 *               priority:
 *                 type: string
 *                 enum:
 *                   - LOW
 *                   - NORMAL
 *                   - HIGH
 *                 default: NORMAL
 *     responses:
 *       '201':
 *         description: Entrega creada correctamente.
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
 *                   $ref: '#/components/schemas/Delivery'
 *       '400':
 *         description: Datos de la entrega inválidos.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       '500':
 *         description: Error interno al crear la entrega.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *
 * /api/deliveries/{id}/receipts:
 *   post:
 *     tags:
 *       - Deliveries
 *     summary: Cargar un comprobante de entrega
 *     description: Permite asociar múltiples comprobantes PDF, JPG, JPEG o PNG a una entrega existente. Cada solicitud permite cargar un archivo de hasta 5 MB.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Identificador MongoDB de la entrega.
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
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *                 description: Archivo PDF, JPG, JPEG o PNG. Máximo 5 MB.
 *     responses:
 *       '200':
 *         description: Comprobante cargado y asociado correctamente a la entrega.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               required:
 *                 - status
 *                 - message
 *                 - payload
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 message:
 *                   type: string
 *                   example: Comprobante cargado correctamente
 *                 payload:
 *                   $ref: '#/components/schemas/Delivery'
 *       '400':
 *         description: Archivo faltante, formato no permitido o campo de archivo incorrecto.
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
 *                 summary: Formato no permitido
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
 *       '404':
 *         description: Entrega no encontrada.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             examples:
 *               DELIVERY_NOT_FOUND:
 *                 summary: Entrega inexistente
 *                 value:
 *                   status: error
 *                   code: DELIVERY_NOT_FOUND
 *                   message: Entrega no encontrada
 *       '413':
 *         description: El archivo supera el tamaño máximo permitido de 5 MB.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             examples:
 *               FILE_TOO_LARGE:
 *                 summary: Archivo superior a 5 MB
 *                 value:
 *                   status: error
 *                   code: FILE_TOO_LARGE
 *                   message: El archivo supera el tamaño máximo permitido de 5 MB
 *       '500':
 *         description: Error interno al guardar el comprobante.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             examples:
 *               FILE_SAVE_ERROR:
 *                 summary: Error de persistencia
 *                 value:
 *                   status: error
 *                   code: FILE_SAVE_ERROR
 *                   message: No se pudo guardar el archivo
 */

export {};
