# Nexus Contact Management System

Full-stack contact management: React + TypeScript (Vite) frontend and Spring Boot + JWT backend backed by **MySQL**.

## Project layout

```text
backend/          Spring Boot API (port 8080)
frontend/         React SPA (port 5173)
scripts/          Optional SQL helpers
```

## Prerequisites

- **Node.js** (for the frontend)
- **JDK 17+** (required for Spring Boot 3.x — JDK 11 is not supported)
- **MySQL 8+** running locally with credentials aligned to `backend/src/main/resources/application.yml`

Default JDBC URL creates the database if missing:

```text
jdbc:mysql://localhost:3306/nexus?createDatabaseIfNotExist=true&...
```

### MySQL (optional manual create)

```bash
mysql -u root -p < scripts/mysql-init.sql
```

## Demo data (dev profile)

`spring.profiles.active` defaults to **`dev`**. On first startup with an **empty** `users` table, the backend seeds:

| Field | Value |
|--------|--------|
| Email | `demo@nexus.app` |
| Password | `Demo@123` |

Plus **12** realistic contacts (mixed companies, emails, phones, some favorites).

## Run locally

### 1. Backend

From PowerShell **in `backend`** (uses Maven Wrapper; no global Maven needed):

```powershell
.\mvnw.cmd spring-boot:run
```

**JAVA_HOME must point to the JDK root**, not `...\bin`. Example:

```text
JAVA_HOME=C:\Program Files\Java\jdk-17
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173), register or log in as **`demo@nexus.app`** / **`Demo@123`**.

## Configuration

- Database & JWT: `backend/src/main/resources/application.yml`
- API base URL (frontend): `frontend/src/api/client.ts` (`http://localhost:8080/api`)

## Progress

- Phase 0–1: setup + JWT auth
- Phase 2: contacts API + UI wiring (create/edit modal and polish next)

See also `SRS_ContactManagementSystem.md` and `UI_Design_Spec_Nexus.md`.
