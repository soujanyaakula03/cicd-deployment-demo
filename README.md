# CI/CD Deployment Demo

A simple Node app packaged with Docker, GitHub Actions, and deployment scaffolding.

## What this repo shows

- Dockerized application
- GitHub Actions pipeline for build and deploy flow
- Example deploy script
- Basic health and logging endpoints

## Local run

```bash
docker compose up --build
```

## CI flow

1. Run on push to `main`
2. Install dependencies
3. Run tests
4. Build Docker image
5. Trigger deployment step
