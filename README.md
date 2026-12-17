<div align="center">

# Chatbot Desk

**Incident management platform · Full-stack prototype**

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)

</div>

## Overview

An experimental full-stack application exploring incident intake, messaging integration, ticket management and operational dashboards. This repository contains an earlier prototype, not the production platform.

## Architecture

The backend separates domain contracts, persistence adapters, HTTP controllers and application services. The frontend separates application services, domain models, infrastructure and presentation components.

```mermaid
flowchart LR
    UI[React dashboard] --> API[Express REST API]
    API --> Services[Services and use cases]
    Services --> Repos[Repository contracts and implementations]
    Repos --> DB[(MongoDB)]
    Bot[Messaging adapter - experimental] -.-> Services
```

## Repository structure

```text
backend/
  src/
    config/
    data/
    domain/
    infrastructure/
    presentation/
frontend/
  incidences/
    src/
      application/
      domain/
      infrastructure/
      presentation/
```

## Capabilities explored

- Ticket creation, retrieval and updates.
- City and site management.
- User registration and login.
- JWT and password hashing components.
- Dashboard views, filtering and status management.
- Experimental conversational flows using BuilderBot and Baileys.

## Development

Install compatible Node.js and npm versions. Each application has its own dependencies.

```bash
cd backend
npm ci
```

```bash
cd frontend/incidences
npm ci
npm run dev
```

The backend requires a MongoDB instance and local environment configuration. Review `backend/src/config/plugins/envs.plugin.ts` for the configuration contract. Start it with `npm run dev` only after configuring isolated test services. Docker configuration is available in the backend directory.

Use synthetic data and local test credentials only. Frontend mock modes exist for development; they are not production authentication mechanisms.

## API overview

The REST API mounts route groups under `/api`:

- `/tickets`
- `/parkings`
- `/cities`
- `/auth`
- `/users`

## Status and limitations

This is an historical development prototype. Builds and automated tests have not been independently verified for this documentation update. Messaging startup is disabled in the current server entry point. Authentication and authorization enforcement, CORS, environment handling, dependency security and branding/data sanitization require review before deployment or use as a public demo. Do not connect it to production systems.

## Author

Julio César Aguilera — [GitHub profile](https://github.com/jouledev99).
