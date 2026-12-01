import express from "express";
import swaggerUi from "swagger-ui-express";

import { config } from "./config/env.config.js";

import productsRouter from "./routes/products.js";
import usersRouter from "./routes/users.js";
import mockRouter from "./routes/mocks.js";
import loggerRouter from "./routes/logger.js";
import ordersRouter from "./routes/orders.js";
import deliveriesRouter from "./routes/deliveries.js";

import errorMiddleware from "./errors/error.middleware.js";
import swaggerSpec from "./config/swagger.config.js";

const app = express();

app.use(express.json());

// Health Check
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    environment: config.nodeEnv,
    uptime: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

// Ocultar documentación de endpoints internos en producción
if (config.nodeEnv === "production") {
  for (const path of Object.keys(swaggerSpec.paths ?? {})) {
    if (path.startsWith("/api/mocks") || path.startsWith("/loggerTest")) {
      delete swaggerSpec.paths[path];
    }
  }

  swaggerSpec.tags = (swaggerSpec.tags ?? []).filter(
    (tag) => !["Mocks", "Logger"].includes(tag.name),
  );
}

// Documentación Swagger
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Rutas principales de la API
app.use("/api/products", productsRouter);
app.use("/api/users", usersRouter);
app.use("/api/orders", ordersRouter);
app.use("/api/deliveries", deliveriesRouter);

// Rutas disponibles solamente fuera de producción
if (config.nodeEnv !== "production") {
  app.use("/api/mocks", mockRouter);
  app.use("/loggerTest", loggerRouter);
}

// Middleware para rutas inexistentes
app.use((req, res, next) => {
  res.status(404).json({
    status: "error",
    code: "ROUTE_NOT_FOUND",
    message: "Ruta no encontrada",
  });
});

// Middleware global de errores
app.use(errorMiddleware);

export default app;
