# 02_Target_User_User_Stories.md

# Part 3 — Librarian User Stories

**Module:** Librarian (Admin) User Stories  
**Role:** Librarian / Administrator  
**Methodology:** Agile Scrum  
**Story Format:** As a... I want... So that...  
**Priority:** MoSCoW (Must Have, Should Have, Could Have)

---

# 12. Librarian User Stories

## Overview

Bagian ini mendefinisikan kebutuhan fungsional dari sudut pandang **Librarian (Administrator)**. Seluruh user story di bawah ini menjadi dasar implementasi **Admin Dashboard** yang berfungsi sebagai pusat pengelolaan operasional perpustakaan.

---

# Epic A — Authentication & Authorization

## US-031 Login Admin

**Priority:** Must Have

### User Story

> **As a** Librarian  
> **I want** to log in using my administrator account  
> **So that** I can securely manage library operations.

### Acceptance Criteria

**Given** akun admin aktif  
**When** admin memasukkan kredensial yang valid  
**Then**

- Sistem membuat JWT/session.
- Sistem mencatat aktivitas login.
- Admin diarahkan ke Dashboard.

---

## US-032 Logout

**Priority:** Must Have

### Acceptance Criteria

- Session dihapus.
- JWT tidak lagi valid.
- Riwayat logout dicatat.
- Dashboard tidak dapat diakses kembali tanpa login.

---

## US-033 Role-Based Access

**Priority:** Must Have

### User Story

> As a Librarian, I want access only to features allowed by my role.

### Acceptance Criteria

- Sistem memverifikasi role pada setiap request.
- Endpoint admin hanya dapat diakses oleh role **Librarian/Admin**.
- Pengguna tanpa hak akses menerima **HTTP 403 Forbidden**.

---

# Epic B — Dashboard

## US-034 View Dashboard

**Priority:** Must Have

### User Story

> As a Librarian, I want to view operational statistics.

### Acceptance Criteria

Dashboard menampilkan:

- Total Buku
- Total Anggota
- Buku Dipinjam
- Buku Tersedia
- Buku Terlambat
- Peminjaman Hari Ini
- Pengembalian Hari Ini
- Grafik bulanan

---

## US-035 View Recent Activities

**Priority:** Should Have

### Acceptance Criteria

Dashboard menampilkan aktivitas terbaru:

- Buku ditambahkan
- Buku dipinjam
- Buku dikembalikan
- Member baru
- Perubahan data penting

---

# Epic C — Book Management

## US-036 Add Book

**Priority:** Must Have

### User Story

> As a Librarian, I want to add new books to the catalog.

### Acceptance Criteria

Admin dapat mengisi:

- ISBN
- Judul
- Penulis
- Penerbit
- Tahun
- Rak
- Kategori
- Jumlah eksemplar
- Cover
- Deskripsi

Validasi:

- ISBN unik
- Judul wajib diisi
- Jumlah minimal 1

---

## US-037 Edit Book

**Priority:** Must Have

### Acceptance Criteria

Admin dapat memperbarui seluruh informasi buku kecuali ID internal.

---

## US-038 Delete Book

**Priority:** Must Have

### Acceptance Criteria

- Sistem meminta konfirmasi.
- Buku yang sedang dipinjam tidak dapat dihapus.
- Soft delete direkomendasikan untuk menjaga histori.

---

## US-039 View Book List

**Priority:** Must Have

### Acceptance Criteria

Daftar buku mendukung:

- Pagination
- Search
- Filter
- Sorting
- Status stok

---

## US-040 Upload Book Cover

**Priority:** Should Have

### Acceptance Criteria

- Format JPG, PNG, WEBP
- Maksimal 2 MB
- Preview sebelum simpan
- Gambar lama dapat diganti

---

## US-041 Import Books

**Priority:** Could Have

### Acceptance Criteria

- Mendukung CSV/XLSX
- Validasi format
- Menampilkan ringkasan hasil impor
- Menolak data yang tidak valid

---

# Epic D — Category Management

## US-042 Add Category

**Priority:** Must Have

### Acceptance Criteria

- Nama kategori unik
- Deskripsi opsional

---

## US-043 Edit Category

**Priority:** Must Have

### Acceptance Criteria

Kategori dapat diperbarui tanpa memengaruhi relasi buku.

---

## US-044 Delete Category

**Priority:** Must Have

### Acceptance Criteria

Kategori yang masih digunakan tidak dapat dihapus.

---

# Epic E — Author & Publisher Management

## US-045 Manage Authors

**Priority:** Must Have

### Acceptance Criteria

Admin dapat:

- Menambah
- Mengubah
- Menghapus
- Melihat daftar penulis

---

## US-046 Manage Publishers

**Priority:** Must Have

### Acceptance Criteria

Admin dapat:

- Menambah
- Mengubah
- Menghapus
- Mencari penerbit

---

# Epic F — Shelf Management

## US-047 Manage Shelves

**Priority:** Must Have

### Acceptance Criteria

Admin dapat:

- Menambah rak
- Mengubah rak
- Menghapus rak kosong
- Melihat lokasi rak

---

# Epic G — Member Management

## US-048 Add Member

**Priority:** Must Have

### Acceptance Criteria

Data wajib:

- Nama
- Email
- Nomor Anggota
- Password awal
- Status aktif

Nomor anggota harus unik.

---

## US-049 Edit Member

**Priority:** Must Have

### Acceptance Criteria

Admin dapat memperbarui data anggota tanpa mengubah histori transaksi.

---

## US-050 Suspend / Activate Member

**Priority:** Must Have

### Acceptance Criteria

Status anggota:

- Active
- Suspended
- Inactive

Anggota nonaktif tidak dapat melakukan peminjaman baru.

---

## US-051 View Member History

**Priority:** Should Have

### Acceptance Criteria

Admin dapat melihat:

- Riwayat pinjam
- Riwayat keterlambatan
- Jumlah transaksi
- Buku aktif

---

# Epic H — Borrowing Management

## US-052 Create Borrow Transaction

**Priority:** Must Have

### User Story

> As a Librarian, I want to record book borrowing transactions.

### Acceptance Criteria

- Validasi stok
- Validasi status anggota
- Validasi batas peminjaman
- Status buku diperbarui otomatis
- Transaksi tersimpan

---

## US-053 Approve Borrow Request

**Priority:** Should Have

### Acceptance Criteria

Admin dapat:

- Menyetujui
- Menolak
- Memberikan alasan penolakan

---

## US-054 Extend Borrowing

**Priority:** Should Have

### Acceptance Criteria

Admin dapat memperpanjang masa pinjam sesuai aturan perpustakaan.

---

# Epic I — Return Management

## US-055 Record Return

**Priority:** Must Have

### Acceptance Criteria

Setelah buku dikembalikan:

- Status transaksi menjadi Returned
- Jumlah stok bertambah
- Tanggal kembali tercatat

---

## US-056 Calculate Late Return

**Priority:** Must Have

### Acceptance Criteria

Sistem menghitung:

- Lama keterlambatan
- Jumlah hari terlambat
- Denda (jika fitur diaktifkan)

---

## US-057 Lost/Damaged Book

**Priority:** Could Have

### Acceptance Criteria

Admin dapat menandai:

- Hilang
- Rusak ringan
- Rusak berat

Status stok diperbarui secara otomatis.

---

# Epic J — Reports & Analytics

## US-058 Generate Reports

**Priority:** Must Have

### Acceptance Criteria

Laporan mencakup:

- Peminjaman
- Pengembalian
- Buku populer
- Buku terlambat
- Anggota aktif

---

## US-059 Export Reports

**Priority:** Should Have

### Acceptance Criteria

Mendukung ekspor:

- PDF
- Excel
- CSV

---

## US-060 View Statistics

**Priority:** Must Have

### Acceptance Criteria

Grafik menampilkan:

- Tren peminjaman
- Tren pengembalian
- Buku terpopuler
- Kategori populer
- Pertumbuhan anggota

---

# Epic K — System Administration

## US-061 System Settings

**Priority:** Should Have

### Acceptance Criteria

Admin dapat mengubah:

- Lama peminjaman
- Maksimal buku
- Logo perpustakaan
- Nama institusi

---

## US-062 Audit Log

**Priority:** Must Have

### Acceptance Criteria

Sistem mencatat:

- Login
- Logout
- CRUD Buku
- CRUD Member
- Peminjaman
- Pengembalian

Log tidak dapat diubah oleh pengguna biasa.

---

## US-063 Backup Database

**Priority:** Should Have

### Acceptance Criteria

Admin dapat:

- Backup manual
- Download file SQLite
- Melihat riwayat backup

---

## US-064 Restore Database

**Priority:** Could Have

### Acceptance Criteria

- Validasi file backup
- Konfirmasi sebelum restore
- Aktivitas restore dicatat dalam audit log

---

## US-065 Manage Admin Accounts

**Priority:** Should Have

### Acceptance Criteria

Super Admin dapat:

- Menambah admin
- Mengubah data admin
- Menonaktifkan admin
- Mengatur hak akses

---

# Summary

## Total Librarian User Stories

| Epic | Stories |
|------|--------:|
| Authentication | 3 |
| Dashboard | 2 |
| Book Management | 6 |
| Category Management | 3 |
| Author & Publisher | 2 |
| Shelf Management | 1 |
| Member Management | 4 |
| Borrowing | 3 |
| Return Management | 3 |
| Reports & Analytics | 3 |
| System Administration | 5 |
| **Total** | **35 User Stories** |

---

## Priority Distribution

| Priority | Total |
|----------|------:|
| Must Have | 22 |
| Should Have | 10 |
| Could Have | 3 |

---

# Combined User Story Statistics

| Role | Total Stories |
|------|--------------:|
| Member | 30 |
| Librarian | 35 |
| **Grand Total** | **65 User Stories** |

---

# Next Section

Pada **Bagian 4**, dokumen akan berisi:

- **Acceptance Criteria Matrix** untuk seluruh 65 User Stories.
- **Business Rules** yang mengatur proses peminjaman, pengembalian, validasi data, serta hak akses.
- **Definition of Ready (DoR)** dan **Definition of Done (DoD)** untuk setiap user story agar siap digunakan dalam proses Agile/Scrum.
- **Product Backlog Mapping** yang mengelompokkan user story ke dalam Epic, Feature, dan Sprint rekomendasi.