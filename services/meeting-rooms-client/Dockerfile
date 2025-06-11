FROM node:18

WORKDIR /app

# 1️⃣ install ALL deps (dev + prod)
COPY package*.json ./
RUN npm install         

COPY . .

# 3️⃣ build Next.js & generate mock data once
ENV NODE_ENV=production \
    NEXT_PUBLIC_STAGE=staging
RUN npm run build
RUN npm run mock-server:generate

# 4️⃣ expose ports
EXPOSE 3000 3020

# 5️⃣ launch mock API + Next.js with concurrently
CMD ["npm", "run", "staging:start"]

    
    