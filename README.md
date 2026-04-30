# Nexus Contact Management System

Nexus is a full-stack contact management platform with a React + TypeScript frontend and a Spring Boot backend.
It is being built to production-style standards with strong UX, layered architecture, and secure JWT-based authentication.

## Tech Stack

- Frontend: React, TypeScript, Vite, Zustand, TanStack Query, Axios, React Hook Form, Zod, Framer Motion
- Backend: Java 17, Spring Boot, Spring Security, Spring Data JPA, SQL Server, JWT

## Project Structure

```text
backend/   Spring Boot API
frontend/  React client
```

## Current Progress

- Phase 0: project setup complete
- Phase 1: authentication foundation complete (register, login, refresh, logout, protected routing)
- Phase 2+: contact CRUD and profile workflows in progress

## Getting Started

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

```bash
cd backend
mvn spring-boot:run
```

Default backend URL: `http://localhost:8080`  
Default frontend URL: `http://localhost:5173`

## Notes

- Configure your database and JWT settings in `backend/src/main/resources/application.yml`.
- This repository follows a phased build strategy from SRS and UI design specifications.
