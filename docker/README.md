# Docker

Run the complete local stack from this directory:

```bash
docker compose up --build
```

The frontend is served at `http://localhost:3000`, and the backend is exposed at
`http://localhost:8080`. PostgreSQL and Redis store data in named Docker volumes.

Copy `.env.example` to `.env` before using non-default database credentials.
