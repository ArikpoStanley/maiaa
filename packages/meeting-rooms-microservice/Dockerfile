# Use an official Node.js runtime as a parent image
FROM node:20.15

# Set the working directory in the container
WORKDIR /usr/src/app

# Copy package.json and package-lock.json to the working directory
COPY package*.json ./

# Copy the TypeScript configuration files
COPY tsconfig*.json ./

# Install Node.js dependencies
RUN npm ci

# Copy NestJS CLI configuration
COPY nest-cli.json ./

# Copy the rest of the application code to the working directory
COPY ./src ./src

# Expose the port on which the app runs
EXPOSE 3001

# Build the app using the production TypeScript configuration
RUN npm run build

# Command to run your application
CMD [ "npm", "start:prod" ]
