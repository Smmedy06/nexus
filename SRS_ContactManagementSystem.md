# Software Requirements Specification (SRS)
## Contact Management System — "Nexus"
**Version:** 1.0  
**Author:** [Your Name] — Summer Internship Project  
**Date:** May 2026  
**Status:** Active Development

---

## Table of Contents

1. [Introduction](#1-introduction)
2. [Overall Description](#2-overall-description)
3. [System Architecture & Tech Stack](#3-system-architecture--tech-stack)
4. [Functional Requirements](#4-functional-requirements)
5. [Non-Functional Requirements](#5-non-functional-requirements)
6. [Database Design](#6-database-design)
7. [API Contract](#7-api-contract)
8. [Development Phases & Milestones](#8-development-phases--milestones)
9. [Testing Strategy](#9-testing-strategy)
10. [Error Handling & Logging](#10-error-handling--logging)
11. [Security Requirements](#11-security-requirements)
12. [Git Strategy](#12-git-strategy)

---

## 1. Introduction

### 1.1 Purpose
This SRS defines requirements for **Nexus** — a production-grade, web-based Contact Management System built during a summer internship. It serves as the single source of truth for development, testing, and review.

### 1.2 Scope
Nexus enables authenticated users to create, organize, search, update, and delete personal contacts via a modern React.js frontend backed by a Spring Boot REST API and SQL Server database.

### 1.3 Definitions
| Term | Definition |
|---|---|
| CMS | Contact Management System |
| JWT | JSON Web Token — used for stateless auth |
| DTO | Data Transfer Object — used between layers |
| SLF4J | Simple Logging Facade for Java |
| SonarQube | Static code analysis tool |
| JPA | Java Persistence API |

### 1.4 References
- Spring Boot 3.x documentation
- React 18 documentation
- OWASP Top 10 Security Guidelines
- SQL Server best practices

---

## 2. Overall Description

### 2.1 Product Perspective
Nexus is a standalone web application. Users register, authenticate, and manage their own isolated contact lists. No cross-user contact sharing in v1.

### 2.2 User Classes
| User Class | Description |
|---|---|
| Registered User | Authenticated user with full CRUD on their contacts |
| Guest | Unauthenticated — can only see login/register screens |

### 2.3 Operating Environment
- **Backend:** Java 17+, Spring Boot 3.x, runs on port 8080
- **Frontend:** React 18, Vite, runs on port 5173 (dev) / Nginx (prod)
- **Database:** SQL Server 2019+
- **CI/CD:** Git + SonarQube
- **Browser Support:** Chrome 110+, Firefox 110+, Edge 110+, Safari 16+

### 2.4 Design Constraints
- All API responses follow a consistent `ApiResponse<T>` wrapper
- Passwords stored as bcrypt hashes (never plaintext)
- JWT tokens expire in 24h; refresh tokens in 7 days
- Pagination defaults: page size 10, max 50

---

## 3. System Architecture & Tech Stack

### 3.1 Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                    React.js Frontend                    │
│         (Vite + React Query + Zustand + Axios)          │
└──────────────────────┬──────────────────────────────────┘
                       │ HTTPS REST (JSON)
┌──────────────────────▼──────────────────────────────────┐
│               Spring Boot REST API                      │
│  ┌─────────────┐  ┌──────────────┐  ┌───────────────┐  │
│  │  Controller │→ │   Service    │→ │  Repository   │  │
│  │   Layer     │  │    Layer     │  │    Layer      │  │
│  └─────────────┘  └──────────────┘  └───────┬───────┘  │
│  ┌──────────────────────────────────────────▼───────┐   │
│  │        Spring Data JPA + Hibernate               │   │
│  └──────────────────────────────────────────────────┘   │
└──────────────────────┬──────────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────────┐
│                   SQL Server                            │
└─────────────────────────────────────────────────────────┘
```

### 3.2 Technology Stack

**Backend**
- Java 17
- Spring Boot 3.2.x
- Spring Security 6 (JWT)
- Spring Data JPA + Hibernate 6
- SLF4J + Logback
- JUnit 5 + Mockito
- MapStruct (DTO mapping)
- Lombok
- Maven

**Frontend**
- React 18 + Vite
- TypeScript
- React Query (TanStack Query v5)
- Zustand (global state)
- Axios (HTTP client)
- React Hook Form + Zod (form validation)
- Framer Motion (animations)
- React Hot Toast (notifications)

**Infrastructure**
- SQL Server 2019
- SonarQube
- Git (GitHub/GitLab)

### 3.3 Project Structure

```
nexus/
├── backend/
│   └── src/
│       ├── main/java/com/nexus/
│       │   ├── config/          # Security, CORS, Swagger configs
│       │   ├── controller/      # REST controllers
│       │   ├── service/         # Business logic interfaces + impl
│       │   ├── repository/      # JPA repositories
│       │   ├── entity/          # JPA entities
│       │   ├── dto/             # Request/Response DTOs
│       │   ├── mapper/          # MapStruct mappers
│       │   ├── exception/       # Custom exceptions + global handler
│       │   ├── security/        # JWT filter, UserDetails, etc.
│       │   └── util/            # Utilities
│       └── test/
│           ├── controller/
│           ├── service/
│           └── repository/
└── frontend/
    └── src/
        ├── api/             # Axios instance + API calls
        ├── components/      # Reusable UI components
        ├── pages/           # Route-level page components
        ├── hooks/           # Custom React hooks
        ├── store/           # Zustand stores
        ├── types/           # TypeScript types
        └── utils/           # Helpers
```

---

## 4. Functional Requirements

### 4.1 User Authentication & Authorization

#### 4.1.1 User Registration

**FR-AUTH-001:** Users can self-register using either email or phone number.

**Inputs:**
| Field | Type | Constraints |
|---|---|---|
| firstName | String | Required, 2–50 chars |
| lastName | String | Required, 2–50 chars |
| email | String | Required if no phone, valid email format, unique |
| phoneNumber | String | Required if no email, E.164 format, unique |
| password | String | Required, 8–72 chars, min 1 upper + 1 digit + 1 special |
| confirmPassword | String | Must match password |

**Business Rules:**
- At least one of email or phone must be provided
- Email and phone must be globally unique across users
- Password stored as bcrypt hash (cost factor 12)
- User is assigned `ROLE_USER` by default
- On success: return JWT + refresh token, auto-login

**FR-AUTH-002:** Email verification (optional enhancement — see Phase 3)

#### 4.1.2 User Login

**FR-AUTH-003:** Users can log in using their registered credentials.

**Inputs:**
| Field | Type | Constraints |
|---|---|---|
| identifier | String | Email or phone number |
| password | String | Required |
| rememberMe | Boolean | Optional, extends token expiry to 7d |

**Business Rules:**
- 5 failed attempts within 15 minutes → account temporarily locked for 30 minutes
- On success: return `{ accessToken, refreshToken, expiresIn, user }` 
- Log login events (timestamp, IP, user-agent)

#### 4.1.3 Token Refresh

**FR-AUTH-004:** Access tokens can be refreshed using a valid refresh token without re-login.

- Endpoint: `POST /api/auth/refresh`
- Rotate refresh token on each use (one-time use)
- Invalidate refresh token on logout

#### 4.1.4 Logout

**FR-AUTH-005:** Users can log out.
- Invalidate refresh token in DB
- Clear client-side tokens

#### 4.1.5 Change Password

**FR-AUTH-006:** Authenticated users can change their password.

**Inputs:**
| Field | Type | Constraints |
|---|---|---|
| currentPassword | String | Must match stored hash |
| newPassword | String | Same rules as registration |
| confirmNewPassword | String | Must match newPassword |

**Business Rules:**
- New password cannot be the same as current
- Invalidate all existing refresh tokens on password change (force re-login)
- Log password change event

---

### 4.2 Contact Management

#### 4.2.1 Contact Data Model

Each contact belongs to one user and contains:

| Field | Type | Constraints |
|---|---|---|
| firstName | String | Required, 1–100 chars |
| lastName | String | Optional, 1–100 chars |
| title | String | Optional (Mr, Mrs, Dr, Prof, etc.) |
| company | String | Optional |
| jobTitle | String | Optional |
| notes | Text | Optional, max 2000 chars |
| profilePictureUrl | String | Optional |
| birthday | Date | Optional |
| isFavorite | Boolean | Default false |
| tags | List\<String\> | Optional, for grouping |
| emailAddresses | List\<ContactEmail\> | At least one if no phone |
| phoneNumbers | List\<ContactPhone\> | At least one if no email |
| addresses | List\<ContactAddress\> | Optional |

**ContactEmail:**
| Field | Values |
|---|---|
| label | WORK, PERSONAL, OTHER |
| value | Valid email format |
| isPrimary | Boolean |

**ContactPhone:**
| Field | Values |
|---|---|
| label | WORK, HOME, PERSONAL, MOBILE, OTHER |
| value | E.164 or local format |
| isPrimary | Boolean |

**ContactAddress:**
| Field | Type |
|---|---|
| label | HOME, WORK, OTHER |
| street | String |
| city | String |
| state | String |
| country | String |
| postalCode | String |

#### 4.2.2 List Contacts (Paginated)

**FR-CONTACT-001:** Display all contacts in a paginated list, sorted alphabetically by last name by default.

**Query Parameters:**
| Parameter | Default | Description |
|---|---|---|
| page | 0 | Zero-based page index |
| size | 10 | Records per page (max 50) |
| sort | lastName,asc | Field + direction |
| search | — | Full text search |
| tag | — | Filter by tag |
| favorite | — | Filter favorites only |

**Response includes:** contacts array, totalElements, totalPages, currentPage, pageSize

#### 4.2.3 Search & Filter Contacts

**FR-CONTACT-002:** Users can search contacts by firstName, lastName, email, phone, company.
- Search is case-insensitive, partial match supported (LIKE %term%)
- Filter by tag, favorite status, or contact completeness

#### 4.2.4 Create Contact

**FR-CONTACT-003:** Users can create a new contact.
- At least firstName is required
- At least one email or phone required (soft validation — warning only)
- Contact is associated with the authenticated user
- Duplicate detection: warn if a contact with the same name + email already exists

#### 4.2.5 Update Contact

**FR-CONTACT-004:** Users can update any field of an existing contact.
- Only the owning user can update their contact
- Full replace (PUT) supported; partial update (PATCH) preferred for UX

#### 4.2.6 Delete Contact

**FR-CONTACT-005:** Users can delete a contact after a confirmation step.
- Soft delete preferred (set `deletedAt` timestamp) for data safety
- Bulk delete: select multiple contacts and delete together (Phase 2)

#### 4.2.7 View Contact Profile

**FR-CONTACT-006:** Users can view the full detail profile of any contact.
- Shows all fields, profile picture, linked phones/emails/addresses

#### 4.2.8 Favorite Contacts

**FR-CONTACT-007:** Users can mark/unmark contacts as favorites.
- Favorites appear first in list or on a dedicated "Favorites" tab

#### 4.2.9 Contact Tags

**FR-CONTACT-008:** Users can create and assign custom tags to contacts.
- Tags are user-scoped (not global)
- Contacts can be filtered by tag

---

### 4.3 User Profile

**FR-PROFILE-001:** Authenticated users can view their profile information (name, email/phone, created date, contact count).

**FR-PROFILE-002:** Users can update their display name and profile picture.

**FR-PROFILE-003:** Logout clears session and redirects to login.

---

### 4.4 Optional / Phase 3 Features

**FR-OPT-001 — Export:**  
Users can export all contacts to CSV or VCF (vCard) format.

**FR-OPT-002 — Import:**  
Users can import contacts from a CSV or VCF file.  
- Preview before import  
- Skip duplicates or update existing  

**FR-OPT-003 — Email Verification:**  
On registration with email, send a verification email with a time-limited token.

**FR-OPT-004 — Forgot Password:**  
Send password reset link to registered email.

**FR-OPT-005 — Activity Log:**  
Show users a log of their recent activity (logins, contact changes).

---

## 5. Non-Functional Requirements

### 5.1 Performance
- List contacts API response: < 300ms for up to 1000 contacts
- Full-text search: < 500ms
- Page load (initial): < 2s on broadband

### 5.2 Security
- All endpoints (except /auth) require valid JWT
- Passwords never returned in any API response
- CORS restricted to frontend origin
- SQL injection prevention via parameterized queries (JPA handles this)
- XSS prevention via output encoding in React (default behavior)
- Rate limiting on `/auth/login`: 10 req/min per IP
- HTTPS enforced in production

### 5.3 Scalability
- Stateless backend — horizontally scalable
- Database indexes on: `user_id`, `last_name`, `email`, `phone`, `deleted_at`

### 5.4 Accessibility
- Keyboard navigation support for all modals
- ARIA labels on interactive elements
- Color contrast ratio ≥ 4.5:1 (WCAG AA)

### 5.5 Code Quality (SonarQube Gates)
- Coverage: ≥ 70% on service and controller layers
- No critical or blocker issues
- Duplicated lines: < 5%
- Technical debt ratio: < 10%

---

## 6. Database Design

### 6.1 Entity Relationship Overview

```
users
  └──< contacts
         ├──< contact_emails
         ├──< contact_phones
         ├──< contact_addresses
         └──< contact_tags
```

### 6.2 Table Definitions

#### `users`
```sql
CREATE TABLE users (
  id            BIGINT IDENTITY(1,1) PRIMARY KEY,
  first_name    NVARCHAR(100)  NOT NULL,
  last_name     NVARCHAR(100)  NOT NULL,
  email         NVARCHAR(255)  UNIQUE,
  phone_number  NVARCHAR(20)   UNIQUE,
  password_hash NVARCHAR(255)  NOT NULL,
  role          NVARCHAR(20)   NOT NULL DEFAULT 'ROLE_USER',
  is_active     BIT            NOT NULL DEFAULT 1,
  failed_attempts INT          NOT NULL DEFAULT 0,
  locked_until  DATETIME2,
  created_at    DATETIME2      NOT NULL DEFAULT GETDATE(),
  updated_at    DATETIME2      NOT NULL DEFAULT GETDATE()
);
```

#### `refresh_tokens`
```sql
CREATE TABLE refresh_tokens (
  id          BIGINT IDENTITY(1,1) PRIMARY KEY,
  user_id     BIGINT        NOT NULL REFERENCES users(id),
  token       NVARCHAR(500) NOT NULL UNIQUE,
  expires_at  DATETIME2     NOT NULL,
  revoked     BIT           NOT NULL DEFAULT 0,
  created_at  DATETIME2     NOT NULL DEFAULT GETDATE()
);
```

#### `contacts`
```sql
CREATE TABLE contacts (
  id                 BIGINT IDENTITY(1,1) PRIMARY KEY,
  user_id            BIGINT         NOT NULL REFERENCES users(id),
  first_name         NVARCHAR(100)  NOT NULL,
  last_name          NVARCHAR(100),
  title              NVARCHAR(50),
  company            NVARCHAR(200),
  job_title          NVARCHAR(200),
  notes              NVARCHAR(2000),
  profile_picture_url NVARCHAR(500),
  birthday           DATE,
  is_favorite        BIT            NOT NULL DEFAULT 0,
  created_at         DATETIME2      NOT NULL DEFAULT GETDATE(),
  updated_at         DATETIME2      NOT NULL DEFAULT GETDATE(),
  deleted_at         DATETIME2      -- soft delete
);
CREATE INDEX idx_contacts_user_id   ON contacts(user_id);
CREATE INDEX idx_contacts_last_name ON contacts(last_name);
CREATE INDEX idx_contacts_deleted   ON contacts(deleted_at);
```

#### `contact_emails`
```sql
CREATE TABLE contact_emails (
  id         BIGINT IDENTITY(1,1) PRIMARY KEY,
  contact_id BIGINT        NOT NULL REFERENCES contacts(id) ON DELETE CASCADE,
  label      NVARCHAR(20)  NOT NULL DEFAULT 'PERSONAL', -- WORK|PERSONAL|OTHER
  value      NVARCHAR(255) NOT NULL,
  is_primary BIT           NOT NULL DEFAULT 0
);
CREATE INDEX idx_contact_emails_contact ON contact_emails(contact_id);
```

#### `contact_phones`
```sql
CREATE TABLE contact_phones (
  id         BIGINT IDENTITY(1,1) PRIMARY KEY,
  contact_id BIGINT       NOT NULL REFERENCES contacts(id) ON DELETE CASCADE,
  label      NVARCHAR(20) NOT NULL DEFAULT 'MOBILE', -- WORK|HOME|PERSONAL|MOBILE|OTHER
  value      NVARCHAR(30) NOT NULL,
  is_primary BIT          NOT NULL DEFAULT 0
);
```

#### `contact_addresses`
```sql
CREATE TABLE contact_addresses (
  id          BIGINT IDENTITY(1,1) PRIMARY KEY,
  contact_id  BIGINT       NOT NULL REFERENCES contacts(id) ON DELETE CASCADE,
  label       NVARCHAR(20) NOT NULL DEFAULT 'HOME',
  street      NVARCHAR(200),
  city        NVARCHAR(100),
  state       NVARCHAR(100),
  country     NVARCHAR(100),
  postal_code NVARCHAR(20)
);
```

#### `contact_tags`
```sql
CREATE TABLE contact_tags (
  id         BIGINT IDENTITY(1,1) PRIMARY KEY,
  user_id    BIGINT        NOT NULL REFERENCES users(id),
  contact_id BIGINT        NOT NULL REFERENCES contacts(id) ON DELETE CASCADE,
  tag        NVARCHAR(50)  NOT NULL,
  UNIQUE (contact_id, tag)
);
CREATE INDEX idx_tags_user ON contact_tags(user_id);
```

---

## 7. API Contract

### 7.1 Standard Response Wrapper
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... },
  "timestamp": "2026-05-01T10:00:00Z"
}
```

Error response:
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    { "field": "email", "message": "Email already in use" }
  ],
  "timestamp": "2026-05-01T10:00:00Z"
}
```

### 7.2 Auth Endpoints

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | None | Register new user |
| POST | `/api/auth/login` | None | Login |
| POST | `/api/auth/refresh` | None | Refresh access token |
| POST | `/api/auth/logout` | JWT | Logout |
| PUT | `/api/auth/change-password` | JWT | Change password |
| GET | `/api/auth/me` | JWT | Get current user |

### 7.3 Contact Endpoints

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/contacts` | JWT | List contacts (paginated) |
| POST | `/api/contacts` | JWT | Create contact |
| GET | `/api/contacts/{id}` | JWT | Get contact by ID |
| PUT | `/api/contacts/{id}` | JWT | Replace contact |
| PATCH | `/api/contacts/{id}` | JWT | Partial update |
| DELETE | `/api/contacts/{id}` | JWT | Soft delete contact |
| PATCH | `/api/contacts/{id}/favorite` | JWT | Toggle favorite |
| DELETE | `/api/contacts` | JWT | Bulk delete (Phase 2) |
| GET | `/api/contacts/export` | JWT | Export to CSV/VCF (Phase 3) |
| POST | `/api/contacts/import` | JWT | Import from file (Phase 3) |

### 7.4 User Endpoints

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/users/profile` | JWT | Get profile |
| PUT | `/api/users/profile` | JWT | Update profile |

### 7.5 HTTP Status Code Usage

| Status | Usage |
|---|---|
| 200 | Successful GET / PUT / PATCH |
| 201 | Successful POST (created) |
| 204 | Successful DELETE |
| 400 | Validation error / bad request |
| 401 | Missing or invalid JWT |
| 403 | Forbidden (accessing another user's resource) |
| 404 | Resource not found |
| 409 | Conflict (duplicate email/phone) |
| 429 | Rate limit exceeded |
| 500 | Unexpected server error |

---

## 8. Development Phases & Milestones

> Use these phases to structure your Git commits and branches.

---

### Phase 0: Project Setup (Week 1)
**Goal:** Working skeleton, both frontend and backend run locally.

**Backend:**
- [ ] Initialize Spring Boot project (Spring Initializr)
  - Dependencies: Web, Security, Data JPA, Validation, Lombok, DevTools
- [ ] Configure `application.yml` for dev/prod profiles
- [ ] Connect to SQL Server, test connection
- [ ] Set up Logback configuration (`logback-spring.xml`)
- [ ] Configure SonarQube plugin in `pom.xml`
- [ ] Create base `ApiResponse<T>` wrapper class

**Frontend:**
- [ ] Initialize React + Vite + TypeScript project
- [ ] Install dependencies: Axios, React Query, Zustand, React Hook Form, Zod, Framer Motion
- [ ] Set up folder structure
- [ ] Configure Axios instance with base URL + JWT interceptor
- [ ] Set up React Router v6 with route guards

**Git:**
- [ ] Initialize repo with `.gitignore` for Java + Node
- [ ] Create `main`, `develop` branches
- [ ] Set up branch protection on `main`

**Commit tag:** `feat(setup): initialize project structure`

---

### Phase 1: Authentication (Week 1–2)
**Goal:** Users can register, login, and logout. JWT flow works end-to-end.

**Backend:**
- [ ] Create `User` entity + `UserRepository`
- [ ] Create `RefreshToken` entity + repository
- [ ] Implement `UserDetailsService` for Spring Security
- [ ] Implement JWT utility (generate, validate, extract claims)
- [ ] Implement JWT filter (`OncePerRequestFilter`)
- [ ] Configure `SecurityFilterChain` (permit /auth/**, secure rest)
- [ ] Implement `AuthService`: register, login, refresh, logout
- [ ] Implement `AuthController` with all auth endpoints
- [ ] Implement global `@ControllerAdvice` exception handler
- [ ] Add account lockout logic (failed attempts)
- [ ] Write unit tests: `AuthServiceTest`, `AuthControllerTest`

**Frontend:**
- [ ] Build Login page with form validation (Zod schema)
- [ ] Build Registration page with form validation
- [ ] Implement auth Zustand store (token, user, isAuthenticated)
- [ ] Implement Axios interceptors (attach token, handle 401 refresh)
- [ ] Protected route wrapper component
- [ ] Redirect to contacts on login, to login on logout

**Commit tags:** `feat(auth): implement JWT registration and login`

---

### Phase 2: Contact CRUD (Week 2–3)
**Goal:** Full contact management works — create, list, edit, delete, search.

**Backend:**
- [ ] Create all contact-related entities (`Contact`, `ContactEmail`, `ContactPhone`, `ContactAddress`, `ContactTag`)
- [ ] Create `ContactRepository` with custom JPQL queries for search + pagination
- [ ] Create DTOs: `ContactCreateDto`, `ContactUpdateDto`, `ContactResponseDto`, `ContactSummaryDto`
- [ ] Set up MapStruct mappers for Contact
- [ ] Implement `ContactService` + `ContactServiceImpl`
  - `getContacts(userId, pageable, searchParams)`
  - `getContactById(userId, contactId)`
  - `createContact(userId, dto)`
  - `updateContact(userId, contactId, dto)`
  - `deleteContact(userId, contactId)` (soft delete)
  - `toggleFavorite(userId, contactId)`
- [ ] Implement `ContactController` with all endpoints
- [ ] Add ownership check (user can only access their contacts)
- [ ] Write unit tests: `ContactServiceTest`, `ContactControllerTest`
- [ ] Integration test for pagination + search

**Frontend:**
- [ ] Contact list page with paginated table/card view
- [ ] Search bar with debounce (300ms)
- [ ] Create contact modal with form
- [ ] Edit contact modal pre-populated with current data
- [ ] Delete confirmation modal
- [ ] Contact detail panel/drawer
- [ ] Favorite toggle button
- [ ] Tag display on contact cards
- [ ] React Query hooks: `useContacts`, `useContact`, `useCreateContact`, `useUpdateContact`, `useDeleteContact`

**Commit tags:** `feat(contacts): implement contact CRUD with pagination`

---

### Phase 3: User Profile & Polish (Week 3–4)
**Goal:** Profile screen, change password, UX polish, loading states.

**Backend:**
- [ ] Implement `UserService`: getProfile, updateProfile
- [ ] Implement `UserController`
- [ ] Change password endpoint with current password validation
- [ ] Invalidate tokens on password change
- [ ] Add request/response logging (SLF4J + Logback)
- [ ] Log all auth events + contact mutations
- [ ] Review all exception messages — user-friendly

**Frontend:**
- [ ] User profile page
- [ ] Change password modal
- [ ] Skeleton loaders for all data-fetching states
- [ ] Empty state illustrations
- [ ] Error boundaries
- [ ] Global toast notifications (success/error/info)
- [ ] Responsive design — works on tablet

**Commit tags:** `feat(profile): user profile and change password`

---

### Phase 4: Code Quality & Testing (Week 4)
**Goal:** SonarQube passes, coverage ≥ 70%, all critical paths tested.

**Backend:**
- [ ] Complete unit tests for all service methods
- [ ] Complete unit tests for all controller endpoints (MockMvc)
- [ ] Repository layer integration tests with H2 (in-memory)
- [ ] Run SonarQube analysis, fix all critical/blocker issues
- [ ] Address code smells and duplication

**Frontend:**
- [ ] Validate all Zod schemas handle edge cases
- [ ] Manual testing checklist for all user flows
- [ ] Fix any console warnings

**Commit tags:** `test(coverage): reach 70% coverage threshold`

---

### Phase 5: Optional Features (Week 5+)
**Goal:** Enhancements if time permits.

- [ ] Export contacts to CSV
- [ ] Import contacts from CSV with preview
- [ ] Bulk delete (checkbox selection)
- [ ] Tag management UI (create, rename, delete tags)
- [ ] Forgot password flow
- [ ] Email verification on registration

**Commit tags:** `feat(export): contact CSV export`

---

## 9. Testing Strategy

### 9.1 Unit Testing (JUnit 5 + Mockito)

**Test naming convention:** `methodName_stateUnderTest_expectedBehavior`

**What to test:**
- `AuthService`: register (success, duplicate email, weak password), login (success, wrong password, locked account)
- `ContactService`: getContacts (empty, paginated), createContact (success, validation), updateContact (success, not owner), deleteContact (soft delete)
- `ContactController`: HTTP status codes, response body shape, auth required

**Example structure:**
```java
@ExtendWith(MockitoExtension.class)
class ContactServiceTest {
    @Mock private ContactRepository contactRepository;
    @Mock private UserRepository userRepository;
    @InjectMocks private ContactServiceImpl contactService;

    @Test
    void createContact_WithValidData_ShouldReturnContactResponse() { ... }

    @Test
    void createContact_WhenUserNotFound_ShouldThrowResourceNotFoundException() { ... }

    @Test
    void deleteContact_WhenNotOwner_ShouldThrowForbiddenException() { ... }
}
```

### 9.2 Integration Testing

- Use Spring Boot test slices (`@WebMvcTest`, `@DataJpaTest`)
- H2 in-memory database for repository tests
- MockMvc for controller tests

### 9.3 Manual Testing Checklist

**Auth Flow:**
- [ ] Register with email → auto-login → redirect to contacts
- [ ] Register with duplicate email → error message shown
- [ ] Login with wrong password → error + lockout after 5 attempts
- [ ] Token expiry → auto-refresh happens transparently
- [ ] Logout → cannot access protected routes

**Contacts Flow:**
- [ ] Create contact with all fields → appears in list
- [ ] Create contact with only name → appears
- [ ] Edit contact → changes reflected immediately
- [ ] Delete contact → confirmation modal → contact removed
- [ ] Search "smi" → returns all contacts with "smi" in name/email
- [ ] Paginate → next/prev works correctly

---

## 10. Error Handling & Logging

### 10.1 Global Exception Handler

```java
@RestControllerAdvice
public class GlobalExceptionHandler {
    // Handle validation errors (400)
    @ExceptionHandler(MethodArgumentNotValidException.class)
    // Handle not found (404)
    @ExceptionHandler(ResourceNotFoundException.class)
    // Handle forbidden (403)
    @ExceptionHandler(ForbiddenException.class)
    // Handle conflict (409)
    @ExceptionHandler(ConflictException.class)
    // Handle unexpected (500)
    @ExceptionHandler(Exception.class)
}
```

### 10.2 Custom Exceptions

| Exception | HTTP Code | Usage |
|---|---|---|
| `ResourceNotFoundException` | 404 | Entity not found |
| `ForbiddenException` | 403 | Accessing another user's data |
| `ConflictException` | 409 | Duplicate email/phone |
| `AuthenticationException` | 401 | Invalid credentials |
| `AccountLockedException` | 423 | Too many failed logins |

### 10.3 Logging Strategy (SLF4J + Logback)

**Log levels:**
- `INFO`: User actions (login, register, contact created/updated/deleted)
- `WARN`: Failed login attempt, rate limit hit, token expiry
- `ERROR`: Unexpected exceptions (always include stack trace)
- `DEBUG`: Repository queries, JWT parsing (dev profile only)

**Log format (JSON in production):**
```
[timestamp] [level] [thread] [class] [userId] message
```

**What to log:**
- Every auth event with user ID + IP
- Every contact mutation (create/update/delete) with user ID + contact ID
- All 5xx errors with full stack trace
- Request durations for all API calls

---

## 11. Security Requirements

### 11.1 JWT Configuration
- Algorithm: HS256
- Access token TTL: 24 hours
- Refresh token TTL: 7 days
- Store access token in memory (Zustand), refresh token in `httpOnly` cookie (preferred) or localStorage

### 11.2 Password Policy
- Minimum 8 characters
- At least 1 uppercase, 1 digit, 1 special character
- BCrypt cost factor: 12
- Cannot reuse last 3 passwords (Phase 3)

### 11.3 Authorization
- Every contact endpoint checks `contact.userId == authenticatedUserId`
- Throw `ForbiddenException` on mismatch (never leak that the contact exists)

### 11.4 CORS Configuration
```java
@Bean
CorsConfigurationSource corsConfigurationSource() {
    CorsConfiguration config = new CorsConfiguration();
    config.setAllowedOrigins(List.of("http://localhost:5173"));
    config.setAllowedMethods(List.of("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"));
    config.setAllowedHeaders(List.of("*"));
    config.setAllowCredentials(true);
    return source;
}
```

---

## 12. Git Strategy

### 12.1 Branch Model

```
main           ← production-ready only
└── develop    ← integration branch
    ├── feat/auth-jwt
    ├── feat/contact-crud
    ├── feat/user-profile
    ├── fix/pagination-bug
    └── chore/sonarqube-setup
```

### 12.2 Commit Convention (Conventional Commits)

```
<type>(<scope>): <short description>

[optional body]
[optional footer]
```

**Types:** `feat`, `fix`, `test`, `refactor`, `chore`, `docs`, `style`  
**Scopes:** `auth`, `contacts`, `profile`, `db`, `security`, `ui`, `api`

**Examples:**
```
feat(contacts): add paginated contact list with search
fix(auth): resolve token expiry not triggering refresh
test(contacts): add ContactServiceTest with 80% coverage
chore(sonar): configure SonarQube quality gates
```

### 12.3 PR Checklist
Before merging to `develop`:
- [ ] All unit tests pass
- [ ] No SonarQube critical issues introduced
- [ ] Logging added for new features
- [ ] DTOs used — no entity exposed directly in API
- [ ] Swagger/OpenAPI docs updated

---

*End of SRS — Nexus Contact Management System v1.0*
