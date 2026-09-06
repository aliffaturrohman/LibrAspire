# 02_Target_User_User_Stories.md

# Part 2 — Member User Stories

**Module:** Member User Stories  
**Role:** Library Member  
**Methodology:** Agile Scrum  
**Story Format:** As a... I want... So that...  
**Priority:** MoSCoW (Must Have, Should Have, Could Have, Won't Have)

---

# 11. Member User Stories

## Overview

Bagian ini mendefinisikan seluruh kebutuhan fungsional dari sudut pandang **Member**. Setiap user story akan menjadi dasar penyusunan Product Backlog, Sprint Planning, pengembangan fitur, dan pengujian (QA).

### Story Priority Legend

| Priority | Description |
|----------|-------------|
| Must Have | Fitur wajib tersedia pada rilis pertama (MVP). |
| Should Have | Sangat penting, tetapi masih dapat dirilis setelah MVP. |
| Could Have | Nilai tambah bagi pengguna, dapat ditunda jika diperlukan. |
| Won't Have | Tidak termasuk dalam versi 1.0. |

---

# Epic A — Authentication

## US-001 Login

**Priority:** Must Have

### User Story

> **As a** library member  
> **I want** to log in using my registered account  
> **So that** I can securely access my library dashboard.

### Acceptance Criteria

**Given** akun telah terdaftar dan aktif  
**When** pengguna memasukkan email/ID dan password yang benar  
**Then** sistem mengarahkan pengguna ke Dashboard Member.

**And**

- Password divalidasi.
- JWT/session dibuat.
- Role diverifikasi.
- Aktivitas login dicatat.

---

## US-002 Logout

**Priority:** Must Have

### User Story

> As a Member, I want to log out so that my account remains secure.

### Acceptance Criteria

- Session dihapus.
- JWT dinonaktifkan.
- Pengguna diarahkan ke halaman Login.
- Halaman dashboard tidak dapat diakses kembali melalui tombol Back browser.

---

## US-003 Forgot Password (Future)

**Priority:** Should Have

### User Story

> As a Member, I want to reset my password so that I can regain access when I forget it.

### Acceptance Criteria

- Pengguna dapat meminta reset password.
- Token reset memiliki masa berlaku.
- Password baru harus memenuhi kebijakan keamanan.

---

# Epic B — Dashboard

## US-004 View Dashboard

**Priority:** Must Have

### User Story

> As a Member, I want to see an overview of my library activities.

### Acceptance Criteria

Dashboard menampilkan:

- Nama pengguna.
- Jumlah buku dipinjam.
- Jumlah buku yang masih dipinjam.
- Jumlah buku terlambat.
- Riwayat terbaru.
- Notifikasi penting.

Dashboard dimuat kurang dari **2 detik** pada kondisi normal.

---

## US-005 View Notifications

**Priority:** Should Have

### User Story

> As a Member, I want to receive notifications about my borrowing activities.

### Acceptance Criteria

Sistem menampilkan notifikasi untuk:

- Buku hampir jatuh tempo.
- Buku terlambat.
- Peminjaman berhasil.
- Pengembalian berhasil.

---

# Epic C — Book Catalog

## US-006 Browse Book Catalog

**Priority:** Must Have

### User Story

> As a Member, I want to browse all available books.

### Acceptance Criteria

Katalog menampilkan:

- Cover buku.
- Judul.
- Penulis.
- Kategori.
- Status ketersediaan.
- Tahun terbit.

Data menggunakan pagination.

---

## US-007 Search Book

**Priority:** Must Have

### User Story

> As a Member, I want to search books quickly.

### Acceptance Criteria

Pencarian mendukung:

- Judul.
- Penulis.
- ISBN.
- Penerbit.
- Kategori.

Hasil diperbarui dalam waktu kurang dari **1 detik** untuk dataset normal.

---

## US-008 Filter Books

**Priority:** Should Have

### User Story

> As a Member, I want to filter books so that I can narrow my search.

### Acceptance Criteria

Filter berdasarkan:

- Kategori.
- Penulis.
- Tahun.
- Status tersedia.

Filter dapat digabungkan.

---

## US-009 Sort Books

**Priority:** Could Have

### User Story

> As a Member, I want to sort search results.

### Acceptance Criteria

Sorting:

- Judul A–Z.
- Judul Z–A.
- Tahun terbaru.
- Tahun terlama.
- Paling sering dipinjam.

---

## US-010 View Book Detail

**Priority:** Must Have

### User Story

> As a Member, I want to view detailed information about a book.

### Acceptance Criteria

Halaman detail menampilkan:

- Cover.
- Judul.
- Penulis.
- Penerbit.
- ISBN.
- Sinopsis.
- Lokasi rak.
- Jumlah stok.
- Status ketersediaan.
- Kategori.

---

# Epic D — Borrowing

## US-011 Borrow Book

**Priority:** Must Have

### User Story

> As a Member, I want to borrow an available book.

### Acceptance Criteria

Given:

- Buku tersedia.
- Member aktif.
- Belum melewati batas pinjaman.

When:

Member memilih tombol **Pinjam**.

Then:

- Transaksi dibuat.
- Status buku diperbarui.
- Dashboard diperbarui.
- Riwayat ditambahkan.

---

## US-012 Borrow Validation

**Priority:** Must Have

### User Story

> As a Member, I want the system to validate borrowing rules.

### Acceptance Criteria

Sistem menolak peminjaman jika:

- Buku habis.
- Akun tidak aktif.
- Melebihi batas pinjaman.
- Memiliki denda (opsional).
- Sedang diblokir.

---

## US-013 View Borrow Status

**Priority:** Must Have

### User Story

> As a Member, I want to monitor my active borrowings.

### Acceptance Criteria

Menampilkan:

- Judul.
- Tanggal pinjam.
- Tanggal jatuh tempo.
- Status.
- Jumlah hari tersisa.

---

## US-014 Extend Borrowing

**Priority:** Should Have

### User Story

> As a Member, I want to request an extension.

### Acceptance Criteria

Perpanjangan hanya dapat dilakukan jika:

- Belum terlambat.
- Belum diperpanjang sebelumnya.
- Tidak ada reservasi dari anggota lain.

---

## US-015 Return Confirmation

**Priority:** Should Have

### User Story

> As a Member, I want confirmation after returning books.

### Acceptance Criteria

Setelah pengembalian berhasil:

- Status berubah.
- Riwayat diperbarui.
- Dashboard diperbarui.
- Notifikasi sukses muncul.

---

# Epic E — Borrow History

## US-016 View Borrow History

**Priority:** Must Have

### User Story

> As a Member, I want to see my borrowing history.

### Acceptance Criteria

Riwayat menampilkan:

- Judul.
- Tanggal pinjam.
- Tanggal kembali.
- Durasi.
- Status.

---

## US-017 Search Borrow History

**Priority:** Could Have

### User Story

> As a Member, I want to search my borrowing history.

### Acceptance Criteria

Pencarian berdasarkan:

- Judul.
- Tahun.
- Status.

---

## US-018 Filter Borrow History

**Priority:** Could Have

### Acceptance Criteria

Filter:

- Sedang dipinjam.
- Sudah dikembalikan.
- Terlambat.
- Tahun transaksi.

---

# Epic F — Profile

## US-019 View Profile

**Priority:** Must Have

### User Story

> As a Member, I want to view my profile.

### Acceptance Criteria

Menampilkan:

- Nama.
- Nomor anggota.
- Email.
- Nomor telepon.
- Alamat.
- Tanggal bergabung.

---

## US-020 Edit Profile

**Priority:** Must Have

### User Story

> As a Member, I want to update my personal information.

### Acceptance Criteria

Member dapat mengubah:

- Nama.
- Nomor telepon.
- Alamat.
- Foto profil.

Email dan nomor anggota tidak dapat diubah tanpa otorisasi admin.

---

## US-021 Change Password

**Priority:** Must Have

### Acceptance Criteria

Pengguna harus memasukkan:

- Password lama.
- Password baru.
- Konfirmasi password.

Password baru harus memenuhi kebijakan keamanan.

---

# Epic G — Security

## US-022 Session Timeout

**Priority:** Must Have

### User Story

> As a Member, I want inactive sessions to expire automatically.

### Acceptance Criteria

Session berakhir setelah **30 menit** tidak ada aktivitas (nilai dapat dikonfigurasi).

---

## US-023 Unauthorized Access

**Priority:** Must Have

### Acceptance Criteria

Member tidak dapat mengakses:

- Dashboard Admin.
- API Admin.
- URL Admin.

Sistem mengembalikan HTTP **403 Forbidden**.

---

# Epic H — User Experience

## US-024 Responsive Interface

**Priority:** Must Have

### User Story

> As a Member, I want the application to work on different devices.

### Acceptance Criteria

Tampilan optimal pada:

- Desktop.
- Laptop.
- Tablet.
- Mobile Browser.

---

## US-025 Fast Loading

**Priority:** Must Have

### User Story

> As a Member, I want pages to load quickly.

### Acceptance Criteria

- Dashboard < 2 detik.
- Katalog < 2 detik.
- Detail Buku < 1 detik.
- Pencarian < 1 detik.

---

## US-026 Helpful Error Messages

**Priority:** Should Have

### User Story

> As a Member, I want clear error messages.

### Acceptance Criteria

Contoh pesan:

- Password salah.
- Buku tidak tersedia.
- Data tidak ditemukan.
- Koneksi gagal.
- Sesi telah berakhir.

Pesan harus informatif tanpa mengungkap detail teknis.

---

## US-027 Empty State

**Priority:** Should Have

### User Story

> As a Member, I want meaningful empty-state pages.

### Acceptance Criteria

Contoh:

- Belum ada riwayat peminjaman.
- Tidak ada hasil pencarian.
- Belum ada notifikasi.

Disertai ilustrasi dan ajakan tindakan (CTA).

---

## US-028 Loading State

**Priority:** Should Have

### Acceptance Criteria

Semua permintaan data menampilkan indikator loading (spinner atau skeleton) hingga data selesai dimuat.

---

## US-029 Pagination

**Priority:** Should Have

### Acceptance Criteria

Daftar buku dan riwayat menggunakan pagination dengan opsi:

- 10 data.
- 25 data.
- 50 data.
- 100 data.

---

## US-030 Accessibility

**Priority:** Should Have

### User Story

> As a Member with accessibility needs, I want the application to be easy to use.

### Acceptance Criteria

- Navigasi menggunakan keyboard.
- Kontras warna sesuai standar WCAG.
- Label form jelas.
- Fokus elemen terlihat.
- Gambar memiliki alt text bila diperlukan.

---

# Summary

## Total Member User Stories

| Epic | Total Stories |
|------|---------------:|
| Authentication | 3 |
| Dashboard | 2 |
| Book Catalog | 5 |
| Borrowing | 5 |
| Borrow History | 3 |
| Profile | 3 |
| Security | 2 |
| User Experience | 7 |
| **Total** | **30 User Stories** |

---

## Priority Distribution

| Priority | Count |
|----------|------:|
| Must Have | 18 |
| Should Have | 10 |
| Could Have | 2 |
| Won't Have | 0 |

---

## Next Section

Pada **Bagian 3**, dokumen akan membahas **Librarian User Stories** yang mencakup sekitar **35–40 user stories**, termasuk:

- Dashboard Admin
- CRUD Buku
- CRUD Member
- CRUD Penulis
- CRUD Penerbit
- CRUD Kategori
- CRUD Rak
- Manajemen Peminjaman
- Manajemen Pengembalian
- Laporan & Statistik
- Audit Log
- Pengaturan Sistem
- Backup & Restore
- Validasi dan Acceptance Criteria