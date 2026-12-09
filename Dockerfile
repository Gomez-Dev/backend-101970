# ==========================================
# ETAPA 1: Instalación de dependencias
# ==========================================
FROM node:24-slim AS dependencies

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev

# ==========================================
# ETAPA 2: Imagen final de producción
# ==========================================
FROM node:24-slim AS production

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000
ENV LOG_LEVEL=info

# Copiar dependencias de producción
COPY --from=dependencies --chown=node:node /app/node_modules ./node_modules

# Copiar archivos de configuración
COPY --chown=node:node package*.json ./

# Copiar código fuente
COPY --chown=node:node src ./src

# Crear directorios de escritura
RUN mkdir -p /app/logs \
    /app/uploads/users \
    /app/uploads/deliveries \
    && chown -R node:node /app/logs /app/uploads

# Ejecutar sin privilegios de root
USER node

EXPOSE 3000

# Comprobar estado de la API
HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
    CMD node -e "fetch('http://127.0.0.1:'+(process.env.PORT || 3000)+'/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

# Iniciar aplicación
CMD ["npm", "start"]
