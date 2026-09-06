# 04_SQLite_Data_Schema.md

# Part 3 — Transaction Tables Schema

**Product:** Library Management System (LMS)

**Database:** SQLite 3.x

**Version:** 1.0

---

# 25. Transaction Tables Overview

Transaction Tables menyimpan seluruh aktivitas operasional perpustakaan.

| Table | Description |
|--------|-------------|
| borrow_transactions | Header transaksi peminjaman |
| borrow_items | Detail buku yang dipinjam |
| returns | Data pengembalian |
| notifications | Notifikasi sistem |
| audit_logs | Riwayat aktivitas pengguna |
| settings | Konfigurasi aplikasi |

---

# 26. Table: `borrow_transactions`

## Purpose

Menyimpan informasi utama (header) setiap transaksi peminjaman.

Satu transaksi dapat memiliki **lebih dari satu buku**.

---

## Columns

| Column | Type | Constraint |
|---------|------|------------|
| id | INTEGER | PK |
| transaction_code | TEXT | UNIQUE |
| member_id | INTEGER | FK |
| borrow_date | DATE | NOT NULL |
| due_date | DATE | NOT NULL |
| status | TEXT | CHECK |
| notes | TEXT | NULL |
| created_by | INTEGER | FK (Admin) |
| created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP |
| updated_at | DATETIME | DEFAULT CURRENT_TIMESTAMP |

---

## Status

- BORROWED
- RETURNED
- OVERDUE
- CANCELLED

---

## SQL

```sql id="borrow-transactions"
CREATE TABLE borrow_transactions (

    id INTEGER PRIMARY KEY AUTOINCREMENT,

    transaction_code TEXT NOT NULL UNIQUE,

    member_id INTEGER NOT NULL,

    borrow_date DATE NOT NULL,

    due_date DATE NOT NULL,

    status TEXT NOT NULL
        DEFAULT 'BORROWED'
        CHECK(status IN(
            'BORROWED',
            'RETURNED',
            'OVERDUE',
            'CANCELLED'
        )),

    notes TEXT,

    created_by INTEGER NOT NULL,

    created_at DATETIME
        DEFAULT CURRENT_TIMESTAMP,

    updated_at DATETIME
        DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(member_id)
        REFERENCES members(id),

    FOREIGN KEY(created_by)
        REFERENCES users(id)
);
```

---

## Recommended Index

```sql id="borrow-transactions-index"
CREATE INDEX idx_bt_member
ON borrow_transactions(member_id);

CREATE INDEX idx_bt_status
ON borrow_transactions(status);

CREATE INDEX idx_bt_due_date
ON borrow_transactions(due_date);
```

---

# 27. Table: `borrow_items`

## Purpose

Menyimpan detail setiap buku dalam transaksi peminjaman.

Model ini memungkinkan satu transaksi berisi banyak buku (*one-to-many*).

---

## Columns

| Column | Type |
|---------|------|
| id | INTEGER PK |
| transaction_id | FK |
| book_id | FK |
| quantity | INTEGER |
| created_at | DATETIME |

---

## SQL

```sql id="borrow-items"
CREATE TABLE borrow_items (

    id INTEGER PRIMARY KEY AUTOINCREMENT,

    transaction_id INTEGER NOT NULL,

    book_id INTEGER NOT NULL,

    quantity INTEGER NOT NULL
        DEFAULT 1
        CHECK(quantity > 0),

    created_at DATETIME
        DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(transaction_id)
        REFERENCES borrow_transactions(id)
        ON DELETE CASCADE,

    FOREIGN KEY(book_id)
        REFERENCES books(id)
);
```

---

## Recommended Index

```sql id="borrow-items-index"
CREATE INDEX idx_bi_transaction
ON borrow_items(transaction_id);

CREATE INDEX idx_bi_book
ON borrow_items(book_id);
```

---

# 28. Table: `returns`

## Purpose

Menyimpan data pengembalian buku.

---

## Columns

| Column | Type |
|---------|------|
| id | INTEGER PK |
| transaction_id | FK |
| returned_by | FK |
| return_date | DATE |
| late_days | INTEGER |
| fine_amount | REAL |
| notes | TEXT |
| created_at | DATETIME |

---

## SQL

```sql id="returns-table"
CREATE TABLE returns (

    id INTEGER PRIMARY KEY AUTOINCREMENT,

    transaction_id INTEGER NOT NULL UNIQUE,

    returned_by INTEGER NOT NULL,

    return_date DATE NOT NULL,

    late_days INTEGER
        DEFAULT 0
        CHECK(late_days >= 0),

    fine_amount REAL
        DEFAULT 0
        CHECK(fine_amount >= 0),

    notes TEXT,

    created_at DATETIME
        DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(transaction_id)
        REFERENCES borrow_transactions(id),

    FOREIGN KEY(returned_by)
        REFERENCES users(id)
);
```

---

# 29. Table: `notifications`

## Purpose

Menyimpan notifikasi untuk Member maupun Librarian.

---

## Columns

| Column | Type |
|---------|------|
| id | INTEGER PK |
| user_id | FK |
| title | TEXT |
| message | TEXT |
| type | TEXT |
| is_read | INTEGER |
| created_at | DATETIME |

---

## Notification Types

- INFO
- SUCCESS
- WARNING
- ERROR

---

## SQL

```sql id="notifications-table"
CREATE TABLE notifications (

    id INTEGER PRIMARY KEY AUTOINCREMENT,

    user_id INTEGER NOT NULL,

    title TEXT NOT NULL,

    message TEXT NOT NULL,

    type TEXT NOT NULL
        DEFAULT 'INFO'
        CHECK(type IN(
            'INFO',
            'SUCCESS',
            'WARNING',
            'ERROR'
        )),

    is_read INTEGER
        DEFAULT 0
        CHECK(is_read IN(0,1)),

    created_at DATETIME
        DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(user_id)
        REFERENCES users(id)
        ON DELETE CASCADE
);
```

---

# 30. Table: `audit_logs`

## Purpose

Mencatat seluruh aktivitas penting sistem.

Audit log **tidak boleh dihapus** melalui aplikasi.

---

## Columns

| Column | Type |
|---------|------|
| id | INTEGER PK |
| user_id | FK |
| module | TEXT |
| action | TEXT |
| object_id | INTEGER |
| description | TEXT |
| ip_address | TEXT |
| user_agent | TEXT |
| created_at | DATETIME |

---

## SQL

```sql id="audit-table"
CREATE TABLE audit_logs (

    id INTEGER PRIMARY KEY AUTOINCREMENT,

    user_id INTEGER,

    module TEXT NOT NULL,

    action TEXT NOT NULL,

    object_id INTEGER,

    description TEXT,

    ip_address TEXT,

    user_agent TEXT,

    created_at DATETIME
        DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(user_id)
        REFERENCES users(id)
);
```

---

## Recommended Index

```sql id="audit-index"
CREATE INDEX idx_audit_user
ON audit_logs(user_id);

CREATE INDEX idx_audit_module
ON audit_logs(module);

CREATE INDEX idx_audit_created
ON audit_logs(created_at);
```

---

# 31. Table: `settings`

## Purpose

Menyimpan konfigurasi aplikasi.

---

## Columns

| Column | Type |
|---------|------|
| id | INTEGER PK |
| setting_key | TEXT UNIQUE |
| setting_value | TEXT |
| description | TEXT |
| updated_by | FK |
| updated_at | DATETIME |

---

## SQL

```sql id="settings-table"
CREATE TABLE settings (

    id INTEGER PRIMARY KEY AUTOINCREMENT,

    setting_key TEXT NOT NULL UNIQUE,

    setting_value TEXT,

    description TEXT,

    updated_by INTEGER,

    updated_at DATETIME
        DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(updated_by)
        REFERENCES users(id)
);
```

---

# 32. SQLite Triggers

## Trigger — Reduce Stock After Borrow

```sql id="trigger-borrow"
CREATE TRIGGER trg_reduce_book_stock
AFTER INSERT ON borrow_items
BEGIN

UPDATE books
SET stock_available = stock_available - NEW.quantity
WHERE id = NEW.book_id;

END;
```

---

## Trigger — Increase Stock After Return

```sql id="trigger-return"
CREATE TRIGGER trg_restore_book_stock
AFTER INSERT ON returns
BEGIN

UPDATE books
SET stock_available = stock_available + (
    SELECT quantity
    FROM borrow_items
    WHERE transaction_id = NEW.transaction_id
    LIMIT 1
)
WHERE id = (
    SELECT book_id
    FROM borrow_items
    WHERE transaction_id = NEW.transaction_id
    LIMIT 1
);

UPDATE borrow_transactions
SET status = 'RETURNED'
WHERE id = NEW.transaction_id;

END;
```

> **Catatan Implementasi:** Trigger di atas mengasumsikan satu transaksi memiliki satu entri `returns` dan memperbarui stok berdasarkan item terkait. Untuk transaksi dengan banyak buku, implementasi yang lebih kuat dapat menggunakan trigger per item atau tabel `return_items`.

---

## Trigger — Update Timestamp

```sql id="trigger-update-time"
CREATE TRIGGER trg_books_updated_at

AFTER UPDATE ON books

BEGIN

UPDATE books
SET updated_at = CURRENT_TIMESTAMP
WHERE id = NEW.id;

END;
```

> **Catatan:** Pada implementasi produksi, hindari trigger yang memperbarui tabel yang sama tanpa kondisi tambahan karena dapat menyebabkan rekursi. Alternatifnya, perbarui `updated_at` dari lapisan aplikasi atau gunakan mekanisme trigger yang aman sesuai konfigurasi SQLite.

---

# 33. Transaction Relationship Diagram

```text id="transaction-relationship"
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


borrow_transactions
       │
       │1
       │
       │1
returns


users
 │
 ├──────────────┐
 │              │
 ▼              ▼
audit_logs   notifications

users
 │
 ▼
settings
```

---

# 34. Transaction Summary

| Table | Primary Key | Foreign Keys |
|---------|-------------|--------------|
| borrow_transactions | id | member_id, created_by |
| borrow_items | id | transaction_id, book_id |
| returns | id | transaction_id, returned_by |
| notifications | id | user_id |
| audit_logs | id | user_id |
| settings | id | updated_by |

---

# 35. Database Statistics

## Total Tables

| Category | Count |
|----------|------:|
| Master Tables | 8 |
| Transaction Tables | 6 |
| **Grand Total** | **14 Tables** |

---

## Total Foreign Keys

| Table | FK Count |
|--------|---------:|
| users | 1 |
| members | 1 |
| books | 4 |
| borrow_transactions | 2 |
| borrow_items | 2 |
| returns | 2 |
| notifications | 1 |
| audit_logs | 1 |
| settings | 1 |
| **Total** | **15 Foreign Keys** |

---

# End of Part 3

Pada **Part 4**, dokumen akan membahas optimasi dan operasional database, meliputi:

- Index Strategy (Composite & Covering Index)
- SQLite Views
- Advanced Triggers
- Seed Data
- Database Migration Strategy
- Backup & Restore Strategy
- Transaction Management
- Performance Optimization
- Query Best Practices
- Maintenance Checklist