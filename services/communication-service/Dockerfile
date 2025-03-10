# Use Node.js 20.x as the base image
FROM node:20.15

# Set the working directory
WORKDIR /usr/src/app

# Copy dependency manifests
COPY package*.json ./
COPY tsconfig*.json ./
COPY nest-cli.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY ./src ./src

# Expose the new port (matching the NestJS listen port)
EXPOSE 4002

# Build the Nest application
RUN npm run build

# Start the application in production mode with dynamic PORT
CMD ["sh", "-c", "PORT=${PORT:-4002} npm run start:prod"]
