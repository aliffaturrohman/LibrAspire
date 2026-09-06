# 03_Functional_NonFunctional_Requirements.md

# Product Requirement Document (PRD)

## Functional & Non-Functional Requirements

**Product:** Library Management System (LMS)

**Version:** 1.0

**Status:** Draft

**Related Documents:**

- 01_App_Overview_Objectives.md
- 02_Target_User_User_Stories.md

---

# Table of Contents

1. Introduction
2. Requirement Classification
3. Functional Requirements
4. Role-Based Access Control (RBAC)
5. Module Overview
6. Feature Dependency
7. Functional Requirement Matrix

---

# 1. Introduction

## Purpose

Dokumen ini mendefinisikan seluruh kebutuhan fungsional (**Functional Requirements**) dan kebutuhan non-fungsional (**Non-Functional Requirements**) yang harus dipenuhi oleh Library Management System.

Dokumen ini menjadi acuan bagi:

- Product Owner
- System Analyst
- UI/UX Designer
- Backend Developer
- Frontend Developer
- QA Engineer
- DevOps Engineer

---

## Scope

Dokumen mencakup:

- Functional Requirements
- Role Permission Matrix
- Validation Rules
- Error Handling
- Security Requirement
- Performance Requirement
- Scalability
- Compatibility
- Accessibility
- Logging
- Backup
- Monitoring

---

# 2. Requirement Classification

## Functional Requirements (FR)

Functional Requirement menjelaskan **apa yang harus dapat dilakukan sistem**.

Contoh:

- Login
- CRUD Buku
- Peminjaman
- Pengembalian
- Dashboard

---

## Non Functional Requirements (NFR)

Non Functional Requirement menjelaskan **bagaimana sistem bekerja**.

Contoh:

- Performa
- Security
- Availability
- Scalability
- Reliability
- Backup

---

# 3. Functional Requirements

## FR-01 Authentication

### Description

Sistem harus menyediakan autentikasi berbasis username/email dan password menggunakan JWT.

### Features

- Login
- Logout
- Session Management
- Password Hashing
- JWT Authentication
- Token Expiration

### Actors

- Member
- Librarian

### Priority

Must Have

---

## FR-02 Authorization

### Description

Seluruh halaman dan API harus menggunakan **Role-Based Access Control (RBAC)**.

### Roles

- Member
- Librarian
- Super Admin (Future)

### Rules

- Member hanya dapat mengakses modul Member.
- Librarian memiliki akses penuh terhadap modul administrasi.
- Endpoint admin wajib memverifikasi role pengguna.
- Semua akses yang tidak sah harus mengembalikan HTTP 403 Forbidden.

---

## FR-03 Dashboard

### Description

Sistem menyediakan dashboard berbeda sesuai peran pengguna.

### Member Dashboard

Menampilkan:

- Profil singkat
- Buku yang sedang dipinjam
- Riwayat peminjaman terbaru
- Jumlah buku aktif
- Buku terlambat
- Notifikasi

### Admin Dashboard

Menampilkan:

- Total buku
- Total anggota
- Buku dipinjam
- Buku tersedia
- Pengembalian hari ini
- Grafik peminjaman
- Grafik pengembalian
- Aktivitas terbaru

---

## FR-04 Book Management

### Description

Admin dapat mengelola seluruh data koleksi buku.

### Features

- Create Book
- Read Book
- Update Book
- Delete Book
- Upload Cover
- Import Buku
- Search
- Filter
- Pagination
- Sorting

### Required Fields

- ISBN
- Judul
- Penulis
- Penerbit
- Tahun
- Rak
- Kategori
- Jumlah Eksemplar
- Cover
- Deskripsi

---

## FR-05 Category Management

Admin dapat:

- Menambah kategori
- Mengubah kategori
- Menghapus kategori
- Melihat daftar kategori

Kategori yang masih digunakan tidak dapat dihapus.

---

## FR-06 Author Management

Admin dapat:

- Menambah penulis
- Mengubah penulis
- Menghapus penulis
- Mencari penulis

---

## FR-07 Publisher Management

Admin dapat:

- CRUD penerbit
- Search penerbit

---

## FR-08 Shelf Management

Admin dapat:

- CRUD rak
- Mengatur lokasi rak
- Menentukan kode rak

---

## FR-09 Member Management

### Features

- Tambah Member
- Edit Member
- Suspend Member
- Aktivasi Member
- Reset Password
- Melihat Riwayat Member

### Required Data

- Nomor Anggota
- Nama
- Email
- Nomor Telepon
- Alamat
- Status

---

## FR-10 Book Catalog

Member dapat:

- Melihat seluruh buku
- Search
- Filter
- Sorting
- Melihat detail buku

---

## FR-11 Borrowing

### Description

Member dapat melakukan peminjaman buku yang tersedia.

### Borrow Validation

Sistem wajib memeriksa:

- Buku tersedia
- Akun aktif
- Tidak melebihi batas pinjam
- Tidak sedang diblokir
- Buku tidak sedang dipinjam pengguna lain

Jika seluruh validasi berhasil, sistem:

- Membuat transaksi peminjaman
- Mengurangi stok tersedia
- Memperbarui dashboard
- Menambahkan histori

---

## FR-12 Return

Admin dapat memproses pengembalian buku.

Sistem harus:

- Menambah stok
- Mengubah status transaksi
- Menyimpan tanggal kembali
- Menghitung keterlambatan

---

## FR-13 Borrow History

Member dapat:

- Melihat histori
- Search histori
- Filter histori
- Sorting histori

---

## FR-14 Reports

Admin dapat menghasilkan laporan:

- Harian
- Mingguan
- Bulanan
- Tahunan

Jenis laporan:

- Peminjaman
- Pengembalian
- Buku Populer
- Anggota Aktif
- Buku Terlambat

---

## FR-15 Export

Sistem mendukung ekspor:

- PDF
- Excel (.xlsx)
- CSV

---

## FR-16 Notifications

Sistem menampilkan notifikasi untuk:

Member:

- Buku dipinjam
- Buku dikembalikan
- Jatuh tempo

Admin:

- Member baru
- Buku baru
- Buku terlambat
- Aktivitas penting

---

## FR-17 Audit Log

Sistem wajib mencatat aktivitas berikut:

- Login
- Logout
- CRUD Buku
- CRUD Member
- Borrow
- Return
- Pengubahan Pengaturan

Log tidak dapat diubah oleh pengguna biasa.

---

## FR-18 Settings

Admin dapat mengubah konfigurasi:

- Nama Perpustakaan
- Logo
- Lama peminjaman
- Maksimum buku
- Tema aplikasi (Future)
- Zona waktu
- Format tanggal

---

# 4. Role-Based Access Control (RBAC)

| Feature | Member | Librarian |
|----------|:------:|:---------:|
| Login | ✅ | ✅ |
| Logout | ✅ | ✅ |
| Dashboard | ✅ | ✅ |
| View Catalog | ✅ | ✅ |
| Search Book | ✅ | ✅ |
| Borrow Book | ✅ | ✅ |
| Return Processing | ❌ | ✅ |
| CRUD Books | ❌ | ✅ |
| CRUD Categories | ❌ | ✅ |
| CRUD Authors | ❌ | ✅ |
| CRUD Publishers | ❌ | ✅ |
| CRUD Shelves | ❌ | ✅ |
| CRUD Members | ❌ | ✅ |
| Reports | ❌ | ✅ |
| Export Data | ❌ | ✅ |
| Audit Log | ❌ | ✅ |
| Settings | ❌ | ✅ |

---

# 5. Module Overview

| Module | Member | Librarian |
|---------|:------:|:---------:|
| Authentication | ✅ | ✅ |
| Dashboard | ✅ | ✅ |
| Books | Read | Full CRUD |
| Categories | Read | Full CRUD |
| Authors | Read | Full CRUD |
| Publishers | Read | Full CRUD |
| Shelves | Read | Full CRUD |
| Borrowing | Request | Manage |
| Returns | View Status | Process |
| Reports | ❌ | Full Access |
| Settings | Profile | System |

---

# 6. Feature Dependency

```text
Authentication
      │
      ▼
Authorization (RBAC)
      │
      ▼
Dashboard
      │
      ├─────────────┐
      ▼             ▼
Book Catalog    Member Management
      │             │
      ▼             ▼
Borrowing     Reports
      │
      ▼
Return
      │
      ▼
Statistics
```

---

# 7. Functional Requirement Matrix

| FR ID | Module | Priority | Status |
|--------|--------|----------|--------|
| FR-01 | Authentication | Must Have | MVP |
| FR-02 | Authorization | Must Have | MVP |
| FR-03 | Dashboard | Must Have | MVP |
| FR-04 | Book Management | Must Have | MVP |
| FR-05 | Category Management | Must Have | MVP |
| FR-06 | Author Management | Must Have | MVP |
| FR-07 | Publisher Management | Must Have | MVP |
| FR-08 | Shelf Management | Must Have | MVP |
| FR-09 | Member Management | Must Have | MVP |
| FR-10 | Book Catalog | Must Have | MVP |
| FR-11 | Borrowing | Must Have | MVP |
| FR-12 | Return | Must Have | MVP |
| FR-13 | Borrow History | Must Have | MVP |
| FR-14 | Reports | Should Have | v1.0 |
| FR-15 | Export | Should Have | v1.0 |
| FR-16 | Notifications | Should Have | v1.0 |
| FR-17 | Audit Log | Must Have | MVP |
| FR-18 | Settings | Should Have | v1.0 |

---

# End of Part 1

Dokumen selanjutnya (**Part 2**) akan membahas secara rinci **Non-Functional Requirements (NFR)** yang meliputi:

- Security Requirements
- Performance Requirements
- Scalability
- Availability
- Reliability
- Compatibility
- Accessibility (WCAG)
- Logging & Monitoring
- Backup & Recovery
- Disaster Recovery
- Data Retention
- Compliance
- Browser Support
- API Standards
- Coding Standards
- Quality Attributes