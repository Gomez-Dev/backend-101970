import winston from "winston";
import { config } from "./env.config.js";

const customLevels = {
  levels: {
    fatal: 0,
    error: 1,
    warning: 2,
    info: 3,
    http: 4,
    debug: 5,
  },
  colors: {
    fatal: "red",
    error: "red",
    warning: "yellow",
    info: "green",
    http: "magenta",
    debug: "blue",
  },
};

winston.addColors(customLevels.colors);

const logFormat = winston.format.combine(
  winston.format.timestamp({
    format: "YYYY-MM-DD HH:mm:ss",
  }),
  winston.format.printf(({ timestamp, level, message }) => {
    return `${timestamp} [${level}] ${message}`;
  }),
);

const transports = [
  // Registro general de actividad
  new winston.transports.File({
    filename: "logs/combined.log",
    level: config.logLevel,
  }),

  // Registro exclusivo de errores y niveles superiores
  new winston.transports.File({
    filename: "logs/error.log",
    level: "error",
  }),
];

// La consola se utiliza exclusivamente en desarrollo.
if (config.nodeEnv === "development") {
  transports.push(
    new winston.transports.Console({
      level: config.logLevel,
      format: winston.format.combine(
        winston.format.colorize({ all: true }),
        logFormat,
      ),
    }),
  );
}

const logger = winston.createLogger({
  levels: customLevels.levels,
  level: config.logLevel,
  format: logFormat,
  transports,
});

export default logger;
