# Use an official AWS Lambda base image
FROM public.ecr.aws/lambda/nodejs:20

# Set the working directory
WORKDIR ${LAMBDA_TASK_ROOT}

# Copy package.json and package-lock.json (if you have one) into the container
COPY package*.json ./
COPY tsconfig.json ./
COPY babel.config.json ./
# Install dependencies
RUN npm install

COPY src ./src

RUN npm run build

# Set the CMD to your handler (filename.functionName)
CMD ["dist/index.handler"]