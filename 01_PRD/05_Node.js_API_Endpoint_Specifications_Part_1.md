# 05_Node.js_API_Endpoint_Specifications.md

# Part 1 — API Architecture, Standards & Authentication

**Product:** Library Management System (LMS)

**Backend Framework:** Node.js + Express.js

**API Style:** RESTful API

**Database:** SQLite 3.x

**Authentication:** JSON Web Token (JWT)

**API Version:** v1

**Base URL:**

```text
http://localhost:3000/api/v1
```

Production:

```text
https://api.library.example.com/api/v1
```

---

# Table of Contents

1. API Overview
2. Architecture
3. Technology Stack
4. API Standards
5. Authentication Flow
6. Authorization (RBAC)
7. Standard Request Format
8. Standard Response Format
9. Error Response Standard
10. HTTP Status Codes
11. Authentication Endpoints

---

# 1. API Overview

Backend menggunakan arsitektur **RESTful API** sehingga Frontend (React, Vue, Angular, Mobile App) dapat menggunakan endpoint yang sama.

Semua komunikasi menggunakan:

- HTTPS (Production)
- JSON
- UTF-8

---

# 2. API Architecture

```text
Frontend

     │

 HTTPS / JSON

     │

Express.js REST API

     │

Service Layer

     │

Repository Layer

     │

SQLite Database
```

---

# API Layer

```
Controller

↓

Service

↓

Repository

↓

SQLite
```

---

# Folder Structure

```text
src/

├── controllers/

├── routes/

├── middleware/

├── services/

├── repositories/

├── validators/

├── models/

├── config/

├── utils/

└── app.js
```

---

# 3. Technology Stack

| Component | Technology |
|-----------|------------|
| Runtime | Node.js LTS |
| Framework | Express.js |
| Authentication | JWT |
| Password Hash | bcrypt |
| Validation | express-validator / zod |
| Logging | Winston / Pino |
| Database | SQLite |
| ORM (Opsional) | Prisma / Sequelize / Knex |
| Documentation | OpenAPI (Swagger) |

---

# 4. API Standards

## Content Type

Seluruh endpoint menggunakan:

```http
Content-Type: application/json
```

---

## Character Encoding

```text
UTF-8
```

---

## Date Format

ISO 8601

Contoh:

```text
2026-08-07T10:30:00Z
```

---

## Pagination

```http
GET /books?page=1&limit=20
```

---

## Filtering

```http
GET /books?category=Programming
```

---

## Sorting

```http
GET /books?sort=title&order=asc
```

---

## Search

```http
GET /books?search=nodejs
```

---

# 5. Authentication Flow

```text
Login

↓

Validate Email

↓

Validate Password

↓

Generate JWT

↓

Return Token

↓

Client Save Token

↓

Authorization Header

↓

Protected Endpoint
```

---

# Authorization Header

```http
Authorization: Bearer <jwt_token>
```

---

# JWT Payload

```json
{
  "userId": 10,
  "role": "LIBRARIAN",
  "email": "admin@library.com"
}
```

---

# Token Expiration

Default:

```
30 Minutes
```

Refresh Token:

```
Future Version
```

---

# 6. Authorization (RBAC)

| Role | Permission |
|------|------------|
| MEMBER | Read Own Data |
| LIBRARIAN | Full Access |

---

## Permission Matrix

| Module | Member | Librarian |
|----------|:------:|:--------:|
| Dashboard | ✅ | ✅ |
| Books | Read | CRUD |
| Categories | Read | CRUD |
| Authors | Read | CRUD |
| Publishers | Read | CRUD |
| Shelves | Read | CRUD |
| Members | Self | CRUD |
| Borrow | Create | CRUD |
| Return | View | CRUD |
| Reports | ❌ | Full |
| Settings | Self | CRUD |

---

# 7. Standard Request Format

POST

```json
{
  "title": "Node.js Design Patterns",
  "authorId": 2,
  "publisherId": 1,
  "categoryId": 5,
  "stockTotal": 10
}
```

---

PUT

```json
{
  "title": "Updated Book Title"
}
```

---

PATCH

```json
{
  "status": "AVAILABLE"
}
```

---

# 8. Standard Success Response

## Success

```json
{
  "success": true,
  "message": "Success",
  "data": {}
}
```

---

## List Response

```json
{
  "success": true,
  "data": [],
  "pagination": {
    "page": 1,
    "limit": 20,
    "totalItems": 120,
    "totalPages": 6
  }
}
```

---

## Created

```json
{
  "success": true,
  "message": "Book created successfully",
  "data": {
    "id": 25
  }
}
```

---

# 9. Error Response Standard

## Validation Error

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Email is required"
    }
  ]
}
```

---

## Unauthorized

```json
{
  "success": false,
  "message": "Unauthorized"
}
```

---

## Forbidden

```json
{
  "success": false,
  "message": "Access denied"
}
```

---

## Internal Server Error

```json
{
  "success": false,
  "message": "Internal Server Error"
}
```

---

# 10. HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK |
| 201 | Created |
| 204 | No Content |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 409 | Conflict |
| 422 | Validation Error |
| 500 | Internal Server Error |

---

# 11. Authentication Endpoints

## Module Overview

Base URL

```text
/api/v1/auth
```

---

## POST /auth/login

### Description

Login pengguna.

### Authentication

Tidak diperlukan.

---

### Request

```json
{
  "email": "admin@library.com",
  "password": "Password123"
}
```

---

### Validation

| Field | Rule |
|---------|------|
| email | Required |
| email | Valid Email |
| password | Required |
| password | Min 8 |

---

### Success Response

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "<JWT_TOKEN>",
    "user": {
      "id": 1,
      "email": "admin@library.com",
      "role": "LIBRARIAN"
    }
  }
}
```

---

### Error Responses

401

```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

403

```json
{
  "success": false,
  "message": "Account is inactive"
}
```

---

## POST /auth/logout

### Description

Logout pengguna.

---

### Header

```http
Authorization: Bearer <JWT>
```

---

### Response

```json
{
  "success": true,
  "message": "Logout successful"
}
```

> **Catatan:** Pada implementasi berbasis JWT stateless, logout dilakukan di sisi klien (menghapus token). Jika menggunakan blacklist token atau refresh token, backend juga perlu melakukan invalidasi token.

---

## GET /auth/profile

### Description

Mengambil profil pengguna yang sedang login.

---

### Header

```http
Authorization: Bearer <JWT>
```

---

### Response

```json
{
  "success": true,
  "data": {
    "id": 1,
    "email": "admin@library.com",
    "role": "LIBRARIAN",
    "member": null
  }
}
```

---

## PUT /auth/change-password

### Description

Mengubah password pengguna.

---

### Request

```json
{
  "currentPassword": "OldPassword123",
  "newPassword": "NewPassword123"
}
```

---

### Validation Rules

| Field | Rule |
|---------|------|
| currentPassword | Required |
| newPassword | Required |
| newPassword | Minimum 8 karakter |
| newPassword | Harus berbeda dari password lama |

---

### Success Response

```json
{
  "success": true,
  "message": "Password updated successfully"
}
```

---

# Authentication Middleware

## JWT Middleware

Seluruh endpoint privat menggunakan middleware berikut:

```text
authenticateJWT()
```

Fungsi:

- Memvalidasi JWT.
- Memastikan token belum kedaluwarsa.
- Menambahkan informasi pengguna ke objek `request`.

---

## Authorization Middleware

```text
authorizeRole('LIBRARIAN')
```

Fungsi:

- Memastikan pengguna memiliki hak akses yang sesuai.
- Mengembalikan HTTP 403 jika tidak memenuhi syarat.

---

# End of Part 1

Pada **Part 2**, akan dibahas seluruh endpoint **Master Data**, meliputi:

- Books API (CRUD lengkap).
- Categories API.
- Authors API.
- Publishers API.
- Shelves API.
- Members API.

Setiap endpoint akan dilengkapi dengan:

- URL.
- HTTP Method.
- Parameter.
- Query.
- Request Body.
- Validation Rules.
- Response JSON.
- Error Codes.
- Permission (Member/Librarian).
- Contoh Request & Response.