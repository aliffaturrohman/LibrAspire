# 01_App_Overview_Objectives.md

# Product Requirement Document (PRD)

## Library Management System (LMS)

**Document Version:** 1.0  
**Status:** Draft  
**Author:** Product Team  
**Target Platform:** Web Application  
**Backend:** Node.js (Express.js)  
**Database:** SQLite  
**Frontend:** React.js / Next.js (Recommended)  
**Design Theme:** Modern White & Blue UI

---

# 1. App Overview

## 1.1 Introduction

Library Management System (LMS) merupakan aplikasi berbasis web yang dirancang untuk membantu digitalisasi proses operasional perpustakaan. Sistem ini menggantikan proses manual seperti pencatatan buku, peminjaman, pengembalian, dan pengelolaan anggota dengan sistem terintegrasi yang dapat diakses melalui browser.

Aplikasi memiliki dua jenis pengguna utama:

- **Member (User)** — anggota perpustakaan yang dapat mencari buku, melakukan peminjaman, melihat riwayat, dan mengelola profil.
- **Librarian (Admin)** — petugas perpustakaan yang mengelola koleksi buku, anggota, transaksi, serta laporan.

Sistem dirancang dengan fokus pada kemudahan penggunaan, performa, keamanan data, dan skalabilitas sehingga dapat digunakan oleh perpustakaan sekolah, kampus, komunitas, maupun institusi lainnya.

---

# 1.2 Product Vision

Mewujudkan platform perpustakaan digital modern yang mampu meningkatkan efisiensi operasional, mempermudah akses informasi koleksi, dan memberikan pengalaman pengguna yang intuitif bagi anggota maupun pustakawan.

---

# 1.3 Product Mission

- Mengurangi proses administrasi manual.
- Mempercepat layanan peminjaman dan pengembalian buku.
- Menyediakan informasi koleksi secara real-time.
- Menyediakan dashboard administrasi yang lengkap.
- Meningkatkan akurasi pencatatan transaksi.
- Mengurangi kehilangan data.
- Mendukung pengambilan keputusan melalui laporan statistik.

---

# 2. Product Objectives

## 2.1 Primary Objectives

### Digitalisasi Perpustakaan

Mengubah seluruh proses administrasi perpustakaan menjadi digital.

### Efisiensi Operasional

Mengurangi waktu pelayanan peminjaman dan pengembalian hingga lebih dari 70% dibanding proses manual.

### Akurasi Data

Seluruh transaksi tercatat secara otomatis tanpa duplikasi.

### Transparansi

Member dapat mengetahui status peminjaman secara real-time.

### Reporting

Admin dapat memperoleh laporan statistik kapan saja.

---

## 2.2 Business Objectives

- Mengurangi penggunaan kertas.
- Mengurangi kesalahan pencatatan.
- Mempermudah audit inventaris.
- Menyediakan histori transaksi lengkap.
- Memudahkan pencarian buku.
- Meningkatkan kepuasan pengguna.
- Mendukung pertumbuhan koleksi perpustakaan.

---

# 3. Problem Statement

Sebagian besar perpustakaan kecil hingga menengah masih menggunakan pencatatan manual atau spreadsheet sehingga menghadapi beberapa kendala:

- Data buku tidak sinkron.
- Sulit mengetahui stok buku.
- Sulit mengetahui buku yang sedang dipinjam.
- Riwayat peminjaman tidak terdokumentasi dengan baik.
- Sulit membuat laporan bulanan.
- Proses pencarian buku lambat.
- Kesalahan input data sering terjadi.
- Sulit melacak keterlambatan pengembalian.
- Tidak ada notifikasi status buku.
- Data mudah hilang akibat kerusakan file atau pencatatan manual.

---

# 4. Proposed Solution

Membangun aplikasi web Library Management System yang menyediakan:

- Dashboard admin.
- Dashboard member.
- Manajemen koleksi buku.
- Manajemen anggota.
- Peminjaman buku.
- Pengembalian buku.
- Riwayat transaksi.
- Dashboard statistik.
- Laporan perpustakaan.
- Sistem autentikasi berbasis role.

---

# 5. Project Scope

## In Scope

### Authentication

- Login
- Logout
- Session Management
- Password Hashing
- Role-based Access Control

### Book Management

- CRUD Buku
- Upload Cover
- Kategori Buku
- Rak Buku
- Penulis
- Penerbit
- ISBN
- Tahun Terbit
- Jumlah Salinan

### Member Management

- Registrasi Member
- CRUD Member
- Aktivasi/Nonaktif Member
- Riwayat Aktivitas

### Borrowing

- Peminjaman Buku
- Pengembalian Buku
- Perpanjangan
- Status Pinjam

### Dashboard

- Statistik Buku
- Statistik Member
- Statistik Peminjaman
- Statistik Pengembalian

### Search

- Cari Judul
- Cari Penulis
- Cari ISBN
- Cari Kategori

### Reports

- Buku Terpopuler
- Buku Terlambat
- Aktivitas Member
- Statistik Bulanan

---

## Out of Scope (Versi 1.0)

- Mobile App
- RFID Integration
- Barcode Scanner Hardware
- Pembayaran Online
- Multi Branch Library
- AI Recommendation
- eBook Reader
- SMS Gateway
- Email Marketing
- Integrasi ERP

---

# 6. Target Platform

| Platform | Supported |
|----------|-----------|
| Desktop | ✅ |
| Laptop | ✅ |
| Tablet | ✅ |
| Mobile Browser | ✅ (Responsive) |
| Android App | ❌ |
| iOS App | ❌ |

---

# 7. User Roles

## 7.1 Member

Hak akses:

- Login
- Melihat dashboard
- Melihat katalog
- Melakukan pencarian buku
- Mengajukan peminjaman
- Melihat status peminjaman
- Melihat riwayat transaksi
- Mengubah profil
- Mengubah password

Tidak dapat:

- Menghapus buku
- Mengelola member lain
- Melihat laporan admin

---

## 7.2 Librarian (Admin)

Hak akses penuh terhadap:

- Dashboard
- Buku
- Member
- Kategori
- Rak
- Penulis
- Penerbit
- Peminjaman
- Pengembalian
- Laporan
- Statistik
- User Management

---

# 8. Application Modules

## Public

- Login
- Forgot Password (Future)
- Landing Page

## Member

- Dashboard
- Profile
- Catalog
- Borrow History
- Current Borrow
- Notifications

## Admin

- Dashboard
- Books
- Categories
- Shelves
- Publishers
- Authors
- Members
- Borrowings
- Returns
- Reports
- Settings

---

# 9. Information Architecture

```
Library Web App
│
├── Authentication
│   ├── Login
│   └── Logout
│
├── Member
│   ├── Dashboard
│   ├── Profile
│   ├── Catalog
│   ├── Book Detail
│   ├── Borrow History
│   └── Current Borrow
│
└── Admin
    ├── Dashboard
    ├── Books
    ├── Categories
    ├── Authors
    ├── Publishers
    ├── Shelves
    ├── Members
    ├── Borrowings
    ├── Returns
    ├── Reports
    └── Settings
```

---

# 10. Navigation Flow

## Member Flow

```
Login

↓

Dashboard

↓

Catalog

↓

Book Detail

↓

Borrow Book

↓

Borrow Success

↓

Borrow History
```

---

## Admin Flow

```
Login

↓

Dashboard

↓

Books

↓

Book Detail

↓

Edit Book

↓

Save

↓

Dashboard
```

---

# 11. UI/UX Design Guidelines

## Design Philosophy

Modern, clean, minimal, dan mudah digunakan dengan fokus pada keterbacaan informasi dan efisiensi navigasi.

---

## Color Palette

### Primary

```
#2563EB
```

Modern Blue

---

### Secondary

```
#60A5FA
```

Light Blue

---

### Background

```
#FFFFFF
```

Pure White

---

### Surface

```
#F8FAFC
```

Light Gray

---

### Border

```
#E5E7EB
```

---

### Success

```
#22C55E
```

---

### Warning

```
#F59E0B
```

---

### Error

```
#EF4444
```

---

## Typography

Heading:

- Inter
- Poppins

Body:

- Inter

Code:

- JetBrains Mono

---

## Border Radius

- Card: 12px
- Button: 10px
- Modal: 16px
- Input: 8px

---

## Shadows

Soft Shadow

```
0 8px 20px rgba(0,0,0,.08)
```

---

# 12. Dashboard Overview

## Member Dashboard

Widget:

- Total Borrowed
- Active Borrow
- Overdue Books
- Returned Books
- Recently Viewed Books
- Recommended Books (Future)

---

## Admin Dashboard

Widget:

- Total Books
- Active Members
- Active Borrow
- Late Returns
- Most Borrowed Books
- New Members
- Monthly Statistics
- Borrow Trend
- Return Trend

---

# 13. Success Metrics (KPIs)

## Operational KPI

- Login Success Rate > 99%
- API Response < 500 ms
- Search Time < 1 detik
- Borrow Transaction < 3 detik
- Return Transaction < 3 detik

---

## Business KPI

- 100% transaksi terdigitalisasi.
- Penurunan kesalahan pencatatan ≥90%.
- Waktu pencarian buku berkurang ≥80%.
- Pembuatan laporan selesai <30 detik.
- Kepuasan pengguna (CSAT) ≥4,5/5.

---

# 14. Assumptions

- Semua pengguna memiliki akun.
- Setiap buku memiliki ISBN atau kode inventaris unik.
- Admin bertanggung jawab atas validitas data.
- Satu anggota dapat meminjam lebih dari satu buku sesuai kebijakan perpustakaan.
- Setiap transaksi tercatat secara otomatis.

---

# 15. Constraints

- Database menggunakan SQLite.
- Backend menggunakan Node.js.
- REST API berbasis JSON.
- Autentikasi menggunakan JWT.
- Browser modern (Chrome, Edge, Firefox, Safari) menjadi target utama.
- Tidak mendukung mode offline pada versi 1.0.

---

# 16. Risks

| Risiko | Dampak | Mitigasi |
|---------|--------|----------|
| Kehilangan data | Tinggi | Backup database berkala |
| Human error | Sedang | Validasi input & konfirmasi aksi |
| Performa menurun saat data bertambah | Sedang | Index database & optimasi query |
| Akses tidak sah | Tinggi | JWT, RBAC, hashing password |
| Inkonsistensi data | Tinggi | Foreign key & transaksi database |

---

# 17. Future Roadmap

## Version 1.1

- Email Notification
- QR Code Buku
- QR Code Member
- Export PDF
- Export Excel

---

## Version 1.2

- Barcode Scanner
- Dark Mode
- Reminder Pengembalian
- Dashboard Analytics Lanjutan

---

## Version 2.0

- Mobile Application
- RFID Integration
- Multi Branch Library
- AI Book Recommendation
- eBook Management
- Online Reservation
- Push Notification

---

# 18. Conclusion

Library Management System dirancang sebagai solusi modern untuk digitalisasi perpustakaan dengan dua peran utama, yaitu **Member** dan **Librarian**. Aplikasi ini berfokus pada kemudahan penggunaan, keamanan data, efisiensi operasional, dan skalabilitas untuk mendukung kebutuhan perpustakaan skala kecil hingga menengah.

Dokumen ini menjadi dasar bagi tahapan desain, pengembangan, pengujian, dan implementasi sistem. Dokumen PRD berikutnya akan merinci target pengguna, user stories, kebutuhan fungsional dan nonfungsional, rancangan basis data SQLite, serta spesifikasi REST API Node.js.