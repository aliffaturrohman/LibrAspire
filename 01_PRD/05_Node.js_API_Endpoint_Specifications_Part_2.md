# 05_Node.js_API_Endpoint_Specifications.md

# Part 2 — Master Data API Endpoints

**Product:** Library Management System (LMS)

**API Version:** v1

**Base URL**

```text
/api/v1
```

---

# Table of Contents

1. Books API
2. Categories API
3. Authors API
4. Publishers API
5. Shelves API
6. Members API

---

# 12. Books API

## Module Overview

Endpoint untuk mengelola koleksi buku perpustakaan.

Base URL

```text
/api/v1/books
```

Permission:

| Action | Member | Librarian |
|----------|:------:|:---------:|
| List Books | ✅ | ✅ |
| Book Detail | ✅ | ✅ |
| Create | ❌ | ✅ |
| Update | ❌ | ✅ |
| Delete | ❌ | ✅ |

---

# GET /books

## Description

Mengambil daftar buku dengan dukungan pagination, filtering, searching, dan sorting.

---

## Query Parameters

| Parameter | Type | Required | Description |
|------------|------|:--------:|-------------|
| page | Integer | ❌ | Nomor halaman (default: 1) |
| limit | Integer | ❌ | Jumlah data per halaman (default: 20, max: 100) |
| search | String | ❌ | Pencarian judul atau ISBN |
| categoryId | Integer | ❌ | Filter kategori |
| authorId | Integer | ❌ | Filter penulis |
| publisherId | Integer | ❌ | Filter penerbit |
| shelfId | Integer | ❌ | Filter rak |
| status | String | ❌ | Filter status buku |
| sort | String | ❌ | title, created_at, publish_year |
| order | String | ❌ | asc / desc |

---

## Success Response (200)

```json
{
  "success": true,
  "data": [
    {
      "id": 10,
      "isbn": "978602000001",
      "title": "Node.js Design Patterns",
      "author": "Mario Casciaro",
      "category": "Programming",
      "publisher": "Packt",
      "stockAvailable": 7,
      "status": "AVAILABLE"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "totalItems": 120,
    "totalPages": 6
  }
}
```

---

# GET /books/:id

## Description

Mengambil detail satu buku berdasarkan ID.

---

## Path Parameters

| Parameter | Type |
|------------|------|
| id | Integer |

---

## Success Response

```json
{
  "success": true,
  "data": {
    "id": 1,
    "isbn": "978602000001",
    "title": "Node.js Design Patterns",
    "author": {
      "id": 2,
      "name": "Mario Casciaro"
    },
    "publisher": {
      "id": 1,
      "name": "Packt"
    },
    "category": {
      "id": 3,
      "name": "Programming"
    },
    "shelf": {
      "id": 4,
      "code": "A2"
    },
    "publishYear": 2023,
    "stockTotal": 10,
    "stockAvailable": 7,
    "description": "Modern Node.js Architecture"
  }
}
```

---

# POST /books

Permission:

**Librarian**

---

## Request Body

```json
{
  "isbn": "978602000001",
  "title": "Node.js Design Patterns",
  "authorId": 2,
  "publisherId": 1,
  "categoryId": 3,
  "shelfId": 4,
  "publishYear": 2023,
  "stockTotal": 10,
  "description": "Modern Node.js Architecture"
}
```

---

## Validation Rules

| Field | Rule |
|---------|------|
| title | Required |
| authorId | Required |
| publisherId | Required |
| categoryId | Required |
| shelfId | Required |
| stockTotal | Integer ≥ 0 |
| publishYear | ≤ Tahun sekarang |
| isbn | Unik (jika diisi) |

---

## Success Response (201)

```json
{
  "success": true,
  "message": "Book created successfully",
  "data": {
    "id": 55
  }
}
```

---

# PUT /books/:id

Mengubah seluruh data buku.

Permission:

**Librarian**

---

## Request Body

```json
{
  "title": "Updated Node.js Design Patterns",
  "authorId": 2,
  "publisherId": 1,
  "categoryId": 3,
  "shelfId": 4,
  "publishYear": 2024,
  "stockTotal": 12,
  "status": "AVAILABLE"
}
```

---

## Success Response

```json
{
  "success": true,
  "message": "Book updated successfully"
}
```

---

# PATCH /books/:id/status

Mengubah status buku.

---

## Request

```json
{
  "status": "ARCHIVED"
}
```

---

## Allowed Values

- AVAILABLE
- UNAVAILABLE
- ARCHIVED

---

# DELETE /books/:id

## Description

Soft delete buku.

---

## Business Rules

- Buku tidak sedang dipinjam.
- Tidak memiliki transaksi aktif.

---

## Success Response

```json
{
  "success": true,
  "message": "Book deleted successfully"
}
```

---

# 13. Categories API

Base URL

```text
/api/v1/categories
```

Permission:

| Action | Member | Librarian |
|----------|:------:|:---------:|
| Read | ✅ | ✅ |
| Create | ❌ | ✅ |
| Update | ❌ | ✅ |
| Delete | ❌ | ✅ |

---

## GET /categories

Mengambil seluruh kategori.

---

## Response

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Programming"
    },
    {
      "id": 2,
      "name": "Database"
    }
  ]
}
```

---

## POST /categories

```json
{
  "name": "Artificial Intelligence",
  "description": "Books about AI"
}
```

---

## PUT /categories/:id

```json
{
  "name": "Machine Learning"
}
```

---

## DELETE /categories/:id

### Validation

Kategori tidak boleh dihapus apabila masih direferensikan oleh tabel `books`.

---

# 14. Authors API

Base URL

```text
/api/v1/authors
```

Permission:

| Action | Member | Librarian |
|----------|:------:|:---------:|
| Read | ✅ | ✅ |
| Create | ❌ | ✅ |
| Update | ❌ | ✅ |
| Delete | ❌ | ✅ |

---

## Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | /authors | List Authors |
| GET | /authors/:id | Detail Author |
| POST | /authors | Create Author |
| PUT | /authors/:id | Update Author |
| DELETE | /authors/:id | Delete Author |

---

## Create Author

```json
{
  "name": "Robert C. Martin",
  "biography": "Software Engineer"
}
```

---

# 15. Publishers API

Base URL

```text
/api/v1/publishers
```

---

## Endpoints

| Method | Endpoint |
|---------|----------|
| GET | /publishers |
| GET | /publishers/:id |
| POST | /publishers |
| PUT | /publishers/:id |
| DELETE | /publishers/:id |

---

## Create Publisher

```json
{
  "name": "O'Reilly",
  "address": "California",
  "phone": "12345678",
  "website": "https://oreilly.com"
}
```

---

# 16. Shelves API

Base URL

```text
/api/v1/shelves
```

---

## Endpoints

| Method | Endpoint |
|---------|----------|
| GET | /shelves |
| GET | /shelves/:id |
| POST | /shelves |
| PUT | /shelves/:id |
| DELETE | /shelves/:id |

---

## Create Shelf

```json
{
  "code": "A3",
  "name": "Programming",
  "location": "Floor 2"
}
```

---

## Validation

| Field | Rule |
|---------|------|
| code | Unique |
| name | Required |

---

# 17. Members API

Base URL

```text
/api/v1/members
```

---

## Permission Matrix

| Action | Member | Librarian |
|----------|:------:|:---------:|
| View Own Profile | ✅ | ✅ |
| List Members | ❌ | ✅ |
| Detail Member | Self | ✅ |
| Create | ❌ | ✅ |
| Update Self | ✅ | ✅ |
| Delete | ❌ | ✅ |

---

# GET /members

Admin only.

Supports:

- Pagination
- Search
- Status Filter

---

# GET /members/:id

Member hanya dapat melihat profil miliknya sendiri.

Librarian dapat melihat seluruh profil anggota.

---

## Response

```json
{
  "success": true,
  "data": {
    "memberNumber": "MBR0001",
    "fullName": "John Doe",
    "email": "john@example.com",
    "phone": "08123456789",
    "status": "ACTIVE"
  }
}
```

---

# POST /members

## Request

```json
{
  "email": "john@example.com",
  "password": "Password123",
  "memberNumber": "MBR0001",
  "fullName": "John Doe",
  "phone": "08123456789",
  "address": "Jakarta"
}
```

---

## Business Process

1. Membuat akun pada tabel `users`.
2. Password di-hash menggunakan bcrypt.
3. Menentukan role `MEMBER`.
4. Membuat profil pada tabel `members`.
5. Mencatat aktivitas pada `audit_logs`.
6. Mengembalikan data anggota yang baru dibuat.

---

# PUT /members/:id

Member dapat mengubah:

- fullName
- phone
- address

Librarian juga dapat mengubah:

- status
- memberNumber

---

# PATCH /members/:id/status

Admin only.

```json
{
  "status": "SUSPENDED"
}
```

Allowed Values:

- ACTIVE
- SUSPENDED
- INACTIVE

---

# DELETE /members/:id

Soft delete anggota.

Validation:

- Tidak memiliki transaksi peminjaman aktif.

---

# Common Error Responses

| HTTP | Description |
|------|-------------|
| 400 | Invalid Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Resource Not Found |
| 409 | Duplicate Data |
| 422 | Validation Error |
| 500 | Internal Server Error |

---

# End of Part 2

Pada **Part 3**, akan dibahas seluruh **Transaction APIs**, meliputi:

- Borrow Transactions API.
- Return API.
- Borrow History API.
- Dashboard API.
- Reports API.
- Notifications API.
- Audit Logs API.
- Settings API.

Setiap endpoint akan dilengkapi dengan:

- Business Flow.
- Validation Rules.
- Request & Response JSON.
- Status Code.
- Middleware.
- Permission Matrix.
- Sequence Diagram.
- Error Handling.