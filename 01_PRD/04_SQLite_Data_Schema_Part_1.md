# 04_SQLite_Data_Schema.md

# Part 1 — Database Architecture & Design

**Product:** Library Management System (LMS)

**Database Engine:** SQLite 3.x

**Version:** 1.0

**Related Documents:**

- 01_App_Overview_Objectives.md
- 02_Target_User_User_Stories.md
- 03_Functional_NonFunctional_Requirements.md

---

# Table of Contents

1. Database Overview
2. Database Objectives
3. Design Principles
4. SQLite Configuration
5. Naming Convention
6. Database Architecture
7. Entity Relationship Overview
8. Database Normalization
9. Data Dictionary Overview
10. Database Constraints
11. Database Security
12. Database Performance Strategy

---

# 1. Database Overview

Library Management System menggunakan **SQLite** sebagai database relasional utama pada versi 1.0. SQLite dipilih karena ringan, mudah di-deploy, tidak memerlukan database server terpisah, dan sangat sesuai untuk perpustakaan sekolah, kampus, maupun organisasi kecil hingga menengah.

Database dirancang menggunakan prinsip **relational database**, dengan fokus pada:

- Konsistensi data
- Integritas referensial
- Kemudahan pemeliharaan
- Performa query
- Skalabilitas menuju RDBMS lain (PostgreSQL/MySQL) di masa depan

---

# 2. Database Objectives

Tujuan utama rancangan basis data:

- Menyimpan seluruh data perpustakaan secara terstruktur.
- Menghindari redundansi data.
- Menjaga integritas relasi antar tabel.
- Mendukung transaksi peminjaman dan pengembalian.
- Mendukung audit aktivitas pengguna.
- Mempermudah pembuatan laporan dan analitik.
- Memungkinkan migrasi ke database enterprise tanpa perubahan struktur besar.

---

# 3. Design Principles

Database mengikuti prinsip berikut:

### 3.1 Normalization

Seluruh tabel minimal memenuhi:

- First Normal Form (1NF)
- Second Normal Form (2NF)
- Third Normal Form (3NF)

---

### 3.2 Referential Integrity

Seluruh relasi menggunakan:

- Primary Key
- Foreign Key
- Constraint
- Cascading Rule sesuai kebutuhan

---

### 3.3 Data Integrity

- NOT NULL untuk field wajib.
- UNIQUE untuk data unik.
- CHECK Constraint untuk validasi sederhana.
- DEFAULT Value untuk nilai awal.

---

### 3.4 Auditability

Data penting tidak dihapus secara permanen bila masih memiliki histori transaksi.

Disarankan menggunakan:

- Soft Delete (`deleted_at`)
- Audit Log
- Timestamp (`created_at`, `updated_at`)

---

# 4. SQLite Configuration

## SQLite Version

- SQLite 3.x

---

## Encoding

```text id="sqlite-encoding"
UTF-8
```

---

## Foreign Key Support

Foreign key **wajib diaktifkan** pada setiap koneksi:

```sql id="sqlite-fk"
PRAGMA foreign_keys = ON;
```

---

## Journal Mode

```sql id="sqlite-journal"
PRAGMA journal_mode = WAL;
```

**Alasan:**

- Performa lebih baik.
- Mendukung concurrent read.
- Mengurangi risiko korupsi database.

---

## Synchronous Mode

```sql id="sqlite-sync"
PRAGMA synchronous = NORMAL;
```

---

## Cache Size

```sql id="sqlite-cache"
PRAGMA cache_size = -10000;
```

---

## Temp Store

```sql id="sqlite-temp"
PRAGMA temp_store = MEMORY;
```

---

# 5. Naming Convention

## Table

Gunakan **snake_case** dan bentuk jamak.

Contoh:

- users
- members
- books
- authors
- publishers
- categories
- shelves
- borrow_transactions

---

## Column

Gunakan snake_case.

Contoh:

```text id="column-example"
member_id
book_id
created_at
updated_at
```

---

## Primary Key

Seluruh tabel menggunakan:

```text id="pk-example"
id INTEGER PRIMARY KEY AUTOINCREMENT
```

---

## Foreign Key

Penamaan:

```text id="fk-example"
member_id
book_id
author_id
publisher_id
category_id
shelf_id
```

---

## Timestamp

Seluruh tabel utama memiliki:

```text id="timestamp-columns"
created_at
updated_at
```

Tabel transaksi juga memiliki:

```text id="transaction-timestamps"
borrow_date
due_date
returned_date
```

---

# 6. Database Architecture

## High-Level Architecture

```text id="db-architecture"
                Users
                  │
                  │
             Members
                  │
                  │
       Borrow Transactions
                  │
      ┌───────────┴───────────┐
      │                       │
 Borrow Items             Returns
      │
      │
     Books
      │
 ┌────┼────┬─────────┐
 │    │    │         │
 │    │    │         │
Authors Publishers Categories Shelves
```

---

## Main Modules

### Master Data

- Roles
- Users
- Members
- Books
- Authors
- Publishers
- Categories
- Shelves

---

### Transaction Data

- Borrow Transactions
- Borrow Items
- Returns

---

### System Data

- Audit Logs
- Notifications
- Settings

---

# 7. Entity Relationship Overview

## Master Entities

| Entity | Description |
|---------|-------------|
| roles | Hak akses pengguna |
| users | Akun login |
| members | Profil anggota perpustakaan |
| books | Data koleksi buku |
| authors | Data penulis |
| publishers | Data penerbit |
| categories | Kategori buku |
| shelves | Lokasi rak |

---

## Transaction Entities

| Entity | Description |
|---------|-------------|
| borrow_transactions | Header transaksi peminjaman |
| borrow_items | Detail buku yang dipinjam |
| returns | Data pengembalian buku |

---

## Supporting Entities

| Entity | Description |
|---------|-------------|
| audit_logs | Riwayat aktivitas sistem |
| notifications | Notifikasi pengguna |
| settings | Konfigurasi aplikasi |

---

# 8. Entity Relationship Diagram (Conceptual)

```text id="erd-conceptual"
roles
   │
   │1
   │
   │N
 users
   │1
   │
   │1
members
   │
   │1
   │
   │N
borrow_transactions
   │
   │1
   │
   │N
borrow_items
   │
   │N
   │
   │1
 books
 ┌──┼────────┬──────────┐
 │  │        │          │
 │  │        │          │
 │  │        │          │
 │  ▼        ▼          ▼
authors publishers categories
                  │
                  ▼
               shelves

borrow_transactions
          │
          │1
          │
          │1
       returns

users
   │
   │1
   │
   │N
audit_logs

users
   │
   │1
   │
   │N
notifications
```

---

# 9. Database Normalization

## First Normal Form (1NF)

Semua tabel:

- Tidak memiliki repeating group.
- Seluruh field bernilai atomik.
- Tidak ada array atau multi-value field.

Contoh:

**Benar**

```text id="1nf-correct"
title
author_id
category_id
```

**Salah**

```text id="1nf-wrong"
authors = "John, Peter"
```

---

## Second Normal Form (2NF)

Seluruh atribut non-key bergantung penuh pada Primary Key.

Contoh:

Informasi penulis dipisahkan ke tabel:

```text id="2nf-example"
authors
```

bukan disimpan berulang di tabel:

```text id="2nf-books"
books
```

---

## Third Normal Form (3NF)

Tidak terdapat ketergantungan transitif.

Contoh:

Publisher tidak disimpan sebagai teks bebas di tabel buku, melainkan direferensikan melalui `publisher_id`.

---

# 10. Data Dictionary Overview

| Table | Purpose |
|---------|----------|
| roles | Master Role |
| users | Akun Login |
| members | Profil Member |
| books | Koleksi Buku |
| authors | Penulis |
| publishers | Penerbit |
| categories | Kategori |
| shelves | Rak Buku |
| borrow_transactions | Header Peminjaman |
| borrow_items | Detail Peminjaman |
| returns | Pengembalian |
| notifications | Notifikasi |
| audit_logs | Audit Sistem |
| settings | Konfigurasi |

---

# 11. Database Constraints

## Primary Key

Semua tabel menggunakan:

- INTEGER
- AUTOINCREMENT
- PRIMARY KEY

---

## Foreign Key

Foreign key digunakan untuk:

- Member → User
- User → Role
- Book → Category
- Book → Publisher
- Book → Author
- Book → Shelf
- Borrow Transaction → Member
- Borrow Item → Borrow Transaction
- Borrow Item → Book
- Return → Borrow Transaction

---

## Unique Constraint

Harus unik:

- Email pengguna
- Nomor anggota
- ISBN (jika diisi)
- Nama role
- Nama kategori
- Kode rak

---

## Check Constraint

Contoh validasi:

- Stock ≥ 0
- Publish Year ≤ Tahun berjalan
- Status hanya boleh berisi nilai yang telah ditentukan (melalui CHECK atau validasi aplikasi)

---

# 12. Database Security Strategy

## Password Storage

Password **tidak pernah** disimpan dalam bentuk plaintext.

Gunakan:

- bcrypt (minimum cost factor 10)

---

## Sensitive Data

Data berikut harus diperlakukan sebagai data sensitif:

- Password Hash
- Email
- Nomor Telepon
- Audit Log

---

## SQL Injection Prevention

Seluruh query harus menggunakan:

- Prepared Statement
- Parameter Binding

Tidak diperbolehkan membangun query SQL melalui konkatenasi string.

---

# 13. Database Performance Strategy

## Index Strategy

Index akan dibuat pada kolom yang sering digunakan untuk:

- Login
- Pencarian buku
- Filter
- Join
- Laporan

Kolom yang direkomendasikan untuk diindeks:

- email
- member_number
- isbn
- title
- category_id
- author_id
- publisher_id
- borrow_date
- due_date
- status

---

## Pagination

Semua query daftar data wajib menggunakan:

- LIMIT
- OFFSET

---

## Sorting

Sorting dilakukan menggunakan indeks yang sesuai untuk mengurangi full table scan.

---

## Soft Delete

Untuk tabel master (misalnya books dan members), direkomendasikan menggunakan kolom:

```text id="soft-delete"
deleted_at DATETIME NULL
```

sehingga histori transaksi tetap valid meskipun data tidak lagi aktif.

---

# End of Part 1

Pada **Part 2**, akan dibahas implementasi **Master Tables** secara lengkap, meliputi:

- `roles`
- `users`
- `members`
- `authors`
- `publishers`
- `categories`
- `shelves`
- `books`

Setiap tabel akan disertai dengan:

- Struktur kolom lengkap.
- Tipe data SQLite.
- Primary Key.
- Foreign Key.
- Constraint.
- Index.
- Diagram relasi.
- Skrip `CREATE TABLE` yang siap digunakan.