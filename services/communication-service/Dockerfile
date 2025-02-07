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

# Expose the port (matching the NestJS listen port)
EXPOSE 3000

# Build the Nest application
RUN npm run build

# Start the application in production mode
CMD ["npm", "run", "start:prod"]
