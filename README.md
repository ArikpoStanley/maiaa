# Maiaa Monorepo

Welcome to the **maiaa-monorepo** – a unified repository that consolidates all our services for the Maiaa project. This monorepo includes the following services as submodules:

- **maiaa-meetings-client** (Next.js) – reachable at [staging.maiaa.app](https://staging.maiaa.app)
- **idms-service** (Express/TypeScript) – reachable at [https://idms.maiaa.app](https://idms.maiaa.app)
- **meeting-rooms-microservice** (NestJS) – each service will follow the format `subdomain.maiaa.app`

This repository will be updated as milestone processes progress, ensuring that your development environment is always in sync with our evolving architecture.

## Folder Structure Overview

```bash maiaa-monorepo/
├── copilot/
│   ├── .workspace
│   └── manifest/
│       ├── meeting-rooms-client.yml
│       ├── idms-service.yml
│       └── meeting-rooms-microservice.yml
├── packages/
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
