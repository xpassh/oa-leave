# OA Leave & Approval (Demo)

This repository contains a minimal starter skeleton for an OA (Office Automation) leave & approval demo.

Components:
- backend: Java 17, Spring Boot 3.1.4, Maven, JWT (jjwt), Flyway, PostgreSQL, Lombok, Spring Security
- frontend: React + TypeScript + Vite + Ant Design, Axios
- database: PostgreSQL (docker-compose starts postgres:15-alpine)

Quick start (dev):

1. Start PostgreSQL via docker-compose:

   docker-compose up -d

   This will start a Postgres instance on port 5432 with database `oa_leave` and user `oa` / `oa_pass`.

2. Build & run backend (requires Java 17 + Maven):

   cd backend
   ./mvnw spring-boot:run

   Backend runs on http://localhost:8080

3. Start frontend (requires Node 18+):

   cd frontend
   npm install
   npm run dev

Demo credentials (seeded via SQL migration):
- alice / password
- bob / password

Notes/TODO:
- Replace JWT secret in application.yml with a secure secret (or provide via env variable)
- Implement proper password hashing and user creation flow
- Expand APIs and frontend for full feature set

License: demo / internal
