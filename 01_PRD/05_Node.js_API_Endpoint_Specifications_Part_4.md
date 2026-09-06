# 05_Node.js_API_Endpoint_Specifications.md

# Part 4 — Middleware, Architecture, Security & API Implementation Standards

**Product:** Library Management System (LMS)

**Backend:** Node.js + Express.js

**API Version:** v1

---

# Table of Contents

1. Middleware Specifications
2. Request Lifecycle
3. Validation Layer
4. Controller Layer
5. Service Layer
6. Repository Layer
7. Error Handling
8. Security Standards
9. Rate Limiting
10. API Versioning
11. OpenAPI (Swagger)
12. Testing Strategy
13. Deployment Configuration

---

# 26. Middleware Specifications

Middleware bertanggung jawab menangani proses sebelum request diproses oleh controller.

---

## Request Flow

```text
HTTP Request
      │
      ▼
Helmet
      │
      ▼
CORS
      │
      ▼
Compression
      │
      ▼
Request Logger
      │
      ▼
Rate Limiter
      │
      ▼
JWT Authentication
      │
      ▼
Role Authorization
      │
      ▼
Request Validation
      │
      ▼
Controller
      │
      ▼
Response Handler
```

---

## Recommended Middleware Stack

| Middleware | Purpose |
|------------|----------|
| helmet | Security HTTP Headers |
| cors | Cross-Origin Resource Sharing |
| compression | Compress Response |
| morgan / pino-http | Request Logging |
| express.json | JSON Parser |
| express.urlencoded | Form Parser |
| cookie-parser | Cookie Parser (optional) |
| express-rate-limit | Rate Limiter |
| authenticateJWT | JWT Validation |
| authorizeRole | RBAC |
| validateRequest | Validation Result |
| errorHandler | Global Error Handler |

---

# 27. Request Lifecycle

```text
Client

↓

Router

↓

Authentication

↓

Authorization

↓

Validation

↓

Controller

↓

Service

↓

Repository

↓

SQLite Database

↓

Repository

↓

Service

↓

Controller

↓

Response
```

---

# 28. Validation Layer

Semua request wajib divalidasi sebelum memasuki Service Layer.

---

## Validation Rules

### Authentication

| Field | Rules |
|---------|-------|
| email | Required, Email |
| password | Required, Min 8 |

---

### Books

| Field | Rules |
|---------|------|
| title | Required |
| isbn | Unique |
| authorId | Exists |
| publisherId | Exists |
| categoryId | Exists |
| shelfId | Exists |
| stockTotal | Integer ≥ 0 |

---

### Members

| Field | Rules |
|---------|------|
| memberNumber | Unique |
| fullName | Required |
| phone | Max 20 |
| email | Unique |

---

### Borrow

| Field | Rules |
|---------|------|
| memberId | Exists |
| books | Minimum 1 |
| quantity | > 0 |

---

# Example Validation Middleware

```javascript
validateBookCreate = [

 body("title").notEmpty(),

 body("authorId").isInt(),

 body("publisherId").isInt(),

 body("categoryId").isInt(),

 body("stockTotal").isInt({min:0})

];
```

---

# 29. Controller Layer

## Responsibility

Controller hanya bertugas:

- Menerima request.
- Memanggil service.
- Mengembalikan response.
- Tidak berisi business logic.

---

## Example Structure

```text
controllers/

BookController.js

MemberController.js

BorrowController.js

AuthController.js
```

---

## Example Flow

```text
HTTP Request

↓

BookController

↓

BookService

↓

Return JSON
```

---

# 30. Service Layer

Service berisi seluruh business logic.

---

## Responsibilities

- Validasi bisnis.
- Perhitungan denda.
- Validasi stok.
- Validasi role.
- Pengiriman notifikasi.
- Audit log.
- Database transaction.

---

## Example Structure

```text
services/

BookService

BorrowService

MemberService

ReportService

NotificationService
```

---

## Borrow Service Flow

```text
Validate Member

↓

Validate Book

↓

Create Transaction

↓

Reduce Stock

↓

Create Notification

↓

Audit Log

↓

Return Result
```

---

# 31. Repository Layer

Repository menangani komunikasi langsung dengan SQLite.

---

## Responsibilities

- CRUD Database.
- Query Builder / ORM.
- Tidak memiliki business logic.

---

## Example Structure

```text
repositories/

BookRepository

BorrowRepository

UserRepository

MemberRepository
```

---

## Repository Pattern

```text
Controller

↓

Service

↓

Repository

↓

SQLite
```

---

# 32. Global Error Handling

Semua exception ditangani oleh Global Error Handler.

---

## Error Response Format

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": []
}
```

---

## Common Error Types

| Error | HTTP |
|---------|-----:|
| ValidationError | 422 |
| UnauthorizedError | 401 |
| ForbiddenError | 403 |
| NotFoundError | 404 |
| ConflictError | 409 |
| InternalError | 500 |

---

## Logging Strategy

Catat:

- Request ID
- User ID
- Endpoint
- HTTP Method
- IP Address
- User Agent
- Response Time
- Error Stack (internal only)

---

# 33. API Security Standards

## Authentication

- JWT Bearer Token
- bcrypt Password Hashing
- Token Expiration
- Secure Secret Key

---

## Authorization

Role Based Access Control (RBAC)

```text
MEMBER

↓

Limited Access

LIBRARIAN

↓

Full CRUD
```

---

## Security Headers

Gunakan Helmet.

Minimal:

- X-Frame-Options
- X-XSS-Protection
- Content-Security-Policy
- Referrer-Policy
- X-Content-Type-Options

---

## Input Protection

- SQL Injection Prevention
- XSS Prevention
- Parameter Validation
- JSON Schema Validation

---

## Password Policy

| Rule | Value |
|------|------|
| Minimum Length | 8 |
| Uppercase | Required |
| Lowercase | Required |
| Number | Required |
| Special Character | Recommended |

---

# 34. Rate Limiting

Gunakan `express-rate-limit`.

---

## Authentication Endpoint

```text
POST /auth/login
```

Limit:

```text
5 requests / minute / IP
```

---

## Public Endpoint

```text
GET /books
```

Limit:

```text
100 requests / minute
```

---

## Protected Endpoint

```text
Authenticated User

↓

300 requests / minute
```

---

## Response

HTTP 429

```json
{
  "success": false,
  "message": "Too many requests"
}
```

---

# 35. API Versioning Strategy

Gunakan URL Versioning.

```text
/api/v1/books
```

Future

```text
/api/v2/books
```

---

## Deprecation Policy

| Version | Status |
|----------|--------|
| v1 | Active |
| v2 | Future |
| Deprecated | Minimum 6 bulan sebelum dihentikan |

---

# 36. OpenAPI / Swagger Documentation

Swagger tersedia pada:

```text
/api/docs
```

---

## Documentation Contents

- Authentication
- Endpoints
- Parameters
- Request Body
- Response Body
- Error Responses
- Examples
- Security Scheme

---

## Security Scheme

```text
Bearer JWT
```

---

## Example OpenAPI Tags

```text
Authentication

Books

Members

Borrow

Return

Reports

Dashboard

Notifications

Settings
```

---

# 37. Testing Strategy

## Unit Test

Target:

- Services
- Utilities
- Validators

Framework:

```text
Jest
```

---

## Integration Test

Target:

- Repository
- Database
- SQLite

---

## API Test

Framework

```text
Supertest
```

---

## Test Coverage Target

| Module | Minimum Coverage |
|---------|----------------:|
| Services | 90% |
| Controllers | 85% |
| Repository | 80% |
| Validators | 95% |
| Overall Project | ≥ 85% |

---

## Example Test Cases

### Authentication

- Login sukses.
- Password salah.
- Akun tidak aktif.
- Token kedaluwarsa.

---

### Books

- Tambah buku.
- ISBN duplikat.
- Update buku.
- Soft delete.
- Buku tidak ditemukan.

---

### Borrow

- Stok cukup.
- Stok habis.
- Member suspend.
- Batas pinjam terlampaui.
- Berhasil meminjam.

---

### Return

- Tepat waktu.
- Terlambat.
- Denda dihitung benar.
- Transaksi sudah dikembalikan.

---

# 38. Deployment Configuration

## Environment Variables

```text
PORT=3000

NODE_ENV=production

JWT_SECRET=your-secret-key

JWT_EXPIRES_IN=30m

DATABASE_PATH=./database/library.db

LOG_LEVEL=info

MAX_BORROW=5
```

---

## Production Recommendations

### Process Manager

Gunakan:

```text
PM2
```

---

### Reverse Proxy

Gunakan:

```text
Nginx
```

---

### HTTPS

Gunakan TLS Certificate.

---

### Logging

Pisahkan:

- Application Log
- Access Log
- Error Log
- Audit Log

---

### Backup

- Backup database harian.
- Simpan minimal dua salinan.
- Uji proses restore secara berkala.

---

### Monitoring

Pantau metrik berikut:

- CPU Usage
- Memory Usage
- API Response Time
- Error Rate
- Active Connections
- Database Size

---

# 39. Recommended Project Structure

```text
src/

├── app.js

├── server.js

├── config/

├── routes/

├── controllers/

├── services/

├── repositories/

├── middleware/

├── validators/

├── models/

├── utils/

├── constants/

├── database/

├── docs/

├── tests/

└── logs/
```

---

# End of Part 4

Pada **Part 5 (Final)** akan dibahas:

- Complete Endpoint Matrix.
- API Permission Matrix.
- Complete Route List.
- Request & Response Standards Summary.
- Business Rules Summary.
- Error Code Reference.
- API Naming Convention.
- Production Readiness Checklist.
- Final API Design Summary.
- Backend Development Roadmap.