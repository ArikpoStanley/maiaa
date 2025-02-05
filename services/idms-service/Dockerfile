# Use an official Node.js runtime as a parent image
FROM node:20.15

# Set the working directory in the container
WORKDIR /usr/src/app

# Copy package.json and package-lock.json to the working directory
COPY package*.json ./
COPY tsconfig*.json ./

# Install Node.js dependencies
RUN npm ci

# Copy the rest of the application code to the working directory
COPY ./src ./src

# Expose the port on which the app runs (replace with your app's port if necessary)
EXPOSE 4000

# Build app
RUN npm run build

# Command to run your application
CMD [ "npm", "start" ]