# 03_Functional_NonFunctional_Requirements.md

# Part 3 — Validation Rules, Permission Matrix, Traceability & Quality Assurance

**Product:** Library Management System (LMS)

**Version:** 1.0

**Related Documents:**

- 01_App_Overview_Objectives.md
- 02_Target_User_User_Stories.md

---

# 9. Validation Rules Matrix

Dokumen ini menjelaskan aturan validasi yang harus diterapkan pada setiap modul sistem. Seluruh validasi **wajib dilakukan di Backend (Server-side)**, sedangkan **Frontend** berfungsi sebagai validasi awal (Client-side) untuk meningkatkan pengalaman pengguna.

---

# 9.1 Authentication Validation

| Field | Validation | Error Message |
|--------|------------|---------------|
| Email | Wajib diisi | Email wajib diisi |
| Email | Format email valid | Format email tidak valid |
| Password | Wajib diisi | Password wajib diisi |
| Password | Minimal 8 karakter | Password minimal 8 karakter |
| Account Status | Harus Active | Akun tidak aktif |

---

# 9.2 Book Validation

## Create Book

| Field | Validation |
|---------|------------|
| ISBN | Unik (jika diisi) |
| Title | Required |
| Author | Required |
| Publisher | Required |
| Category | Required |
| Shelf | Required |
| Stock | Integer ≥ 0 |
| Publish Year | ≤ Tahun Sekarang |
| Cover | JPG, PNG, WEBP |
| Cover Size | Maks. 2 MB |

---

## Edit Book

- Book ID wajib valid.
- Buku yang sedang dipinjam tetap dapat diedit kecuali stok di bawah jumlah yang sedang dipinjam.
- ISBN tidak boleh sama dengan buku lain.

---

## Delete Book

Penghapusan ditolak jika:

- Buku sedang dipinjam.
- Masih memiliki transaksi aktif.
- Masih menjadi referensi transaksi historis (disarankan menggunakan *soft delete*).

---

# 9.3 Member Validation

| Field | Validation |
|---------|------------|
| Member Number | Unik |
| Name | Required |
| Email | Unik |
| Phone | Maks. 20 digit |
| Address | Maks. 255 karakter |
| Status | Active / Suspended / Inactive |

---

# 9.4 Borrow Validation

Peminjaman hanya berhasil jika seluruh kondisi berikut terpenuhi:

- Member aktif.
- Buku tersedia.
- Kuota peminjaman belum penuh.
- Tidak ada transaksi aktif untuk eksemplar yang sama.
- Buku tidak berstatus Lost atau Damaged.

---

# 9.5 Return Validation

Sebelum pengembalian diproses:

- Transaksi harus berstatus **Borrowed**.
- Buku belum pernah dikembalikan.
- Member sesuai dengan transaksi.

---

# 10. Business Rule Enforcement Matrix

| Rule ID | Business Rule | Module |
|----------|---------------|--------|
| BR-001 | Login wajib menggunakan akun aktif | Authentication |
| BR-002 | Password harus di-hash | Authentication |
| BR-003 | JWT wajib divalidasi | Authorization |
| BR-004 | Member hanya dapat meminjam buku tersedia | Borrowing |
| BR-005 | Member dibatasi jumlah pinjaman | Borrowing |
| BR-006 | Buku tidak boleh dihapus saat dipinjam | Book |
| BR-007 | ISBN unik | Book |
| BR-008 | Nomor anggota unik | Member |
| BR-009 | Pengembalian menambah stok | Return |
| BR-010 | Audit log wajib dicatat | Semua Modul |

---

# 11. Error Handling Matrix

## Client Error

| HTTP | Description | Example |
|------|-------------|----------|
| 400 | Bad Request | Data tidak lengkap |
| 401 | Unauthorized | Belum login |
| 403 | Forbidden | Tidak memiliki hak akses |
| 404 | Not Found | Buku tidak ditemukan |
| 409 | Conflict | ISBN sudah digunakan |
| 422 | Validation Error | Email tidak valid |

---

## Server Error

| HTTP | Description |
|------|-------------|
| 500 | Internal Server Error |
| 502 | Bad Gateway |
| 503 | Service Unavailable |

---

## Standard Error Object

```json id="cpsr18"
{
  "success": false,
  "error": {
    "code": "BOOK_NOT_AVAILABLE",
    "message": "Buku tidak tersedia untuk dipinjam."
  },
  "timestamp": "2026-08-07T10:30:00Z",
  "path": "/api/v1/borrow"
}
```

---

# 12. Permission Matrix (RBAC)

## Module Access Matrix

| Module | Member | Librarian |
|---------|:------:|:---------:|
| Authentication | ✅ | ✅ |
| Dashboard | ✅ | ✅ |
| Books | Read | CRUD |
| Categories | Read | CRUD |
| Authors | Read | CRUD |
| Publishers | Read | CRUD |
| Shelves | Read | CRUD |
| Members | Self | CRUD |
| Borrow | Create/View | Full |
| Return | View | Full |
| Reports | ❌ | Full |
| Audit Log | ❌ | Read |
| Settings | Profile | Full |

---

## CRUD Permission Matrix

| Resource | Create | Read | Update | Delete |
|----------|:------:|:----:|:------:|:------:|
| Book | Admin | All | Admin | Admin |
| Category | Admin | All | Admin | Admin |
| Author | Admin | All | Admin | Admin |
| Publisher | Admin | All | Admin | Admin |
| Shelf | Admin | All | Admin | Admin |
| Member | Admin | Self/Admin | Self/Admin | Admin |
| Borrow | Member/Admin | Owner/Admin | Admin | Admin |
| Return | Admin | Owner/Admin | Admin | Admin |

---

# 13. Workflow Validation

## Borrow Workflow

```text id="wfborrow"
Member Login
      │
      ▼
Pilih Buku
      │
      ▼
Validasi Akun
      │
      ▼
Validasi Kuota
      │
      ▼
Validasi Stok
      │
      ▼
Buat Transaksi
      │
      ▼
Kurangi Stok
      │
      ▼
Audit Log
      │
      ▼
Selesai
```

---

## Return Workflow

```text id="wfreturn"
Admin Login
      │
      ▼
Cari Transaksi
      │
      ▼
Validasi Status
      │
      ▼
Proses Pengembalian
      │
      ▼
Tambah Stok
      │
      ▼
Hitung Keterlambatan
      │
      ▼
Audit Log
      │
      ▼
Selesai
```

---

# 14. Functional Requirement Traceability Matrix (FRTM)

| FR ID | User Story | Module | API | Test Case |
|--------|------------|--------|-----|-----------|
| FR-01 | US-001 | Authentication | POST /auth/login | TC-AUTH-001 |
| FR-02 | US-031 | Authorization | Middleware | TC-AUTH-010 |
| FR-03 | US-004 | Dashboard | GET /dashboard | TC-DB-001 |
| FR-04 | US-036 | Book | POST /books | TC-BOOK-001 |
| FR-09 | US-048 | Member | POST /members | TC-MBR-001 |
| FR-11 | US-011 | Borrow | POST /borrow | TC-BRW-001 |
| FR-12 | US-055 | Return | POST /returns | TC-RET-001 |
| FR-14 | US-058 | Reports | GET /reports | TC-RPT-001 |

> **Catatan:** Dokumen pengujian (Test Case) akan menggunakan ID di atas sebagai referensi untuk memastikan setiap Functional Requirement memiliki cakupan pengujian.

---

# 15. Requirement Prioritization (MoSCoW)

## Must Have (MVP)

- Authentication
- Authorization
- Dashboard
- CRUD Buku
- CRUD Member
- CRUD Kategori
- CRUD Penulis
- CRUD Penerbit
- CRUD Rak
- Peminjaman
- Pengembalian
- Riwayat Peminjaman
- Audit Log

---

## Should Have

- Dashboard Statistik
- Export PDF
- Export Excel
- Notifikasi
- Pengaturan Sistem
- Backup Database
- Grafik Analitik

---

## Could Have

- QR Code Buku
- Barcode Scanner
- Dark Mode
- Import Buku
- Multi Bahasa

---

## Won't Have (v1.0)

- Mobile Application
- RFID Integration
- AI Recommendation
- eBook Reader
- Multi Branch Library
- Online Reservation
- Push Notification

---

# 16. QA Acceptance Checklist

## Authentication

- [ ] Login berhasil dengan kredensial valid.
- [ ] Login gagal dengan password salah.
- [ ] Logout menghapus sesi.
- [ ] JWT kedaluwarsa ditangani dengan benar.

---

## Book Management

- [ ] Tambah buku berhasil.
- [ ] Edit buku berhasil.
- [ ] Hapus buku mengikuti aturan bisnis.
- [ ] ISBN unik tervalidasi.

---

## Member Management

- [ ] Tambah anggota berhasil.
- [ ] Email unik tervalidasi.
- [ ] Suspend member mencegah peminjaman baru.

---

## Borrow & Return

- [ ] Peminjaman berhasil jika stok tersedia.
- [ ] Peminjaman gagal jika stok habis.
- [ ] Pengembalian menambah stok.
- [ ] Keterlambatan dihitung otomatis.

---

## Reports

- [ ] Laporan dapat dibuat berdasarkan periode.
- [ ] Export PDF berhasil.
- [ ] Export Excel berhasil.

---

## Security

- [ ] Endpoint admin tidak dapat diakses oleh Member.
- [ ] Semua endpoint privat membutuhkan JWT.
- [ ] Audit Log mencatat seluruh aktivitas penting.

---

# 17. Release Readiness Checklist

Sebelum sistem dinyatakan siap untuk produksi, seluruh poin berikut harus terpenuhi:

| Checklist | Status |
|-----------|--------|
| Functional Requirement selesai | ☐ |
| Non-Functional Requirement terpenuhi | ☐ |
| Unit Test lulus | ☐ |
| Integration Test lulus | ☐ |
| User Acceptance Test (UAT) selesai | ☐ |
| Tidak ada bug kritis (Severity 1) | ☐ |
| Dokumentasi API selesai | ☐ |
| Backup & Restore diuji | ☐ |
| Audit Log diverifikasi | ☐ |
| Deployment ke Production berhasil | ☐ |

---

# 18. Conclusion

Dokumen **Functional & Non-Functional Requirements** menetapkan spesifikasi teknis dan kualitas yang menjadi dasar implementasi Library Management System.

Dokumen ini mencakup:

- **18 Functional Requirements (FR)** yang mendefinisikan seluruh kapabilitas sistem.
- **20 Non-Functional Requirements (NFR)** yang menetapkan target kualitas, keamanan, performa, dan keandalan.
- **Validation Rules Matrix** untuk menjaga integritas data.
- **Business Rule Enforcement Matrix** untuk memastikan aturan operasional diterapkan secara konsisten.
- **Permission Matrix (RBAC)** yang mengatur hak akses setiap peran.
- **Workflow Validation** untuk proses peminjaman dan pengembalian.
- **Functional Requirement Traceability Matrix (FRTM)** yang menghubungkan kebutuhan, API, dan pengujian.
- **Requirement Prioritization** menggunakan metode **MoSCoW**.
- **QA Acceptance Checklist** dan **Release Readiness Checklist** sebagai acuan validasi sebelum rilis.

Dokumen ini menjadi referensi utama bagi tim pengembang, QA, dan DevOps sebelum memasuki tahap desain basis data pada dokumen berikutnya, **04_SQLite_Data_Schema.md**.