# AI Travel Planner

Spring Boot 3.5 REST API scaffold for an AI-assisted travel planner.

## Requirements

- Java 21
- Maven 3.9+

## Run locally

```bash
mvn spring-boot:run
```

The service starts on port `8080`. Health probes are available at `/actuator/health`.

## Package structure

- `config` — application and infrastructure configuration
- `common` — cross-cutting API contracts and error handling
- `trip` — feature package split into `api`, `application`, `domain`, and `infrastructure`

## Docker

```bash
docker build -t ai-travel-planner .
docker run --rm -p 8080:8080 ai-travel-planner
```
