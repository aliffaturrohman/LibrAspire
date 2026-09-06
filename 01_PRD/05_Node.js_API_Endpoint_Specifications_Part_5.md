# 05_Node.js_API_Endpoint_Specifications.md

# Part 5 — Complete API Reference, Permission Matrix & Production Readiness

**Product:** Library Management System (LMS)

**Backend:** Node.js + Express.js

**API Version:** v1

**Status:** Production Ready Specification

---

# Table of Contents

1. Complete Endpoint Matrix
2. API Permission Matrix
3. Complete Route Structure
4. Business Rules Summary
5. Error Code Reference
6. API Naming Convention
7. Production Readiness Checklist
8. Backend Development Roadmap
9. Final API Design Summary

---

# 40. Complete Endpoint Matrix

## Authentication

| Method | Endpoint | Description | Auth |
|---------|----------|-------------|------|
| POST | /auth/login | Login | ❌ |
| POST | /auth/logout | Logout | ✅ |
| GET | /auth/profile | User Profile | ✅ |
| PUT | /auth/change-password | Change Password | ✅ |

---

## Books

| Method | Endpoint |
|---------|----------|
| GET | /books |
| GET | /books/:id |
| POST | /books |
| PUT | /books/:id |
| PATCH | /books/:id/status |
| DELETE | /books/:id |

---

## Categories

| Method | Endpoint |
|---------|----------|
| GET | /categories |
| GET | /categories/:id |
| POST | /categories |
| PUT | /categories/:id |
| DELETE | /categories/:id |

---

## Authors

| Method | Endpoint |
|---------|----------|
| GET | /authors |
| GET | /authors/:id |
| POST | /authors |
| PUT | /authors/:id |
| DELETE | /authors/:id |

---

## Publishers

| Method | Endpoint |
|---------|----------|
| GET | /publishers |
| GET | /publishers/:id |
| POST | /publishers |
| PUT | /publishers/:id |
| DELETE | /publishers/:id |

---

## Shelves

| Method | Endpoint |
|---------|----------|
| GET | /shelves |
| GET | /shelves/:id |
| POST | /shelves |
| PUT | /shelves/:id |
| DELETE | /shelves/:id |

---

## Members

| Method | Endpoint |
|---------|----------|
| GET | /members |
| GET | /members/:id |
| POST | /members |
| PUT | /members/:id |
| PATCH | /members/:id/status |
| DELETE | /members/:id |

---

## Borrow Transactions

| Method | Endpoint |
|---------|----------|
| GET | /borrow-transactions |
| GET | /borrow-transactions/:id |
| POST | /borrow-transactions |
| PATCH | /borrow-transactions/:id/status |
| DELETE | /borrow-transactions/:id |

---

## Returns

| Method | Endpoint |
|---------|----------|
| GET | /returns |
| GET | /returns/:id |
| POST | /returns |

---

## Borrow History

| Method | Endpoint |
|---------|----------|
| GET | /history |

---

## Dashboard

| Method | Endpoint |
|---------|----------|
| GET | /dashboard/admin |
| GET | /dashboard/member |

---

## Reports

| Method | Endpoint |
|---------|----------|
| GET | /reports/borrow |
| GET | /reports/return |
| GET | /reports/books |
| GET | /reports/members |
| GET | /reports/overdue |

---

## Notifications

| Method | Endpoint |
|---------|----------|
| GET | /notifications |
| GET | /notifications/:id |
| PATCH | /notifications/:id/read |
| PATCH | /notifications/read-all |

---

## Audit Logs

| Method | Endpoint |
|---------|----------|
| GET | /audit-logs |

---

## Settings

| Method | Endpoint |
|---------|----------|
| GET | /settings |
| PUT | /settings |

---

# API Statistics

| Module | Endpoint Count |
|----------|---------------:|
| Authentication | 4 |
| Books | 6 |
| Categories | 5 |
| Authors | 5 |
| Publishers | 5 |
| Shelves | 5 |
| Members | 6 |
| Borrow | 5 |
| Returns | 3 |
| History | 1 |
| Dashboard | 2 |
| Reports | 5 |
| Notifications | 4 |
| Audit Logs | 1 |
| Settings | 2 |
| **TOTAL** | **59 Endpoints** |

---

# 41. API Permission Matrix

| Module | Member | Librarian |
|----------|:------:|:---------:|
| Login | ✅ | ✅ |
| Logout | ✅ | ✅ |
| Books | Read | CRUD |
| Categories | Read | CRUD |
| Authors | Read | CRUD |
| Publishers | Read | CRUD |
| Shelves | Read | CRUD |
| Members | Self | CRUD |
| Borrow | Create & View Own | CRUD |
| Returns | View Own | CRUD |
| Borrow History | Own | All |
| Dashboard | Member Dashboard | Admin Dashboard |
| Reports | ❌ | Full |
| Notifications | Own | Own |
| Audit Logs | ❌ | Read |
| Settings | ❌ | CRUD |

---

# 42. Complete Route Structure

```text id="complete-routes"
api/

└── v1/

    ├── auth/

    ├── books/

    ├── categories/

    ├── authors/

    ├── publishers/

    ├── shelves/

    ├── members/

    ├── borrow-transactions/

    ├── returns/

    ├── history/

    ├── dashboard/

    ├── reports/

    ├── notifications/

    ├── audit-logs/

    └── settings/
```

---

# 43. Business Rules Summary

## Authentication

- Email harus unik.
- Password disimpan menggunakan bcrypt.
- JWT wajib dikirim untuk endpoint privat.
- Token memiliki masa berlaku 30 menit.

---

## Books

- ISBN harus unik apabila diisi.
- Buku tidak boleh dihapus jika sedang dipinjam.
- Stok tidak boleh bernilai negatif.
- `stock_available` tidak boleh melebihi `stock_total`.

---

## Members

- Nomor anggota harus unik.
- Email harus unik.
- Hanya anggota dengan status **ACTIVE** yang dapat meminjam buku.
- Soft delete digunakan untuk menjaga histori transaksi.

---

## Borrow Transactions

- Maksimal jumlah buku mengikuti konfigurasi `maxBorrow`.
- Buku harus tersedia.
- Anggota tidak boleh melebihi batas peminjaman aktif.
- Setiap transaksi memiliki `transaction_code` yang unik.

---

## Returns

- Pengembalian hanya dapat dilakukan untuk transaksi berstatus **BORROWED**.
- Denda dihitung berdasarkan jumlah hari keterlambatan.
- Stok buku dikembalikan secara otomatis.
- Status transaksi berubah menjadi **RETURNED**.

---

## Reports

- Hanya Librarian yang dapat mengakses.
- Mendukung filter tanggal.
- Mendukung ekspor ke JSON, CSV, dan PDF.

---

## Notifications

- Notifikasi dibuat secara otomatis pada proses penting.
- Pengguna hanya dapat mengakses notifikasi miliknya sendiri.

---

## Audit Logs

- Semua aktivitas penting dicatat.
- Audit log tidak dapat diubah maupun dihapus melalui API.

---

# 44. Error Code Reference

## HTTP Status

| HTTP | Description |
|------|-------------|
| 200 | Success |
| 201 | Created |
| 204 | No Content |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 409 | Conflict |
| 422 | Validation Error |
| 429 | Too Many Requests |
| 500 | Internal Server Error |

---

## Application Error Codes

| Code | Description |
|------|-------------|
| AUTH_INVALID_CREDENTIALS | Email atau password salah |
| AUTH_TOKEN_EXPIRED | Token kedaluwarsa |
| AUTH_ACCOUNT_INACTIVE | Akun tidak aktif |
| BOOK_NOT_FOUND | Buku tidak ditemukan |
| BOOK_NOT_AVAILABLE | Buku tidak tersedia |
| BOOK_ALREADY_EXISTS | ISBN sudah digunakan |
| MEMBER_NOT_FOUND | Anggota tidak ditemukan |
| MEMBER_SUSPENDED | Status anggota tidak aktif |
| BORROW_LIMIT_EXCEEDED | Melebihi batas peminjaman |
| TRANSACTION_NOT_FOUND | Transaksi tidak ditemukan |
| TRANSACTION_ALREADY_RETURNED | Buku telah dikembalikan |
| VALIDATION_ERROR | Validasi gagal |
| INTERNAL_SERVER_ERROR | Kesalahan server |

---

# 45. API Naming Convention

## URL Convention

Gunakan:

```text id="url-good"
/api/v1/books
```

Hindari:

```text id="url-bad"
/api/v1/getBooks
```

---

## Resource Naming

- Gunakan bentuk jamak (`books`, `members`, `categories`).
- Gunakan huruf kecil.
- Gunakan kebab-case untuk resource yang terdiri dari lebih dari satu kata.

Contoh:

```text id="resource-naming"
borrow-transactions
audit-logs
```

---

## JSON Convention

Gunakan **camelCase**.

Contoh:

```json id="json-convention"
{
  "memberId": 10,
  "stockAvailable": 5,
  "borrowDate": "2026-08-07"
}
```

---

# 46. Production Readiness Checklist

## Security

- [ ] HTTPS aktif.
- [ ] JWT Secret aman.
- [ ] Password menggunakan bcrypt.
- [ ] Helmet diaktifkan.
- [ ] CORS dikonfigurasi.
- [ ] SQL Injection Protection.
- [ ] XSS Protection.
- [ ] Rate Limiting aktif.

---

## Database

- [ ] Foreign Key aktif.
- [ ] Migration dijalankan.
- [ ] Seed data tersedia.
- [ ] Backup otomatis.
- [ ] Restore telah diuji.

---

## API

- [ ] Swagger tersedia.
- [ ] Validasi request lengkap.
- [ ] Global error handler aktif.
- [ ] Logging aktif.
- [ ] Pagination diterapkan.

---

## Testing

- [ ] Unit Test.
- [ ] Integration Test.
- [ ] API Test.
- [ ] Load Test.
- [ ] Security Test.

---

## Deployment

- [ ] Environment variables dikonfigurasi.
- [ ] PM2 berjalan.
- [ ] Reverse Proxy (Nginx) dikonfigurasi.
- [ ] Monitoring aktif.
- [ ] Alerting aktif.
- [ ] Backup terjadwal.

---

# 47. Backend Development Roadmap

## Phase 1

- Authentication.
- Users.
- Members.
- Books.
- Categories.

---

## Phase 2

- Authors.
- Publishers.
- Shelves.
- Borrow Transactions.
- Returns.

---

## Phase 3

- Dashboard.
- Reports.
- Notifications.
- Audit Logs.
- Settings.

---

## Phase 4

- Swagger Documentation.
- Unit Testing.
- Integration Testing.
- Performance Optimization.
- Production Deployment.

---

# 48. Final API Design Summary

## Architecture

- RESTful API.
- Layered Architecture (Controller → Service → Repository).
- SQLite sebagai database utama.
- JWT Authentication.
- Role-Based Access Control (RBAC).

---

## Functional Coverage

| Area | Status |
|------|:------:|
| Authentication | ✅ |
| User Management | ✅ |
| Member Management | ✅ |
| Book Management | ✅ |
| Category Management | ✅ |
| Author Management | ✅ |
| Publisher Management | ✅ |
| Shelf Management | ✅ |
| Borrow Management | ✅ |
| Return Management | ✅ |
| Notifications | ✅ |
| Reports | ✅ |
| Dashboard | ✅ |
| Audit Logs | ✅ |
| Settings | ✅ |

---

## API Summary Statistics

| Item | Total |
|------|------:|
| API Modules | 15 |
| REST Endpoints | 59 |
| HTTP Methods Used | 5 (GET, POST, PUT, PATCH, DELETE) |
| Protected Endpoints | 55 |
| Public Endpoints | 4 |
| User Roles | 2 |
| Response Format | JSON |
| Authentication | JWT Bearer Token |
| Documentation | OpenAPI / Swagger |

---

# Conclusion

Dokumen **05_Node.js_API_Endpoint_Specifications.md** merupakan spesifikasi teknis lengkap untuk backend **Library Management System**.

Dokumen ini mencakup:

- Arsitektur REST API.
- Standar request dan response.
- Autentikasi JWT dan RBAC.
- Seluruh endpoint master dan transaksi.
- Validasi, middleware, keamanan, dan error handling.
- Standar implementasi Controller–Service–Repository.
- Dokumentasi OpenAPI/Swagger.
- Strategi pengujian.
- Deployment dan production readiness.
- Roadmap pengembangan backend.

Dokumen ini dapat digunakan sebagai acuan utama oleh:

- **Backend Developer** untuk implementasi REST API.
- **Frontend Developer** sebagai kontrak API.
- **QA Engineer** untuk menyusun pengujian endpoint.
- **DevOps Engineer** untuk deployment dan monitoring.
- **Project Manager** sebagai referensi ruang lingkup backend.

---

# End of Document

**Status:** ✅ Completed

**Document Name:** `05_Node.js_API_Endpoint_Specifications.md`

**Total Parts:** 5

**Version:** 1.0