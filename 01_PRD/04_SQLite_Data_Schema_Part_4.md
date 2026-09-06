# 04_SQLite_Data_Schema.md

# Part 4 — Database Optimization, Views, Migration & Maintenance

**Product:** Library Management System (LMS)

**Database:** SQLite 3.x

**Version:** 1.0

---

# Table of Contents

1. Database Optimization Strategy
2. Index Strategy
3. SQLite Views
4. Transaction Management
5. Trigger Strategy
6. Seed Data
7. Migration Strategy
8. Backup & Restore
9. Performance Optimization
10. Maintenance Checklist

---

# 36. Database Optimization Strategy

## Objective

Optimasi database bertujuan untuk:

- Mempercepat proses pencarian buku.
- Mempercepat autentikasi pengguna.
- Mengurangi waktu JOIN.
- Mempercepat pembuatan laporan.
- Menjaga performa ketika jumlah data bertambah.

---

## Optimization Principles

- Gunakan indeks pada kolom yang sering digunakan untuk pencarian dan relasi.
- Hindari `SELECT *`; ambil hanya kolom yang dibutuhkan.
- Gunakan pagination (`LIMIT` dan `OFFSET`) pada daftar data.
- Lakukan validasi di backend sebelum melakukan operasi tulis ke database.
- Bungkus operasi yang saling bergantung dalam transaksi database.

---

# 37. Index Strategy

## Authentication Index

```sql id="idx-auth"
CREATE UNIQUE INDEX idx_users_email
ON users(email);
```

---

## Book Search Index

```sql id="idx-book-search"
CREATE INDEX idx_books_title
ON books(title);

CREATE INDEX idx_books_isbn
ON books(isbn);
```

---

## Composite Index

### Borrowing

```sql id="idx-borrow-composite"
CREATE INDEX idx_borrow_member_status
ON borrow_transactions(
    member_id,
    status
);
```

---

### Reports

```sql id="idx-report"
CREATE INDEX idx_report_date
ON borrow_transactions(
    borrow_date,
    status
);
```

---

### Notifications

```sql id="idx-notification"
CREATE INDEX idx_notification_user
ON notifications(
    user_id,
    is_read
);
```

---

## Audit Log

```sql id="idx-audit"
CREATE INDEX idx_audit_module_date
ON audit_logs(
    module,
    created_at
);
```

---

# 38. SQLite Views

Views digunakan untuk menyederhanakan query yang kompleks dan meningkatkan keterbacaan kode.

---

## View — Available Books

```sql id="view-books"
CREATE VIEW vw_available_books AS

SELECT

b.id,

b.title,

b.isbn,

a.name AS author,

c.name AS category,

p.name AS publisher,

s.code AS shelf,

b.stock_available

FROM books b

JOIN authors a
ON a.id = b.author_id

JOIN publishers p
ON p.id = b.publisher_id

JOIN categories c
ON c.id = b.category_id

JOIN shelves s
ON s.id = b.shelf_id

WHERE

b.status='AVAILABLE'

AND b.stock_available > 0;
```

---

## View — Active Borrowing

```sql id="view-borrowing"
CREATE VIEW vw_active_borrowing AS

SELECT

bt.transaction_code,

m.member_number,

m.full_name,

bt.borrow_date,

bt.due_date,

bt.status

FROM borrow_transactions bt

JOIN members m

ON bt.member_id=m.id

WHERE

bt.status='BORROWED';
```

---

## View — Overdue Borrowing

```sql id="view-overdue"
CREATE VIEW vw_overdue_books AS

SELECT

bt.transaction_code,

m.full_name,

bt.borrow_date,

bt.due_date,

CAST(
JULIANDAY('now')
-
JULIANDAY(bt.due_date)
AS INTEGER
) AS overdue_days

FROM borrow_transactions bt

JOIN members m

ON bt.member_id=m.id

WHERE

bt.status='BORROWED'

AND DATE(bt.due_date) < DATE('now');
```

---

## View — Book Statistics

```sql id="view-book-stat"
CREATE VIEW vw_book_statistics AS

SELECT

category_id,

COUNT(*) total_books,

SUM(stock_total) total_stock,

SUM(stock_available) available_stock

FROM books

GROUP BY category_id;
```

---

# 39. Transaction Management

Semua operasi penting wajib dijalankan menggunakan transaksi SQLite (`BEGIN TRANSACTION` ... `COMMIT`) agar data tetap konsisten.

---

## Borrow Transaction Flow

```sql id="borrow-transaction"
BEGIN TRANSACTION;

INSERT INTO borrow_transactions(...);

INSERT INTO borrow_items(...);

UPDATE books
SET stock_available=stock_available-1
WHERE id=?;

COMMIT;
```

---

## Return Transaction Flow

```sql id="return-transaction"
BEGIN TRANSACTION;

INSERT INTO returns(...);

UPDATE books
SET stock_available=stock_available+1
WHERE id=?;

UPDATE borrow_transactions
SET status='RETURNED'
WHERE id=?;

COMMIT;
```

---

## Rollback Strategy

Jika salah satu query gagal:

```sql id="rollback"
ROLLBACK;
```

Tidak boleh ada data parsial yang tersimpan.

---

# 40. Trigger Strategy

Selain trigger dasar pada Part 3, sistem direkomendasikan memiliki trigger validasi tambahan.

---

## Trigger — Prevent Negative Stock

```sql id="trigger-negative-stock"
CREATE TRIGGER trg_prevent_negative_stock

BEFORE UPDATE ON books

WHEN NEW.stock_available < 0

BEGIN

SELECT
RAISE(ABORT,
'Stock cannot be negative');

END;
```

---

## Trigger — Validate Borrow

```sql id="trigger-borrow-validation"
CREATE TRIGGER trg_validate_stock

BEFORE INSERT

ON borrow_items

WHEN (
SELECT stock_available

FROM books

WHERE id=NEW.book_id

)

< NEW.quantity

BEGIN

SELECT
RAISE(ABORT,
'Insufficient stock');

END;
```

---

# 41. Seed Data

## Roles

```sql id="seed-role"
INSERT INTO roles(name,description)
VALUES

('MEMBER','Library Member'),

('LIBRARIAN','Library Administrator');
```

---

## Categories

```sql id="seed-category"
INSERT INTO categories(name)

VALUES

('Computer Science'),

('Programming'),

('Database'),

('Networking'),

('Artificial Intelligence'),

('Mathematics'),

('History'),

('Literature');
```

---

## Shelves

```sql id="seed-shelf"
INSERT INTO shelves(

code,

name

)

VALUES

('A1','Computer'),

('A2','Programming'),

('B1','Database'),

('B2','Networking'),

('C1','General');
```

---

## Settings

```sql id="seed-settings"
INSERT INTO settings(

setting_key,

setting_value

)

VALUES

('library_name','Library Management System'),

('max_borrow','5'),

('borrow_duration','7'),

('timezone','Asia/Jakarta');
```

---

# 42. Migration Strategy

## Migration Folder

```text id="migration-folder"
database/

 ├── migrations/

 │     ├── 001_create_roles.sql

 │     ├── 002_create_users.sql

 │     ├── 003_create_members.sql

 │     ├── ...

 │     └── 014_create_settings.sql

 └── seeds/
```

---

## Migration Order

| Order | Table |
|--------|--------|
| 001 | roles |
| 002 | users |
| 003 | members |
| 004 | authors |
| 005 | publishers |
| 006 | categories |
| 007 | shelves |
| 008 | books |
| 009 | borrow_transactions |
| 010 | borrow_items |
| 011 | returns |
| 012 | notifications |
| 013 | audit_logs |
| 014 | settings |

---

# 43. Backup Strategy

## Daily Backup

- Setiap pukul 23.00.
- Menyimpan file SQLite.
- Kompresi `.zip`.

---

## Weekly Backup

- Setiap hari Minggu.
- Disimpan pada media eksternal atau penyimpanan jaringan.

---

## Backup Retention

| Backup | Retention |
|----------|----------|
| Daily | 30 hari |
| Weekly | 6 bulan |
| Monthly | 1 tahun |

---

# 44. Restore Procedure

Langkah-langkah:

1. Hentikan aplikasi.
2. Cadangkan file database saat ini.
3. Salin file backup ke lokasi database.
4. Jalankan pemeriksaan integritas database.
5. Jalankan aplikasi.
6. Verifikasi data dan log.

---

# 45. Performance Optimization

## Query Optimization

### Good

```sql id="good-query"
SELECT

title,

stock_available

FROM books

WHERE category_id=?
LIMIT 20;
```

---

### Bad

```sql id="bad-query"
SELECT *

FROM books;
```

---

## Pagination

```sql id="pagination"
LIMIT 20

OFFSET 0;
```

---

## Search Optimization

Gunakan indeks pada:

- title
- isbn
- member_number
- transaction_code

---

## Batch Insert

Untuk impor data dalam jumlah besar:

```sql id="batch"
BEGIN TRANSACTION;

INSERT...

INSERT...

INSERT...

COMMIT;
```

---

# 46. Maintenance Checklist

## Daily

- [ ] Verifikasi ukuran database.
- [ ] Periksa log error.
- [ ] Pastikan backup berhasil.

---

## Weekly

- [ ] Periksa integritas database (`PRAGMA integrity_check;`).
- [ ] Tinjau performa query.
- [ ] Validasi ruang penyimpanan.

---

## Monthly

- [ ] Arsipkan log lama sesuai kebijakan retensi.
- [ ] Uji proses restore dari backup.
- [ ] Tinjau indeks yang tidak lagi digunakan.
- [ ] Evaluasi kebutuhan optimasi berdasarkan pertumbuhan data.

---

# 47. Best Practices

## Naming

- Gunakan `snake_case`.
- Hindari singkatan yang tidak jelas.
- Nama tabel menggunakan bentuk jamak.

---

## Data Types

- INTEGER untuk ID.
- TEXT untuk string.
- REAL untuk nilai desimal.
- DATETIME untuk timestamp.
- DATE untuk tanggal.

---

## Foreign Keys

Selalu aktifkan:

```sql id="pragma-fk"
PRAGMA foreign_keys = ON;
```

---

## Security

- Gunakan prepared statement.
- Jangan menyimpan password dalam bentuk plaintext.
- Validasi seluruh input di backend.
- Batasi hak akses berdasarkan peran (RBAC).

---

# End of Part 4

Pada **Part 5 (Final)** akan disajikan:

- **Complete Data Dictionary** seluruh tabel.
- **Column Reference Matrix**.
- **Relationship Matrix**.
- **Cardinality Matrix**.
- **Referential Integrity Rules**.
- **ER Diagram Final (Logical)**.
- **Database Capacity Planning**.
- **Future Schema Extension**.
- **Database Design Summary** sebagai dokumentasi akhir yang siap digunakan oleh tim Backend, QA, dan DevOps.