# 05_Node.js_API_Endpoint_Specifications.md

# Part 3 — Transaction APIs (Borrowing, Returns, Dashboard & Reports)

**Product:** Library Management System (LMS)

**API Version:** v1

**Base URL**

```text id="api-base"
/api/v1
```

---

# Table of Contents

1. Borrow Transaction API
2. Return API
3. Borrow History API
4. Dashboard API
5. Reports API
6. Notifications API
7. Audit Logs API
8. Settings API

---

# 18. Borrow Transaction API

## Module Overview

Digunakan untuk proses peminjaman buku oleh anggota perpustakaan.

Base URL

```text id="borrow-base"
/api/v1/borrow-transactions
```

---

## Permission Matrix

| Action | Member | Librarian |
|----------|:------:|:---------:|
| Create Borrow Request | ✅ | ✅ |
| View Own Borrow | ✅ | ✅ |
| View All Borrow | ❌ | ✅ |
| Cancel Borrow | Self | ✅ |
| Update Status | ❌ | ✅ |

---

# GET /borrow-transactions

## Description

Mengambil daftar transaksi peminjaman.

Member hanya dapat melihat transaksi miliknya.

Librarian dapat melihat seluruh transaksi.

---

## Query Parameters

| Parameter | Description |
|------------|-------------|
| page | Pagination |
| limit | Jumlah data |
| memberId | Filter anggota (Admin) |
| status | BORROWED / RETURNED / OVERDUE |
| startDate | Filter tanggal mulai |
| endDate | Filter tanggal akhir |
| search | Nomor transaksi atau nama anggota |

---

## Response

```json id="borrow-list"
{
  "success": true,
  "data": [
    {
      "transactionCode": "BRW20260807001",
      "member": "John Doe",
      "borrowDate": "2026-08-07",
      "dueDate": "2026-08-14",
      "status": "BORROWED"
    }
  ]
}
```

---

# GET /borrow-transactions/:id

Mengambil detail transaksi.

---

## Response

```json id="borrow-detail"
{
  "success": true,
  "data": {
    "transactionCode": "BRW20260807001",
    "member": {
      "id": 3,
      "name": "John Doe"
    },
    "books": [
      {
        "id": 12,
        "title": "Node.js Design Patterns",
        "quantity": 1
      },
      {
        "id": 15,
        "title": "Clean Code",
        "quantity": 1
      }
    ],
    "borrowDate": "2026-08-07",
    "dueDate": "2026-08-14",
    "status": "BORROWED"
  }
}
```

---

# POST /borrow-transactions

## Description

Membuat transaksi peminjaman baru.

---

## Request

```json id="borrow-create"
{
  "memberId": 3,
  "books": [
    {
      "bookId": 10,
      "quantity": 1
    },
    {
      "bookId": 15,
      "quantity": 1
    }
  ]
}
```

---

## Validation Rules

| Field | Rule |
|---------|------|
| memberId | Required |
| books | Minimal 1 buku |
| quantity | > 0 |
| stock | Harus tersedia |
| member status | ACTIVE |
| total borrowed | Tidak melebihi batas maksimum |

---

## Business Flow

1. Validasi JWT.
2. Validasi status anggota.
3. Validasi stok setiap buku.
4. Membuat `borrow_transactions`.
5. Menambahkan `borrow_items`.
6. Mengurangi stok buku.
7. Menulis `audit_logs`.
8. Membuat notifikasi kepada anggota.

---

## Success Response

```json id="borrow-created"
{
  "success": true,
  "message": "Borrow transaction created successfully",
  "data": {
    "transactionId": 102,
    "transactionCode": "BRW20260807001"
  }
}
```

---

# PATCH /borrow-transactions/:id/status

Admin only.

---

## Request

```json id="borrow-status"
{
  "status": "OVERDUE"
}
```

---

## Allowed Values

- BORROWED
- RETURNED
- OVERDUE
- CANCELLED

---

# DELETE /borrow-transactions/:id

Digunakan untuk membatalkan transaksi sebelum diproses.

Business Rule:

- Tidak boleh dihapus jika sudah RETURNED.

---

# 19. Return API

Base URL

```text id="return-base"
/api/v1/returns
```

---

## Permission Matrix

| Action | Member | Librarian |
|----------|:------:|:---------:|
| View Own Returns | ✅ | ✅ |
| Create Return | ❌ | ✅ |
| Update Return | ❌ | ✅ |

---

# POST /returns

## Description

Memproses pengembalian buku.

---

## Request

```json id="return-request"
{
  "transactionId": 102,
  "notes": "Returned in good condition"
}
```

---

## Business Flow

1. Validasi transaksi.
2. Pastikan status masih BORROWED.
3. Hitung keterlambatan.
4. Hitung denda (jika ada).
5. Tambahkan data ke tabel `returns`.
6. Tambahkan stok buku.
7. Ubah status transaksi menjadi RETURNED.
8. Catat audit log.
9. Kirim notifikasi.

---

## Success Response

```json id="return-success"
{
  "success": true,
  "message": "Book returned successfully",
  "data": {
    "lateDays": 2,
    "fineAmount": 10000
  }
}
```

---

# GET /returns

Menampilkan daftar seluruh pengembalian.

Member hanya dapat melihat data miliknya.

---

# GET /returns/:id

Detail pengembalian.

---

# 20. Borrow History API

Base URL

```text id="history-base"
/api/v1/history
```

---

## GET /history

Member:

Riwayat peminjaman pribadi.

Admin:

Seluruh riwayat.

---

## Query

| Parameter | Description |
|------------|-------------|
| status | RETURNED / BORROWED |
| year | Tahun |
| month | Bulan |
| memberId | Admin only |

---

## Response

```json id="history-response"
{
  "success": true,
  "data": [
    {
      "transactionCode": "BRW20260807001",
      "borrowDate": "2026-08-07",
      "returnDate": "2026-08-09",
      "status": "RETURNED"
    }
  ]
}
```

---

# 21. Dashboard API

Base URL

```text id="dashboard-base"
/api/v1/dashboard
```

---

## GET /dashboard/admin

Permission:

LIBRARIAN

---

## Response

```json id="dashboard-admin"
{
  "success": true,
  "data": {
    "totalBooks": 5300,
    "availableBooks": 4890,
    "borrowedBooks": 410,
    "activeMembers": 842,
    "borrowToday": 27,
    "returnToday": 18,
    "overdue": 14
  }
}
```

---

# GET /dashboard/member

Permission:

MEMBER

---

## Response

```json id="dashboard-member"
{
  "success": true,
  "data": {
    "activeBorrow": 2,
    "borrowHistory": 18,
    "notificationUnread": 3,
    "nearestDueDate": "2026-08-14"
  }
}
```

---

# 22. Reports API

Base URL

```text id="reports-base"
/api/v1/reports
```

Permission:

LIBRARIAN

---

## Available Reports

| Endpoint | Description |
|----------|-------------|
| GET /reports/borrow | Borrow Report |
| GET /reports/return | Return Report |
| GET /reports/books | Book Statistics |
| GET /reports/members | Member Statistics |
| GET /reports/overdue | Overdue Report |

---

## Query Parameters

| Parameter | Description |
|------------|-------------|
| startDate | Start Date |
| endDate | End Date |
| categoryId | Book Category |
| format | json / csv / pdf |

---

## Example Response

```json id="report-response"
{
  "success": true,
  "data": {
    "totalBorrow": 850,
    "returned": 820,
    "overdue": 30
  }
}
```

---

# 23. Notifications API

Base URL

```text id="notification-base"
/api/v1/notifications
```

---

## Endpoints

| Method | Endpoint |
|---------|----------|
| GET | /notifications |
| GET | /notifications/:id |
| PATCH | /notifications/:id/read |
| PATCH | /notifications/read-all |

---

## PATCH /notifications/:id/read

Response

```json id="notification-read"
{
  "success": true,
  "message": "Notification marked as read"
}
```

---

# PATCH /notifications/read-all

Menandai seluruh notifikasi pengguna sebagai telah dibaca.

---

# 24. Audit Logs API

Base URL

```text id="audit-base"
/api/v1/audit-logs
```

Permission:

LIBRARIAN

---

## GET /audit-logs

Supports:

- Pagination
- Search
- Module Filter
- Date Filter
- User Filter

---

## Response

```json id="audit-response"
{
  "success": true,
  "data": [
    {
      "user": "Admin",
      "module": "Books",
      "action": "CREATE",
      "createdAt": "2026-08-07T10:00:00Z"
    }
  ]
}
```

---

# 25. Settings API

Base URL

```text id="settings-base"
/api/v1/settings
```

Permission:

LIBRARIAN

---

## GET /settings

Mengambil seluruh konfigurasi sistem.

---

## Response

```json id="settings-response"
{
  "success": true,
  "data": {
    "libraryName": "City Library",
    "maxBorrow": 5,
    "borrowDuration": 7,
    "finePerDay": 5000
  }
}
```

---

# PUT /settings

## Request

```json id="settings-update"
{
  "libraryName": "City Library",
  "maxBorrow": 7,
  "borrowDuration": 10,
  "finePerDay": 5000
}
```

---

## Business Rules

- Hanya Librarian yang dapat mengubah pengaturan.
- Perubahan dicatat pada `audit_logs`.
- Nilai konfigurasi langsung berlaku untuk transaksi berikutnya.

---

# Transaction Sequence Diagram

## Borrow Flow

```text id="borrow-sequence"
Member

↓

POST /borrow-transactions

↓

JWT Authentication

↓

Validate Member

↓

Validate Books

↓

Create Transaction

↓

Insert Borrow Items

↓

Update Book Stock

↓

Insert Audit Log

↓

Create Notification

↓

Return Response
```

---

## Return Flow

```text id="return-sequence"
Librarian

↓

POST /returns

↓

Validate Transaction

↓

Calculate Fine

↓

Insert Return

↓

Update Stock

↓

Update Transaction Status

↓

Insert Audit Log

↓

Create Notification

↓

Return Response
```

---

# Common Business Error Codes

| HTTP | Error | Description |
|------|-------|-------------|
| 400 | INVALID_REQUEST | Request tidak valid |
| 401 | UNAUTHORIZED | Token tidak valid atau kedaluwarsa |
| 403 | FORBIDDEN | Hak akses tidak mencukupi |
| 404 | NOT_FOUND | Data tidak ditemukan |
| 409 | BOOK_NOT_AVAILABLE | Buku tidak tersedia |
| 409 | MEMBER_SUSPENDED | Anggota dinonaktifkan |
| 409 | BORROW_LIMIT_EXCEEDED | Melebihi batas peminjaman |
| 409 | TRANSACTION_ALREADY_RETURNED | Buku telah dikembalikan |
| 422 | VALIDATION_ERROR | Validasi gagal |
| 500 | INTERNAL_SERVER_ERROR | Kesalahan server |

---

# End of Part 3

Pada **Part 4**, akan dibahas aspek implementasi API tingkat lanjut, meliputi:

- Middleware Specifications.
- Validation Layer.
- Request Lifecycle.
- Repository Pattern.
- Service Layer Architecture.
- API Security Best Practices.
- Rate Limiting.
- API Versioning Strategy.
- Swagger/OpenAPI Documentation.
- Testing Strategy (Unit, Integration, API).
- Deployment & Production Configuration.