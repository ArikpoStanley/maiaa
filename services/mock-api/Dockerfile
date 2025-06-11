# ---- build stage (install deps only) -----------
    FROM node:20-alpine AS base
    WORKDIR /app
    
    # Dependencies first (so they are layer-cached)
    COPY package*.json ./
    RUN npm ci --omit=dev
    
    # App source
    COPY server.js seed.js constants.js ./
    COPY entrypoint.sh /usr/local/bin/entrypoint.sh
    
    # Where json-server will read/write dataa
    VOLUME ["/data"]
    ENV PORT=3020
    
    EXPOSE 3020
    ENTRYPOINT ["sh", "/usr/local/bin/entrypoint.sh"]
    