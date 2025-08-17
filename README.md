# Monorepo POS Parqueadero (Web)

Este repositorio contiene dos proyectos:
- `/api` — Spring Boot (Java 21) con JPA, Security y Flyway.
- `/web` — React + Vite + TypeScript.

## Requisitos
- Docker y Docker Compose **o** Java 21 + Maven y Node 20+.

## Variables
Copia `.env.example` a `.env` si quieres sobreescribir valores.

## Levantar con Docker
```bash
docker compose build
docker compose up
```
- API en `http://localhost:8080`
- Web en `http://localhost:5173`

## Flujo de trabajo
- Ramas: `main` (estable), `develop` (integración), `feature/*`.
- PRs con revisión y checks de CI.
