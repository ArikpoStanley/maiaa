# Maiaa Monorepo

Welcome to the Maiaa Monorepo! This repository contains all our core services consolidated into one place under the `services/` folder. Our goal is to simplify development and deployment by allowing developers to clone one repository and use Docker Compose to build, run, and test all services simultaneously.

---

## Overview

- **Simplified Workflow:** Instead of juggling multiple repositories (one per service), all services are housed in this monorepo. This means you only need to clone one repo and use a single `docker compose` command to spin everything up.
- **Easy Deployment:** With our Docker Compose setup, building and starting all services is as simple as running `docker compose up -d`. This saves time and reduces errors compared to cloning and starting each service separately.
- **Future-Proof:** As our processes mature, this monorepo can evolve into a full-fledged integrated environment with advanced CI/CD pipelines and improved service coordination. The README will be updated accordingly.
- **Why Not Separate Repos?**  
  Maintaining each service in a separate repository means developers would need to clone multiple repos, build individual images, and start each container separately (or manage a complex multi-repo Docker Compose setup). Our approach keeps things simple and consistent—one repo, one command, all services running!

---

## Folder Structure

Below is an example of our monorepo structure:



```bash maiaa-monorepo/
├── copilot/
│   ├── .workspace
│   └── manifest/
│       ├── meeting-rooms-client.yml
│       ├── idms-service.yml
│       └── meeting-rooms-microservice.yml
├── services/
│   ├── meeting-rooms-client/
│   ├── idms-service/
│   ├── meeting-rooms-microservice/
│   └── ... etc.
├── .github/
│   └── workflows/
│       ├── meeting-rooms-client.yml
│       ├── idms-service.yml
│       └── meeting-rooms-microservice.yml
├── docker-compose.yml
├── README.md
└── .gitignore

```

## Getting Started

### Prerequisites

Before you begin, make sure you have the following installed on your development machine:

- **[Docker Desktop](https://www.docker.com/products/docker-desktop)** (or Docker Engine)
- **Docker Compose** (typically comes with Docker Desktop)
- **[Git](https://git-scm.com/)**


Verify Docker is running by executing:

```bash

docker --version

docker compose version

```

## Cloning the Repository

### Clone the monorepo to your local machine:

```bash git clone https://github.com/maiaaIO/maiaa-monorepo.git
cd maiaa-monorepo
```

## Starting the Services

Use the provided docker-compose.yml to build and run all services. To start in detached mode (in the background), run:

```bash
docker compose up -d
```
To view logs for a specific service (e.g., idms-service), run:


```bash

docker compose logs -f idms-service

```
To stop all services, run:

```bash
docker compose down
```

## Adding a New Service
If you need to add a new service, follow these steps:

### Navigate to the Services Directory:

```bash
cd services
```

###  Create a New Service Folder:

Use a standardized naming convention (e.g., all lowercase, hyphen-separated). For example, to add a new service named new-service:

```bash
mkdir new-service
cd new-service
```

###  Initialize Your Service:

For an Express.js service, you can initialize it as follows:

```bash
npm init -y
npm install express

```

Create an index.js file with a basic Express server:

```bash
// index.js
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Hello from New Service!');
});

app.listen(port, () => {
  console.log(`New Service listening on port ${port}`);
});


```

# Document Your Service

## README
Create a `README.md` inside the new service folder with instructions on how to run the service.

## Environment Variables
Create an example `.env.example` file. For example:

```bash
# .env.example
PORT=3000
NODE_ENV=development

```

This helps infra engineers and other developers know which environment variables are required.

# Test, Commit, and Push

Run your tests (if any), and then commit your changes:

```bash
git add .
git commit -m "Add new-service with basic Express setup"
git push origin your-branch-name

```

# Documentation & Future Updates

 All new services should include a `README.md` and an example `.env` file. This ensures everyone knows how to start and configure the service.

As our project evolves, this `README` will be updated to reflect changes and improvements in our workflow.



