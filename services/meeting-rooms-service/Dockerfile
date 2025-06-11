# Use a full Node.js image for better memory handling in staging
FROM node:18

# Set the working directory
WORKDIR /app

# Copy dependency files first (to leverage Docker cache)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application
COPY . .

# Set environment variables for staging
ENV NODE_ENV=staging
ENV NEXT_PRIVATE_USE_TURBOPACK=0

# Expose ports:
# - 3000 for Next.js frontend
# - 3020 for the mock server
EXPOSE 3000 3020

# Run both the Next.js app and mock server
CMD ["npm", "run", "staging:with-mock"]



# # Use an official Node.js runtime as a parent image
# FROM node:18-alpine

# # Set the working directory in the container
# WORKDIR /app

# # Copy the package.json and package-lock.json files
# COPY package*.json ./

# # Install dependencies
# RUN npm install

# # Copy the rest of the application code
# COPY . .

# # Build the Next.js application
# RUN npm run build

# # Expose the port the app runs on
# EXPOSE 3000

# # Start the application
# CMD ["npm", "run", "start"]