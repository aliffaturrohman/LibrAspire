# 04_SQLite_Data_Schema.md

# Part 2 — Master Tables Schema

**Product:** Library Management System (LMS)

**Database:** SQLite 3.x

**Version:** 1.0

---

# 14. Master Tables Overview

Master tables menyimpan data referensi utama yang digunakan oleh seluruh modul aplikasi.

| Table | Description |
|--------|-------------|
| roles | Hak akses pengguna |
| users | Akun autentikasi |
| members | Profil anggota perpustakaan |
| authors | Data penulis |
| publishers | Data penerbit |
| categories | Kategori buku |
| shelves | Lokasi penyimpanan buku |
| books | Data koleksi buku |

---

# 15. Table: `roles`

## Purpose

Menyimpan daftar peran (role) yang digunakan oleh sistem Role-Based Access Control (RBAC).

### Columns

| Column | Type | Constraint | Description |
|---------|------|------------|-------------|
| id | INTEGER | PK, AUTOINCREMENT | Primary Key |
| name | TEXT | UNIQUE, NOT NULL | Nama role |
| description | TEXT | NULL | Deskripsi role |
| created_at | DATETIME | NOT NULL | Waktu dibuat |
| updated_at | DATETIME | NOT NULL | Waktu diperbarui |

### SQL

```sql id="roles-table"
CREATE TABLE roles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    description TEXT,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

### Initial Data

| Name | Description |
|------|-------------|
| MEMBER | Library Member |
| LIBRARIAN | Library Administrator |

---

# 16. Table: `users`

## Purpose

Menyimpan akun login seluruh pengguna sistem.

### Columns

| Column | Type | Constraint |
|---------|------|------------|
| id | INTEGER | PK |
| role_id | INTEGER | FK |
| email | TEXT | UNIQUE |
| password_hash | TEXT | NOT NULL |
| is_active | INTEGER | DEFAULT 1 |
| last_login_at | DATETIME | NULL |
| created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP |
| updated_at | DATETIME | DEFAULT CURRENT_TIMESTAMP |

### Relationships

- role_id → roles.id

### SQL

```sql id="users-table"
CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    role_id INTEGER NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    is_active INTEGER NOT NULL DEFAULT 1 CHECK(is_active IN (0,1)),
    last_login_at DATETIME,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(role_id)
        REFERENCES roles(id)
);
```

### Recommended Index

```sql id="users-index"
CREATE INDEX idx_users_email
ON users(email);

CREATE INDEX idx_users_role
ON users(role_id);
```

---

# 17. Table: `members`

## Purpose

Menyimpan profil lengkap anggota perpustakaan.

### Columns

| Column | Type | Constraint |
|---------|------|------------|
| id | INTEGER | PK |
| user_id | INTEGER | FK UNIQUE |
| member_number | TEXT | UNIQUE |
| full_name | TEXT | NOT NULL |
| phone | TEXT | NULL |
| address | TEXT | NULL |
| join_date | DATE | NOT NULL |
| status | TEXT | CHECK |
| deleted_at | DATETIME | NULL |
| created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP |
| updated_at | DATETIME | DEFAULT CURRENT_TIMESTAMP |

### Status

- ACTIVE
- SUSPENDED
- INACTIVE

### SQL

```sql id="members-table"
CREATE TABLE members (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL UNIQUE,
    member_number TEXT NOT NULL UNIQUE,
    full_name TEXT NOT NULL,
    phone TEXT,
    address TEXT,
    join_date DATE NOT NULL,
    status TEXT NOT NULL DEFAULT 'ACTIVE'
        CHECK(status IN ('ACTIVE','SUSPENDED','INACTIVE')),
    deleted_at DATETIME,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(user_id)
        REFERENCES users(id)
);
```

### Index

```sql id="members-index"
CREATE INDEX idx_members_number
ON members(member_number);

CREATE INDEX idx_members_name
ON members(full_name);
```

---

# 18. Table: `authors`

## Purpose

Master data penulis buku.

### Columns

| Column | Type |
|---------|------|
| id | INTEGER PK |
| name | TEXT UNIQUE |
| biography | TEXT |
| created_at | DATETIME |
| updated_at | DATETIME |

### SQL

```sql id="authors-table"
CREATE TABLE authors (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    biography TEXT,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

### Index

```sql id="authors-index"
CREATE INDEX idx_authors_name
ON authors(name);
```

---

# 19. Table: `publishers`

## Purpose

Master data penerbit.

### Columns

| Column | Type |
|---------|------|
| id | INTEGER PK |
| name | TEXT UNIQUE |
| address | TEXT |
| phone | TEXT |
| website | TEXT |
| created_at | DATETIME |
| updated_at | DATETIME |

### SQL

```sql id="publishers-table"
CREATE TABLE publishers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    address TEXT,
    phone TEXT,
    website TEXT,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

---

# 20. Table: `categories`

## Purpose

Kategori klasifikasi buku.

### Columns

| Column | Type |
|---------|------|
| id | INTEGER PK |
| name | TEXT UNIQUE |
| description | TEXT |
| created_at | DATETIME |
| updated_at | DATETIME |

### SQL

```sql id="categories-table"
CREATE TABLE categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    description TEXT,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

### Index

```sql id="categories-index"
CREATE INDEX idx_categories_name
ON categories(name);
```

---

# 21. Table: `shelves`

## Purpose

Menyimpan lokasi fisik rak buku.

### Columns

| Column | Type |
|---------|------|
| id | INTEGER PK |
| code | TEXT UNIQUE |
| name | TEXT |
| location | TEXT |
| description | TEXT |
| created_at | DATETIME |
| updated_at | DATETIME |

### SQL

```sql id="shelves-table"
CREATE TABLE shelves (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    code TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    location TEXT,
    description TEXT,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

### Index

```sql id="shelves-index"
CREATE INDEX idx_shelves_code
ON shelves(code);
```

---

# 22. Table: `books`

## Purpose

Menyimpan seluruh informasi koleksi buku.

### Columns

| Column | Type | Constraint |
|---------|------|------------|
| id | INTEGER | PK |
| isbn | TEXT | UNIQUE |
| title | TEXT | NOT NULL |
| author_id | INTEGER | FK |
| publisher_id | INTEGER | FK |
| category_id | INTEGER | FK |
| shelf_id | INTEGER | FK |
| publish_year | INTEGER | CHECK |
| stock_total | INTEGER | DEFAULT 1 |
| stock_available | INTEGER | DEFAULT 1 |
| cover_image | TEXT | NULL |
| description | TEXT | NULL |
| status | TEXT | CHECK |
| deleted_at | DATETIME | NULL |
| created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP |
| updated_at | DATETIME | DEFAULT CURRENT_TIMESTAMP |

### Status

- AVAILABLE
- UNAVAILABLE
- ARCHIVED

### SQL

```sql id="books-table"
CREATE TABLE books (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    isbn TEXT UNIQUE,
    title TEXT NOT NULL,
    author_id INTEGER NOT NULL,
    publisher_id INTEGER NOT NULL,
    category_id INTEGER NOT NULL,
    shelf_id INTEGER NOT NULL,

    publish_year INTEGER,

    stock_total INTEGER NOT NULL DEFAULT 1
        CHECK(stock_total >= 0),

    stock_available INTEGER NOT NULL DEFAULT 1
        CHECK(stock_available >= 0),

    cover_image TEXT,

    description TEXT,

    status TEXT NOT NULL DEFAULT 'AVAILABLE'
        CHECK(status IN (
            'AVAILABLE',
            'UNAVAILABLE',
            'ARCHIVED'
        )),

    deleted_at DATETIME,

    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(author_id)
        REFERENCES authors(id),

    FOREIGN KEY(publisher_id)
        REFERENCES publishers(id),

    FOREIGN KEY(category_id)
        REFERENCES categories(id),

    FOREIGN KEY(shelf_id)
        REFERENCES shelves(id)
);
```

---

## Recommended Indexes

```sql id="books-indexes"
CREATE INDEX idx_books_title
ON books(title);

CREATE INDEX idx_books_isbn
ON books(isbn);

CREATE INDEX idx_books_author
ON books(author_id);

CREATE INDEX idx_books_category
ON books(category_id);

CREATE INDEX idx_books_publisher
ON books(publisher_id);

CREATE INDEX idx_books_shelf
ON books(shelf_id);

CREATE INDEX idx_books_status
ON books(status);
```

---

# 23. Master Table Relationship Diagram

```text id="master-relationship"
roles
   │
   │1
   │
   │N
users
   │
   │1
   │
   │1
members


authors
   │1
   │
   │N

publishers
   │1
   │
   │N

categories
   │1
   │
   │N

shelves
   │1
   │
   │N

books
```

---

# 24. Master Table Summary

| Table | PK | FK | Index |
|--------|----|----|-------|
| roles | id | - | name |
| users | id | role_id | email, role_id |
| members | id | user_id | member_number, full_name |
| authors | id | - | name |
| publishers | id | - | name |
| categories | id | - | name |
| shelves | id | - | code |
| books | id | author_id, publisher_id, category_id, shelf_id | title, isbn, author_id, category_id, publisher_id, shelf_id, status |

---

# End of Part 2

Pada **Part 3**, akan dibahas seluruh **Transaction Tables**, meliputi:

- `borrow_transactions`
- `borrow_items`
- `returns`
- `notifications`
- `audit_logs`
- `settings`

Setiap tabel akan dilengkapi dengan:

- Struktur kolom lengkap.
- Foreign Key dan relasi.
- Constraint.
- Trigger SQLite.
- Skrip `CREATE TABLE`.
- Mekanisme pembaruan stok buku secara otomatis.
- Strategi pencatatan audit dan notifikasi sistem.