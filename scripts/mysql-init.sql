-- Nexus: optional manual DB creation (Spring Boot also creates DB via JDBC URL createDatabaseIfNotExist=true).
CREATE DATABASE IF NOT EXISTS nexus
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE nexus;

-- Tables are created/updated by Hibernate (ddl-auto: update). Demo user + contacts are seeded on first boot (spring profile dev).
