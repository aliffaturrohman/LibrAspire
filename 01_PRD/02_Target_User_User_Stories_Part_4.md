# 02_Target_User_User_Stories.md

# Part 4 — Acceptance Criteria Matrix, Business Rules, Definition of Ready & Definition of Done

**Product:** Library Management System (LMS)  
**Version:** 1.0  
**Related Document:** 01_App_Overview_Objectives.md

---

# 13. Acceptance Criteria Matrix

Dokumen ini merangkum seluruh **65 User Stories** beserta kriteria penerimaannya agar setiap fitur memiliki standar implementasi yang jelas bagi Product Owner, Developer, QA Engineer, dan UI/UX Designer.

## Legend

| Status | Description |
|---------|-------------|
| AC | Acceptance Criteria |
| FR | Functional Requirement |
| NFR | Non Functional Requirement |
| QA | Test Scenario |

---

## Epic A — Authentication

| Story ID | Story | Acceptance Criteria |
|-----------|-------|--------------------|
| US-001 | Member Login | Login berhasil menggunakan email/ID dan password valid, JWT dibuat, diarahkan ke Dashboard Member |
| US-002 | Member Logout | Session dihapus, JWT invalid, kembali ke Login |
| US-003 | Forgot Password | Link/token reset password valid dan memiliki masa berlaku |
| US-031 | Admin Login | Login berhasil dan diarahkan ke Dashboard Admin |
| US-032 | Admin Logout | Session dihapus dan audit log tercatat |
| US-033 | Role Authorization | Endpoint diverifikasi menggunakan RBAC, akses tidak sah menghasilkan HTTP 403 |

---

## Epic B — Dashboard

| Story ID | Acceptance Criteria |
|-----------|--------------------|
| US-004 | Dashboard member menampilkan statistik pribadi dan aktivitas terbaru |
| US-005 | Notifikasi tampil untuk peminjaman, pengembalian, dan jatuh tempo |
| US-034 | Dashboard admin menampilkan KPI operasional perpustakaan |
| US-035 | Aktivitas terbaru ditampilkan secara kronologis |

---

## Epic C — Book Management

| Story ID | Acceptance Criteria |
|-----------|--------------------|
| US-006 | Daftar buku dapat ditampilkan dengan pagination |
| US-007 | Pencarian mendukung judul, ISBN, penulis, kategori |
| US-008 | Filter dapat digabungkan |
| US-009 | Sorting berjalan sesuai pilihan |
| US-010 | Detail buku lengkap ditampilkan |
| US-036 | Admin dapat menambahkan buku baru |
| US-037 | Admin dapat mengubah data buku |
| US-038 | Buku yang sedang dipinjam tidak dapat dihapus |
| US-039 | Daftar buku dapat dicari, difilter, dan diurutkan |
| US-040 | Upload cover tervalidasi |
| US-041 | Import buku memvalidasi seluruh data |

---

## Epic D — Borrowing

| Story ID | Acceptance Criteria |
|-----------|--------------------|
| US-011 | Peminjaman berhasil jika seluruh syarat terpenuhi |
| US-012 | Sistem menolak peminjaman yang melanggar aturan |
| US-013 | Status peminjaman selalu diperbarui |
| US-014 | Perpanjangan mengikuti kebijakan perpustakaan |
| US-015 | Pengembalian memperbarui dashboard dan riwayat |
| US-052 | Admin dapat membuat transaksi peminjaman |
| US-053 | Admin dapat menyetujui atau menolak permintaan |
| US-054 | Admin dapat memperpanjang masa pinjam |

---

## Epic E — Return

| Story ID | Acceptance Criteria |
|-----------|--------------------|
| US-055 | Pengembalian memperbarui stok dan transaksi |
| US-056 | Sistem menghitung keterlambatan secara otomatis |
| US-057 | Buku hilang/rusak memiliki status khusus |

---

## Epic F — Reports

| Story ID | Acceptance Criteria |
|-----------|--------------------|
| US-058 | Laporan dapat dibuat berdasarkan periode |
| US-059 | Laporan dapat diekspor ke PDF/Excel/CSV |
| US-060 | Statistik divisualisasikan dalam grafik |

---

# 14. Business Rules

Business Rules mendefinisikan aturan operasional perpustakaan yang harus dipatuhi oleh sistem.

---

## 14.1 Authentication Rules

### BR-001

Semua pengguna wajib login menggunakan akun yang aktif.

---

### BR-002

Password disimpan menggunakan algoritma hashing (misalnya bcrypt).

---

### BR-003

Session pengguna berakhir otomatis setelah periode tidak aktif sesuai konfigurasi (misalnya 30 menit).

---

### BR-004

JWT hanya berlaku selama masa aktif token yang ditentukan.

---

## 14.2 Member Rules

### BR-005

Setiap anggota memiliki **Nomor Anggota** yang unik.

---

### BR-006

Email anggota harus unik.

---

### BR-007

Anggota dengan status **Suspended** atau **Inactive** tidak dapat melakukan peminjaman baru.

---

## 14.3 Book Rules

### BR-008

Setiap buku memiliki **Book ID** sebagai identitas utama.

---

### BR-009

ISBN harus unik apabila tersedia.

---

### BR-010

Jumlah eksemplar tidak boleh bernilai negatif.

---

### BR-011

Status buku:

- Available
- Borrowed
- Reserved (Future)
- Lost
- Damaged
- Archived

---

## 14.4 Borrowing Rules

### BR-012

Member hanya dapat meminjam buku apabila:

- Akun aktif.
- Tidak melebihi batas peminjaman.
- Buku tersedia.

---

### BR-013

Satu eksemplar buku hanya dapat dipinjam oleh satu anggota pada waktu yang sama.

---

### BR-014

Tanggal jatuh tempo dihitung berdasarkan konfigurasi lama peminjaman.

---

### BR-015

Perpanjangan hanya dapat dilakukan jika:

- Belum melewati jatuh tempo.
- Belum pernah diperpanjang.
- Buku tidak sedang dipesan pengguna lain (fitur reservasi di masa depan).

---

## 14.5 Return Rules

### BR-016

Pengembalian harus:

- Mengubah status transaksi menjadi **Returned**.
- Menambah stok buku.
- Menyimpan tanggal kembali aktual.

---

### BR-017

Jika terlambat, sistem menghitung jumlah hari keterlambatan dan denda (jika fitur denda diaktifkan).

---

## 14.6 Reporting Rules

### BR-018

Laporan hanya dapat diakses oleh Librarian atau Super Admin.

---

### BR-019

Semua laporan menggunakan data transaksi yang telah tersimpan dan tervalidasi.

---

## 14.7 Audit Rules

### BR-020

Aktivitas berikut wajib dicatat pada Audit Log:

- Login
- Logout
- Tambah/Ubah/Hapus Buku
- Tambah/Ubah/Hapus Member
- Peminjaman
- Pengembalian
- Perubahan Pengaturan

---

# 15. Validation Rules

## Member Validation

| Field | Validation |
|--------|------------|
| Name | Wajib diisi, maksimal 100 karakter |
| Email | Format email valid dan unik |
| Phone | Hanya angka, maksimal 20 digit |
| Address | Maksimal 255 karakter |

---

## Book Validation

| Field | Validation |
|--------|------------|
| ISBN | Unik (jika diisi) |
| Title | Wajib diisi |
| Author | Wajib dipilih |
| Category | Wajib dipilih |
| Stock | Bilangan bulat ≥ 0 |
| Publish Year | Tidak boleh melebihi tahun berjalan |

---

## Borrow Validation

- Buku tersedia.
- Anggota aktif.
- Kuota peminjaman belum penuh.
- Tidak ada transaksi aktif untuk eksemplar yang sama.

---

# 16. Definition of Ready (DoR)

Sebuah User Story dinyatakan **Ready** apabila memenuhi seluruh persyaratan berikut.

| Requirement | Status |
|-------------|--------|
| User Story ditulis dengan format Agile | ✅ |
| Tujuan bisnis jelas | ✅ |
| Acceptance Criteria tersedia | ✅ |
| Desain UI tersedia (jika diperlukan) | ✅ |
| Ketergantungan telah diidentifikasi | ✅ |
| Risiko telah dianalisis | ✅ |
| Prioritas ditentukan | ✅ |
| Estimasi Story Point disepakati | ✅ |

---

## Checklist DoR

- [ ] User Story lengkap.
- [ ] Acceptance Criteria jelas.
- [ ] Tidak ambigu.
- [ ] Memiliki estimasi.
- [ ] Tidak bergantung pada pekerjaan yang belum selesai.
- [ ] Siap dikerjakan dalam satu sprint.

---

# 17. Definition of Done (DoD)

Sebuah User Story dinyatakan **Done** apabila memenuhi seluruh kriteria berikut.

| Requirement | Status |
|-------------|--------|
| Coding selesai | ✅ |
| Code Review selesai | ✅ |
| Unit Test lulus | ✅ |
| Integration Test lulus | ✅ |
| QA Test lulus | ✅ |
| Tidak ada bug kritis | ✅ |
| Dokumentasi diperbarui | ✅ |
| Siap dirilis | ✅ |

---

## Checklist DoD

- [ ] Implementasi sesuai PRD.
- [ ] Acceptance Criteria terpenuhi.
- [ ] Tidak ada error pada browser yang didukung.
- [ ] Respons API sesuai spesifikasi.
- [ ] Audit log berjalan (jika relevan).
- [ ] Performa sesuai target NFR.
- [ ] Seluruh pengujian berhasil.

---

# 18. Product Backlog Mapping

| Epic | Feature | User Stories |
|------|---------|-------------|
| Authentication | Login & Session | US-001 – US-003, US-031 – US-033 |
| Dashboard | Dashboard Member & Admin | US-004, US-005, US-034, US-035 |
| Book Catalog | Katalog Buku | US-006 – US-010 |
| Book Management | CRUD Buku | US-036 – US-041 |
| Category | CRUD Kategori | US-042 – US-044 |
| Author | CRUD Penulis | US-045 |
| Publisher | CRUD Penerbit | US-046 |
| Shelf | CRUD Rak | US-047 |
| Member | CRUD Anggota | US-048 – US-051 |
| Borrowing | Peminjaman | US-011 – US-014, US-052 – US-054 |
| Return | Pengembalian | US-015, US-055 – US-057 |
| Reports | Statistik & Laporan | US-058 – US-060 |
| Administration | Pengaturan & Audit | US-061 – US-065 |

---

# 19. Suggested Sprint Planning

## Sprint 1 — Foundation

- Authentication
- Authorization
- Dashboard dasar
- Struktur database
- Layout aplikasi

---

## Sprint 2 — Book Management

- CRUD Buku
- Kategori
- Penulis
- Penerbit
- Rak

---

## Sprint 3 — Member Management

- CRUD Member
- Profil
- Dashboard Member
- Riwayat

---

## Sprint 4 — Borrow & Return

- Peminjaman
- Pengembalian
- Perpanjangan
- Validasi

---

## Sprint 5 — Reports & Analytics

- Dashboard statistik
- Laporan
- Export PDF/Excel
- Grafik

---

## Sprint 6 — Hardening & Release

- Audit Log
- Optimasi performa
- Pengujian keamanan
- Bug fixing
- Dokumentasi
- Persiapan rilis

---

# 20. Conclusion

Dengan selesainya dokumen **Target User & User Stories**, kebutuhan pengguna untuk **Member** dan **Librarian** telah terdokumentasi secara komprehensif. Dokumen ini mencakup:

- **2 Persona utama** (Member dan Librarian).
- **65 User Stories** dengan format Agile.
- **Acceptance Criteria** sebagai acuan implementasi dan pengujian.
- **20 Business Rules** yang mengatur proses bisnis inti.
- **Validation Rules** untuk menjaga kualitas data.
- **Definition of Ready (DoR)** dan **Definition of Done (DoD)**.
- **Product Backlog Mapping** yang menghubungkan Epic, Feature, dan User Story.
- **Rekomendasi Sprint Planning** untuk pengembangan bertahap.

Dokumen ini menjadi acuan utama bagi Product Owner, UI/UX Designer, Developer, dan QA Engineer sebelum memasuki tahap implementasi teknis pada dokumen berikutnya, yaitu **03_Functional_NonFunctional_Requirements.md**.