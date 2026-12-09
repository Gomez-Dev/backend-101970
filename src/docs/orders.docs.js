/**
 * @openapi
 * /api/orders:
 *   get:
 *     tags:
 *       - Orders
 *     summary: Obtener pedidos paginados
 *     description: Devuelve el listado de pedidos registrados mediante paginación. El valor predeterminado es de 10 pedidos por página y el máximo permitido es de 100. Si los parámetros son inválidos o menores que 1, se utilizan los valores predeterminados. Los límites superiores a 100 se ajustan automáticamente a 100.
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
 *         description: Cantidad de pedidos por página. Si el valor es inválido o menor que 1, se utiliza 10. Los valores superiores a 100 se limitan automáticamente a 100.
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 10
 *     responses:
 *       200:
 *         description: Listado de pedidos obtenido correctamente.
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
 *                     $ref: '#/components/schemas/Order'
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
 *                       description: Cantidad total de pedidos registrados.
 *                       example: 25
 *                     page:
 *                       type: integer
 *                       description: Página actual.
 *                       example: 1
 *                     limit:
 *                       type: integer
 *                       description: Cantidad de pedidos por página.
 *                       example: 10
 *                     totalPages:
 *                       type: integer
 *                       description: Cantidad total de páginas disponibles.
 *                       example: 3
 *       500:
 *         description: Error interno del servidor.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               status: error
 *               code: INTERNAL_SERVER_ERROR
 *               message: Error interno del servidor.
 *
 *   post:
 *     tags:
 *       - Orders
 *     summary: Crear un pedido
 *     description: Registra un nuevo pedido.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/OrderInput'
 *     responses:
 *       201:
 *         description: Pedido creado correctamente.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessResponse'
 *       500:
 *         description: Error interno del servidor.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               status: error
 *               code: INTERNAL_SERVER_ERROR
 *               message: Error interno del servidor.
 *
 * /api/orders/{id}:
 *   get:
 *     tags:
 *       - Orders
 *     summary: Obtener un pedido por ID
 *     description: Busca un pedido utilizando su identificador.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Identificador del pedido.
 *     responses:
 *       200:
 *         description: Pedido encontrado.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessResponse'
 *       400:
 *         description: Identificador inválido.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               status: error
 *               code: INVALID_ID
 *               message: El ID proporcionado no es válido
 *       404:
 *         description: Pedido inexistente.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               status: error
 *               code: ORDER_NOT_FOUND
 *               message: Pedido no encontrado
 *       500:
 *         description: Error interno del servidor.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               status: error
 *               code: INTERNAL_SERVER_ERROR
 *               message: Error interno del servidor.
 *
 *   put:
 *     tags:
 *       - Orders
 *     summary: Actualizar un pedido
 *     description: Actualiza los datos de un pedido existente. Las validaciones del modelo se aplican durante la actualización.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Identificador del pedido.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/OrderInput'
 *     responses:
 *       200:
 *         description: Pedido actualizado correctamente.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessResponse'
 *       400:
 *         description: Identificador o datos proporcionados inválidos.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               status: error
 *               code: INVALID_ID
 *               message: El ID proporcionado no es válido
 *       404:
 *         description: Pedido inexistente.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               status: error
 *               code: ORDER_NOT_FOUND
 *               message: Pedido no encontrado
 *       500:
 *         description: Error interno del servidor.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               status: error
 *               code: INTERNAL_SERVER_ERROR
 *               message: Error interno del servidor.
 */
