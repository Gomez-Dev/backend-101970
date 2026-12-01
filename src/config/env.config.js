import dotenv from "dotenv";

const environmentFiles = {
  development: ".env",
  test: ".env.test",
  production: ".env.production",
};

const nodeEnv = process.env.NODE_ENV || "development";

dotenv.config({
  path: environmentFiles[nodeEnv] || ".env",
  override: false,
});

const requiredEnvVariables = ["PORT", "MONGODB_URI", "NODE_ENV", "LOG_LEVEL"];

for (const variable of requiredEnvVariables) {
  if (!process.env[variable]) {
    throw new Error(`Falta la variable de entorno requerida: ${variable}`);
  }
}

const validEnvironments = ["development", "test", "production"];

if (!validEnvironments.includes(process.env.NODE_ENV)) {
  throw new Error("NODE_ENV debe ser development, test o production");
}

const validLogLevels = ["fatal", "error", "warning", "info", "http", "debug"];

if (!validLogLevels.includes(process.env.LOG_LEVEL)) {
  throw new Error(
    `LOG_LEVEL debe ser uno de estos valores: ${validLogLevels.join(", ")}`,
  );
}

const port = Number(process.env.PORT);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT debe ser un número entero entre 1 y 65535");
}

export const config = {
  port,
  mongoUri: process.env.MONGODB_URI,
  nodeEnv: process.env.NODE_ENV,
  logLevel: process.env.LOG_LEVEL,
};
