# 04_SQLite_Data_Schema.md

# Part 5 — Complete Data Dictionary, Relationship Matrix & Final Database Design

**Product:** Library Management System (LMS)

**Database Engine:** SQLite 3.x

**Version:** 1.0

---

# Table of Contents

1. Complete Data Dictionary
2. Column Reference Matrix
3. Relationship Matrix
4. Cardinality Matrix
5. Referential Integrity Rules
6. Final Logical ER Diagram
7. Database Capacity Planning
8. Future Schema Extension
9. Database Design Best Practices
10. Database Design Summary

---

# 48. Complete Data Dictionary

## Master Tables

### roles

| Column | Type | Required | Description |
|---------|------|:--------:|-------------|
| id | INTEGER | ✓ | Primary Key |
| name | TEXT | ✓ | Nama role |
| description | TEXT | | Deskripsi role |
| created_at | DATETIME | ✓ | Tanggal dibuat |
| updated_at | DATETIME | ✓ | Tanggal diperbarui |

---

### users

| Column | Type | Required | Description |
|---------|------|:--------:|-------------|
| id | INTEGER | ✓ | Primary Key |
| role_id | INTEGER | ✓ | FK → roles.id |
| email | TEXT | ✓ | Email login |
| password_hash | TEXT | ✓ | Password terenkripsi |
| is_active | INTEGER | ✓ | Status akun |
| last_login_at | DATETIME | | Login terakhir |
| created_at | DATETIME | ✓ | Dibuat |
| updated_at | DATETIME | ✓ | Diperbarui |

---

### members

| Column | Type | Required | Description |
|---------|------|:--------:|-------------|
| id | INTEGER | ✓ | Primary Key |
| user_id | INTEGER | ✓ | FK → users.id |
| member_number | TEXT | ✓ | Nomor anggota |
| full_name | TEXT | ✓ | Nama lengkap |
| phone | TEXT | | Nomor telepon |
| address | TEXT | | Alamat |
| join_date | DATE | ✓ | Tanggal bergabung |
| status | TEXT | ✓ | Status anggota |
| deleted_at | DATETIME | | Soft delete |
| created_at | DATETIME | ✓ | Dibuat |
| updated_at | DATETIME | ✓ | Diperbarui |

---

### authors

| Column | Type | Required |
|---------|------|:--------:|
| id | INTEGER | ✓ |
| name | TEXT | ✓ |
| biography | TEXT | |
| created_at | DATETIME | ✓ |
| updated_at | DATETIME | ✓ |

---

### publishers

| Column | Type | Required |
|---------|------|:--------:|
| id | INTEGER | ✓ |
| name | TEXT | ✓ |
| address | TEXT | |
| phone | TEXT | |
| website | TEXT | |
| created_at | DATETIME | ✓ |
| updated_at | DATETIME | ✓ |

---

### categories

| Column | Type | Required |
|---------|------|:--------:|
| id | INTEGER | ✓ |
| name | TEXT | ✓ |
| description | TEXT | |
| created_at | DATETIME | ✓ |
| updated_at | DATETIME | ✓ |

---

### shelves

| Column | Type | Required |
|---------|------|:--------:|
| id | INTEGER | ✓ |
| code | TEXT | ✓ |
| name | TEXT | ✓ |
| location | TEXT | |
| description | TEXT | |
| created_at | DATETIME | ✓ |
| updated_at | DATETIME | ✓ |

---

### books

| Column | Type | Required |
|---------|------|:--------:|
| id | INTEGER | ✓ |
| isbn | TEXT | |
| title | TEXT | ✓ |
| author_id | INTEGER | ✓ |
| publisher_id | INTEGER | ✓ |
| category_id | INTEGER | ✓ |
| shelf_id | INTEGER | ✓ |
| publish_year | INTEGER | |
| stock_total | INTEGER | ✓ |
| stock_available | INTEGER | ✓ |
| cover_image | TEXT | |
| description | TEXT | |
| status | TEXT | ✓ |
| deleted_at | DATETIME | |
| created_at | DATETIME | ✓ |
| updated_at | DATETIME | ✓ |

---

## Transaction Tables

### borrow_transactions

| Column | Type | Required |
|---------|------|:--------:|
| id | INTEGER | ✓ |
| transaction_code | TEXT | ✓ |
| member_id | INTEGER | ✓ |
| borrow_date | DATE | ✓ |
| due_date | DATE | ✓ |
| status | TEXT | ✓ |
| notes | TEXT | |
| created_by | INTEGER | ✓ |
| created_at | DATETIME | ✓ |
| updated_at | DATETIME | ✓ |

---

### borrow_items

| Column | Type | Required |
|---------|------|:--------:|
| id | INTEGER | ✓ |
| transaction_id | INTEGER | ✓ |
| book_id | INTEGER | ✓ |
| quantity | INTEGER | ✓ |
| created_at | DATETIME | ✓ |

---

### returns

| Column | Type | Required |
|---------|------|:--------:|
| id | INTEGER | ✓ |
| transaction_id | INTEGER | ✓ |
| returned_by | INTEGER | ✓ |
| return_date | DATE | ✓ |
| late_days | INTEGER | ✓ |
| fine_amount | REAL | ✓ |
| notes | TEXT | |
| created_at | DATETIME | ✓ |

---

### notifications

| Column | Type | Required |
|---------|------|:--------:|
| id | INTEGER | ✓ |
| user_id | INTEGER | ✓ |
| title | TEXT | ✓ |
| message | TEXT | ✓ |
| type | TEXT | ✓ |
| is_read | INTEGER | ✓ |
| created_at | DATETIME | ✓ |

---

### audit_logs

| Column | Type | Required |
|---------|------|:--------:|
| id | INTEGER | ✓ |
| user_id | INTEGER | |
| module | TEXT | ✓ |
| action | TEXT | ✓ |
| object_id | INTEGER | |
| description | TEXT | |
| ip_address | TEXT | |
| user_agent | TEXT | |
| created_at | DATETIME | ✓ |

---

### settings

| Column | Type | Required |
|---------|------|:--------:|
| id | INTEGER | ✓ |
| setting_key | TEXT | ✓ |
| setting_value | TEXT | |
| description | TEXT | |
| updated_by | INTEGER | |
| updated_at | DATETIME | ✓ |

---

# 49. Column Reference Matrix

## Audit Columns

Seluruh tabel utama menggunakan standar kolom berikut:

| Column | Purpose |
|---------|----------|
| created_at | Waktu data dibuat |
| updated_at | Waktu terakhir diperbarui |

---

## Soft Delete

Digunakan pada:

- books
- members

Kolom:

```text id="soft-delete-column"
deleted_at DATETIME NULL
```

---

## Foreign Key Naming Standard

| Column | Reference |
|---------|-----------|
| role_id | roles.id |
| user_id | users.id |
| member_id | members.id |
| author_id | authors.id |
| publisher_id | publishers.id |
| category_id | categories.id |
| shelf_id | shelves.id |
| transaction_id | borrow_transactions.id |
| book_id | books.id |

---

# 50. Relationship Matrix

| Parent Table | Child Table | Relationship |
|--------------|-------------|--------------|
| roles | users | One-to-Many |
| users | members | One-to-One |
| users | audit_logs | One-to-Many |
| users | notifications | One-to-Many |
| users | settings | One-to-Many (updated_by) |
| members | borrow_transactions | One-to-Many |
| borrow_transactions | borrow_items | One-to-Many |
| borrow_transactions | returns | One-to-One |
| books | borrow_items | One-to-Many |
| authors | books | One-to-Many |
| publishers | books | One-to-Many |
| categories | books | One-to-Many |
| shelves | books | One-to-Many |

---

# 51. Cardinality Matrix

| Entity A | Entity B | Cardinality |
|-----------|-----------|-------------|
| Role | User | 1 : N |
| User | Member | 1 : 1 |
| Member | Borrow Transaction | 1 : N |
| Borrow Transaction | Borrow Item | 1 : N |
| Borrow Transaction | Return | 1 : 1 |
| Book | Borrow Item | 1 : N |
| Author | Book | 1 : N |
| Publisher | Book | 1 : N |
| Category | Book | 1 : N |
| Shelf | Book | 1 : N |

---

# 52. Referential Integrity Rules

| Parent | Child | On Delete | On Update |
|--------|-------|-----------|-----------|
| roles | users | RESTRICT | CASCADE |
| users | members | RESTRICT | CASCADE |
| authors | books | RESTRICT | CASCADE |
| publishers | books | RESTRICT | CASCADE |
| categories | books | RESTRICT | CASCADE |
| shelves | books | RESTRICT | CASCADE |
| members | borrow_transactions | RESTRICT | CASCADE |
| borrow_transactions | borrow_items | CASCADE | CASCADE |
| borrow_transactions | returns | RESTRICT | CASCADE |
| books | borrow_items | RESTRICT | CASCADE |

> **Rekomendasi:** Tambahkan `ON UPDATE CASCADE` dan `ON DELETE` yang sesuai pada definisi foreign key untuk menjaga konsistensi referensial sesuai kebutuhan bisnis.

---

# 53. Final Logical ER Diagram

```text id="final-erd"
                     roles
                       │
                       │1
                       │
                       │N
                    users
             ┌─────────┼─────────┐
             │         │         │
             │         │         │
             ▼         ▼         ▼
         members  audit_logs notifications
             │
             │1
             │
             │N
 borrow_transactions
             │
      ┌──────┴──────┐
      │             │
      ▼             ▼
 borrow_items    returns
      │
      │
      ▼
    books
 ┌────┼─────┬──────────┐
 │    │     │          │
 ▼    ▼     ▼          ▼
authors publishers categories shelves
```

---

# 54. Database Capacity Planning

## Target Kapasitas

| Data | Estimated Capacity |
|------|-------------------:|
| Users | 10.000 |
| Members | 10.000 |
| Books | 100.000 |
| Authors | 20.000 |
| Publishers | 5.000 |
| Categories | 500 |
| Borrow Transactions | 1.000.000 |
| Borrow Items | 3.000.000 |
| Returns | 1.000.000 |
| Audit Logs | 5.000.000 |

---

## Estimated Database Size

| Component | Estimated Size |
|----------|---------------:|
| Master Data | 100 MB |
| Transaction Data | 3 GB |
| Audit Log | 2 GB |
| Total | ±5 GB |

SQLite masih memadai untuk ukuran tersebut pada banyak skenario, namun jika beban tulis bersamaan meningkat secara signifikan, migrasi ke PostgreSQL atau MySQL dapat dipertimbangkan.

---

# 55. Future Schema Extension

Desain database disiapkan agar mudah dikembangkan dengan penambahan tabel berikut tanpa perubahan besar pada struktur yang ada:

| Future Module | Planned Table |
|---------------|---------------|
| Fine Management | fines |
| Book Reservation | reservations |
| Digital Library | ebooks |
| QR Code | book_qr_codes |
| Barcode Inventory | barcodes |
| Multi Branch | branches |
| Branch Inventory | branch_books |
| Staff Management | librarians |
| Email Queue | email_queue |
| File Storage | attachments |

---

# 56. Database Design Best Practices

## Struktur

- Gunakan Third Normal Form (3NF) sebagai standar minimum.
- Hindari duplikasi data.
- Simpan data referensi pada tabel master.
- Gunakan foreign key untuk seluruh relasi.

---

## Keamanan

- Aktifkan `PRAGMA foreign_keys = ON`.
- Gunakan prepared statement pada seluruh query.
- Simpan password menggunakan bcrypt.
- Validasi input pada backend.

---

## Performa

- Gunakan indeks hanya pada kolom yang sering diakses.
- Hindari query tanpa filter pada tabel besar.
- Gunakan pagination untuk daftar data.
- Lakukan backup rutin dan uji proses pemulihan.

---

## Maintainability

- Terapkan penamaan tabel dan kolom yang konsisten.
- Pisahkan skrip migrasi, seed, dan trigger.
- Dokumentasikan setiap perubahan skema melalui migration versioning.

---

# 57. Database Design Summary

## Database Statistics

| Item | Total |
|------|------:|
| Master Tables | 8 |
| Transaction Tables | 6 |
| Total Tables | 14 |
| Primary Keys | 14 |
| Foreign Keys | 15 |
| SQLite Views | 4 |
| SQLite Triggers | 5 (termasuk trigger validasi yang direkomendasikan) |
| Initial Seed Scripts | 4 |
| Composite Indexes | 4 |
| Total Recommended Indexes | 15+ |

---

## Design Characteristics

- Fully Relational Database.
- Third Normal Form (3NF).
- Mendukung Role-Based Access Control (RBAC).
- Soft Delete untuk data master.
- Audit Logging.
- Siap untuk migrasi ke PostgreSQL atau MySQL.
- Mendukung pengembangan modul baru tanpa perubahan arsitektur utama.

---

# Conclusion

Dokumen **04_SQLite_Data_Schema.md** menjadi spesifikasi basis data resmi untuk **Library Management System**. Dokumen ini mencakup:

- Arsitektur database dan prinsip desain.
- Definisi lengkap seluruh tabel master dan transaksi.
- Struktur kolom, tipe data, constraint, serta foreign key.
- Strategi indeks, trigger, dan view.
- Data dictionary lengkap.
- Relationship Matrix dan Cardinality Matrix.
- Referential Integrity Rules.
- Final Logical ER Diagram.
- Capacity Planning.
- Best Practices pengelolaan database.

Dokumen ini dapat digunakan sebagai acuan oleh:

- **Backend Developer** untuk implementasi SQLite dan ORM/Query Builder.
- **Frontend Developer** untuk memahami struktur data yang dikonsumsi API.
- **QA Engineer** untuk menyusun skenario pengujian berbasis data.
- **DevOps Engineer** untuk deployment, backup, dan migration.
- **Database Administrator (DBA)** untuk pemeliharaan, optimasi, dan pengembangan database.

---

# End of Document

**Status:** ✅ Completed

**Document Name:** `04_SQLite_Data_Schema.md`

**Total Parts:** 5

**Version:** 1.0