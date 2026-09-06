# 02_Target_User_User_Stories.md

# Product Requirement Document (PRD)

## Target User & User Stories

**Product:** Library Management System (LMS)  
**Version:** 1.0  
**Module:** Target User & User Stories  
**Related Document:** 01_App_Overview_Objectives.md

---

# Table of Contents

1. Document Overview
2. Stakeholder Analysis
3. Target Users
4. User Personas
5. User Goals
6. User Pain Points
7. User Journey
8. User Workflow
9. Use Case Diagram
10. Use Case Description

---

# 1. Document Overview

## Purpose

Dokumen ini mendefinisikan siapa pengguna utama sistem, kebutuhan mereka, bagaimana mereka berinteraksi dengan aplikasi, serta alur penggunaan sistem dari awal hingga akhir. Dokumen ini menjadi dasar dalam proses desain UI/UX, penyusunan backlog produk, pengembangan fitur, hingga pengujian sistem.

---

## Objectives

Tujuan utama dokumen ini adalah:

- Mengidentifikasi seluruh jenis pengguna aplikasi.
- Mendefinisikan kebutuhan setiap pengguna.
- Memahami permasalahan yang dihadapi pengguna saat ini.
- Menentukan alur interaksi pengguna dengan sistem.
- Menyediakan dasar penyusunan User Stories dan Acceptance Criteria pada bagian selanjutnya.

---

## Scope

Dokumen mencakup:

- Stakeholder
- Target User
- Persona
- User Journey
- Workflow
- Use Case
- User Stories (dibahas pada bagian berikutnya)

---

# 2. Stakeholder Analysis

## Primary Stakeholders

### 1. Library Member

Pengguna utama yang memanfaatkan sistem untuk mencari koleksi buku, meminjam buku, melihat status peminjaman, dan mengelola profil.

**Kebutuhan:**

- Akses katalog buku yang mudah.
- Informasi ketersediaan buku secara real-time.
- Riwayat peminjaman.
- Status pengembalian.
- Antarmuka yang sederhana.

---

### 2. Librarian

Petugas perpustakaan yang bertanggung jawab terhadap operasional harian.

**Kebutuhan:**

- Mengelola data buku.
- Mengelola anggota.
- Mengelola transaksi.
- Melihat laporan.
- Memastikan stok buku akurat.

---

## Secondary Stakeholders

### School / Institution Management

Pihak manajemen yang membutuhkan laporan statistik untuk evaluasi perpustakaan.

**Kebutuhan:**

- Statistik peminjaman.
- Statistik anggota.
- Statistik koleksi.
- Laporan bulanan.
- Laporan tahunan.

---

### IT Administrator (Future)

Bertugas mengelola server dan infrastruktur aplikasi.

**Kebutuhan:**

- Monitoring server.
- Backup database.
- Restore data.
- Pengelolaan konfigurasi.

---

# 3. Target Users

Aplikasi memiliki dua jenis pengguna utama.

| Role | Description |
|------|-------------|
| Member | Anggota perpustakaan yang menggunakan layanan peminjaman buku. |
| Librarian | Administrator yang mengelola seluruh operasional perpustakaan. |

---

# 4. User Personas

## Persona 1 — Library Member

### Basic Information

| Attribute | Value |
|-----------|-------|
| Name | Budi Santoso |
| Age | 20 Tahun |
| Occupation | Mahasiswa |
| Device | Laptop & Smartphone |
| Digital Skill | Menengah |
| Frequency | 3–5 kali/minggu |

---

### Background

Budi merupakan mahasiswa yang rutin meminjam buku untuk menunjang kegiatan perkuliahan. Ia menginginkan proses pencarian dan peminjaman buku yang cepat tanpa harus bertanya langsung kepada petugas.

---

### Goals

- Menemukan buku dengan cepat.
- Mengetahui ketersediaan buku secara real-time.
- Meminjam buku dengan proses sederhana.
- Memantau batas waktu pengembalian.
- Mengakses riwayat peminjaman.

---

### Motivations

- Menghemat waktu.
- Tidak perlu antre.
- Mendapat informasi koleksi terbaru.
- Mengurangi risiko keterlambatan pengembalian.

---

### Pain Points

- Sulit mengetahui apakah buku tersedia.
- Harus mencari buku secara manual.
- Tidak mengetahui tanggal jatuh tempo.
- Riwayat peminjaman tidak terdokumentasi.
- Informasi koleksi sering tidak diperbarui.

---

### Expectations

- Antarmuka sederhana.
- Pencarian cepat.
- Informasi selalu akurat.
- Navigasi mudah dipahami.
- Respons aplikasi cepat.

---

## Persona 2 — Librarian

### Basic Information

| Attribute | Value |
|-----------|-------|
| Name | Siti Rahma |
| Age | 34 Tahun |
| Occupation | Librarian |
| Experience | 10 Tahun |
| Device | Desktop PC |
| Digital Skill | Tinggi |

---

### Background

Siti bertanggung jawab mengelola koleksi buku, anggota, serta transaksi harian. Ia membutuhkan sistem yang mampu mengurangi pekerjaan administratif dan meminimalkan kesalahan pencatatan.

---

### Goals

- Mengelola koleksi buku.
- Mengelola anggota.
- Memproses transaksi dengan cepat.
- Membuat laporan otomatis.
- Menjaga konsistensi data.

---

### Motivations

- Efisiensi kerja.
- Mengurangi pekerjaan manual.
- Meminimalkan kesalahan input.
- Mempermudah pelaporan.

---

### Pain Points

- Banyak pencatatan manual.
- Sulit melacak buku terlambat.
- Sulit mengetahui stok aktual.
- Pembuatan laporan memakan waktu.
- Risiko kehilangan data tinggi.

---

### Expectations

- Dashboard informatif.
- Data mudah dicari.
- Proses CRUD sederhana.
- Laporan otomatis.
- Data aman dan konsisten.

---

# 5. User Goals

## Member Goals

| Goal | Priority |
|------|----------|
| Login | High |
| Melihat katalog | High |
| Mencari buku | High |
| Melihat detail buku | High |
| Meminjam buku | High |
| Melihat status pinjam | High |
| Mengembalikan buku | High |
| Melihat histori | Medium |
| Mengubah profil | Medium |
| Mengubah password | Medium |

---

## Librarian Goals

| Goal | Priority |
|------|----------|
| Login | High |
| CRUD Buku | High |
| CRUD Member | High |
| CRUD Kategori | High |
| CRUD Penulis | High |
| CRUD Penerbit | High |
| Kelola Rak | High |
| Kelola Peminjaman | High |
| Kelola Pengembalian | High |
| Melihat Dashboard | High |
| Membuat Laporan | High |
| Export Data | Medium |

---

# 6. User Pain Points

## Member

| Masalah | Dampak |
|----------|--------|
| Buku sulit ditemukan | Waktu pencarian lama |
| Tidak tahu stok | Gagal meminjam |
| Tidak tahu jatuh tempo | Terlambat mengembalikan |
| Tidak ada histori | Sulit melacak peminjaman |
| Proses manual | Tidak efisien |

---

## Librarian

| Masalah | Dampak |
|----------|--------|
| Input manual | Human error |
| Data tersebar | Sulit dikelola |
| Sulit membuat laporan | Produktivitas menurun |
| Sulit mencari transaksi | Pelayanan lambat |
| Sulit mengecek stok | Data tidak sinkron |

---

# 7. User Journey

## Member Journey

| Stage | User Action | System Response | User Feeling |
|--------|-------------|----------------|--------------|
| Login | Masuk ke sistem | Dashboard ditampilkan | 😊 |
| Search | Mencari buku | Hasil pencarian muncul | 😊 |
| Detail | Membuka detail buku | Informasi buku tampil | 😊 |
| Borrow | Mengajukan peminjaman | Permintaan diproses | 😀 |
| History | Melihat riwayat | Riwayat ditampilkan | 😀 |
| Return | Mengembalikan buku | Status diperbarui | 😊 |

---

### Visual Flow

```text
Open Website
      │
      ▼
Login
      │
      ▼
Dashboard
      │
      ▼
Search Book
      │
      ▼
Book Detail
      │
      ▼
Borrow Book
      │
      ▼
Borrow Success
      │
      ▼
History
```

---

## Librarian Journey

| Stage | Action | System Response |
|---------|--------|----------------|
| Login | Login | Dashboard |
| Dashboard | Melihat statistik | Statistik muncul |
| Books | Mengelola buku | Data diperbarui |
| Members | Mengelola anggota | Data diperbarui |
| Borrow | Memproses peminjaman | Transaksi tercatat |
| Return | Memproses pengembalian | Stok diperbarui |
| Reports | Membuat laporan | File laporan dihasilkan |

---

### Visual Flow

```text
Login
   │
   ▼
Dashboard
   │
   ├──────────────┐
   ▼              ▼
Books         Members
   │              │
   ▼              ▼
Borrowings    Returns
      │
      ▼
Reports
```

---

# 8. User Workflow

## Member Workflow

```text
Login
   │
   ▼
Dashboard
   │
   ▼
Cari Buku
   │
   ▼
Lihat Detail
   │
   ▼
Ajukan Peminjaman
   │
   ▼
Menunggu Persetujuan / Langsung Diproses
   │
   ▼
Buku Dipinjam
   │
   ▼
Pengembalian
   │
   ▼
Riwayat Tersimpan
```

---

## Librarian Workflow

```text
Login
   │
   ▼
Dashboard
   │
   ▼
Kelola Buku
   │
   ▼
Kelola Member
   │
   ▼
Proses Peminjaman
   │
   ▼
Proses Pengembalian
   │
   ▼
Generate Laporan
```

---

# 9. Use Case Diagram (Text Representation)

```text
                    +----------------------+
                    |      Member          |
                    +----------------------+
                      | Login
                      | Kelola Profil
                      | Cari Buku
                      | Lihat Detail Buku
                      | Ajukan Peminjaman
                      | Lihat Status Pinjam
                      | Lihat Riwayat
                      | Ubah Password

                    +----------------------+
                    |     Librarian        |
                    +----------------------+
                      | Login
                      | Dashboard
                      | CRUD Buku
                      | CRUD Member
                      | CRUD Penulis
                      | CRUD Penerbit
                      | CRUD Rak
                      | CRUD Kategori
                      | Kelola Peminjaman
                      | Kelola Pengembalian
                      | Generate Laporan
                      | Kelola Pengguna
```

---

# 10. Use Case Description

## UC-01 Login

| Item | Description |
|------|-------------|
| Actor | Member, Librarian |
| Goal | Masuk ke sistem menggunakan akun yang valid |
| Trigger | Pengguna membuka halaman login |
| Preconditions | Akun sudah terdaftar dan aktif |
| Main Flow | Input email/ID → Input password → Validasi → Dashboard |
| Alternate Flow | Kredensial salah → Tampilkan pesan kesalahan |
| Postconditions | Session/JWT dibuat dan pengguna diarahkan ke dashboard sesuai role |

---

## UC-02 Search Book

| Item | Description |
|------|-------------|
| Actor | Member |
| Goal | Menemukan buku yang diinginkan |
| Trigger | Pengguna mengisi kata kunci pencarian |
| Preconditions | Pengguna telah login |
| Main Flow | Masukkan kata kunci → Sistem menampilkan hasil → Pengguna memilih buku |
| Alternate Flow | Tidak ada hasil → Sistem menampilkan status "Buku tidak ditemukan" |
| Postconditions | Detail buku dapat dibuka |

---

## UC-03 Borrow Book

| Item | Description |
|------|-------------|
| Actor | Member |
| Goal | Meminjam buku yang tersedia |
| Trigger | Pengguna menekan tombol "Pinjam" |
| Preconditions | Buku tersedia dan anggota memenuhi syarat peminjaman |
| Main Flow | Pilih buku → Konfirmasi → Sistem membuat transaksi → Status buku diperbarui |
| Alternate Flow | Stok habis atau kuota pinjam penuh → Permintaan ditolak dengan alasan |
| Postconditions | Transaksi peminjaman tercatat dan dapat dilihat pada riwayat |

---

## UC-04 Manage Books

| Item | Description |
|------|-------------|
| Actor | Librarian |
| Goal | Menambah, mengubah, atau menghapus data buku |
| Trigger | Admin membuka modul Buku |
| Preconditions | Admin telah login |
| Main Flow | Pilih aksi CRUD → Isi data → Simpan → Sistem memperbarui database |
| Alternate Flow | Data tidak valid → Sistem menampilkan pesan validasi |
| Postconditions | Data buku tersimpan dan langsung tersedia di katalog |

---

## Ringkasan Bagian 1

Bagian ini telah mendefinisikan:

- Stakeholder utama dan pendukung.
- Target pengguna aplikasi.
- Persona lengkap untuk Member dan Librarian.
- Tujuan serta pain points masing-masing pengguna.
- User journey dan workflow operasional.
- Representasi Use Case Diagram.
- Empat use case inti sebagai dasar analisis kebutuhan.

Bagian berikutnya akan berisi **User Stories** secara rinci untuk setiap peran, dimulai dari **Member** dengan prioritas, acceptance criteria, dan referensi backlog pengembangan.