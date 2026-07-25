# AI Travel Planner

AI Travel Planner is a full-stack monorepo for building an AI-assisted trip-planning experience. It combines a Spring Boot API, a React web client, and local infrastructure definitions for PostgreSQL and Redis.

## Architecture

```mermaid
flowchart LR
    Browser["Browser"] -->|"HTTP :3000"| Frontend["React + Vite frontend\nNginx in Docker"]
    Frontend -->|"/api"| Backend["Spring Boot API\nJava 21"]
    Backend --> Postgres["PostgreSQL"]
    Backend --> Redis["Redis"]
```

The frontend uses React Router for navigation, Axios for HTTP calls, and TanStack Query for server-state management. It serves requests to the API through the `/api` path; Docker's Nginx configuration proxies this path to the backend.

The backend follows a feature-oriented, layered structure. New trip-planning capabilities should keep their HTTP contracts, application workflows, domain rules, and infrastructure adapters together under the `trip` feature.

> PostgreSQL and Redis are included in the local Docker stack and their connection settings are passed to the backend. Persistence and cache client dependencies can be added to the backend as those integrations are implemented.

## Repository layout

```text
.
|- backend/       Spring Boot 3.5 API (Java 21, Maven)
|- frontend/      React, Vite, and TypeScript web client
|- docker/        Docker Compose and container configuration
|- docs/          Architecture, API, product, and runbook documentation
|- infra/         Infrastructure-as-code and deployment configuration
|- scripts/       Repeatable development and operational commands
`- README.md
```

### Backend structure

```text
backend/src/main/java/com/aitravelplanner/
|- common/        Shared API contracts and cross-cutting concerns
|- config/        Application and infrastructure configuration
`- trip/
   |- api/        Controllers and request/response models
   |- application/ Use cases and orchestration
   |- domain/     Business rules and domain models
   `- infrastructure/ Persistence and external-system adapters
```

### Frontend structure

```text
frontend/src/
|- app/           Providers and route definitions
|- features/      Self-contained feature modules
|- pages/         Route-level screens
`- shared/        Reusable API, configuration, and UI code
```

## Prerequisites

For local development, install:

- Java 21
- Maven 3.9 or later
- Node.js 22 or later and npm
- Docker Desktop (optional, for the complete containerized stack)

## Run locally

Run the backend and frontend in separate terminals.

### 1. Start the backend

```bash
cd backend
mvn spring-boot:run
```

The API starts at `http://localhost:8080`. Health information is available at:

- `http://localhost:8080/actuator/health`
- `http://localhost:8080/actuator/info`

To run the backend test suite:

```bash
cd backend
mvn test
```

### 2. Start the frontend

```bash
cd frontend
npm ci
npm run dev
```

Vite prints the local URL when it starts (normally `http://localhost:5173`).

For browser-to-backend calls outside Docker, copy `frontend/.env.example` to `frontend/.env` and set `VITE_API_BASE_URL` to the API URL that matches your development setup.

Useful frontend commands:

```bash
npm run lint
npm run format:check
npm run build
```

## Run with Docker

The Compose stack starts PostgreSQL, Redis, the backend, and the frontend together.

```bash
cd docker
cp .env.example .env   # Optional: customize database credentials
docker compose up --build
```

Services are available at:

| Service | Address |
| --- | --- |
| Frontend | `http://localhost:3000` |
| Backend | `http://localhost:8080` |
| PostgreSQL | Internal Docker network on `postgres:5432` |
| Redis | Internal Docker network on `redis:6379` |

Stop the stack with `docker compose down`. Add `--volumes` only when you intentionally want to remove local PostgreSQL and Redis data.

## Configuration

Configuration is supplied through environment variables so it can differ by environment without source changes.

| Variable | Purpose | Default |
| --- | --- | --- |
| `SERVER_PORT` | Backend HTTP port | `8080` |
| `VITE_API_BASE_URL` | Frontend API base URL | `/api` |
| `POSTGRES_DB` | Docker PostgreSQL database | `travel_planner` |
| `POSTGRES_USER` | Docker PostgreSQL user | `travel_planner` |
| `POSTGRES_PASSWORD` | Docker PostgreSQL password | `travel_planner` |

Never commit real credentials. Environment files other than the tracked `.env.example` templates are ignored by Git.

## Development conventions

- Keep backend code inside a feature package and respect the API/application/domain/infrastructure boundaries.
- Keep frontend feature-specific code in `frontend/src/features/<feature-name>`; place reusable code under `shared`.
- Run `mvn test`, `npm run lint`, and `npm run build` before opening a pull request.
- Put API contracts, architecture decisions, and operational documentation in `docs/` as the platform grows.
