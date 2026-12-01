/**
 * @swagger
 * /health:
 *   get:
 *     tags:
 *       - Health
 *     summary: Consultar el estado de la API
 *     description: Devuelve información básica sobre el estado y el tiempo de actividad de la API, sin exponer información sensible.
 *     responses:
 *       '200':
 *         description: La API está funcionando correctamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               required:
 *                 - status
 *                 - environment
 *                 - uptime
 *                 - timestamp
 *               properties:
 *                 status:
 *                   type: string
 *                   example: ok
 *                 environment:
 *                   type: string
 *                   description: Entorno de ejecución.
 *                   example: development
 *                 uptime:
 *                   type: integer
 *                   description: Tiempo de actividad de la API expresado en segundos.
 *                   example: 125
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *                   description: Fecha y hora de la consulta.
 *                   example: "2026-11-29T13:03:22.388Z"
 */

export {};
