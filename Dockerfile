
# Imagen oficial de Node.js 24
FROM node:24-slim

# Directorio de trabajo
WORKDIR /app

# Copiar archivos de dependencias
COPY package*.json ./

# Instalar solamente dependencias de producción
RUN npm ci --omit=dev

# Crear directorios necesarios para logs y archivos cargados
RUN mkdir -p /app/logs \
    /app/uploads/users \
    /app/uploads/deliveries \
    && chown -R node:node /app

# Copiar el código fuente
COPY --chown=node:node src ./src

# Configuración predeterminada del contenedor
ENV NODE_ENV=production
ENV PORT=3000
ENV LOG_LEVEL=info

# Puerto de la API
EXPOSE 3000

# Ejecutar con un usuario sin privilegios de root
USER node

# Comprobar el estado de la API
HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
    CMD node -e "fetch('http://127.0.0.1:'+(process.env.PORT||3000)+'/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

# Iniciar la aplicación
CMD ["npm", "start"]
