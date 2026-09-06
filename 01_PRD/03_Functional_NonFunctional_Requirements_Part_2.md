# 03_Functional_NonFunctional_Requirements.md

# Part 2 — Non-Functional Requirements (NFR)

**Product:** Library Management System (LMS)

**Version:** 1.0

---

# 8. Non-Functional Requirements

## Overview

Non-Functional Requirements (NFR) mendefinisikan karakteristik kualitas sistem yang tidak berhubungan langsung dengan fitur bisnis, tetapi sangat penting untuk memastikan sistem berjalan dengan aman, cepat, stabil, mudah dipelihara, dan dapat dikembangkan di masa depan.

---

# NFR-01 Performance Requirements

## Objective

Sistem harus memberikan respons yang cepat dan konsisten dalam kondisi operasional normal.

### Performance Targets

| Operation | Target Response Time |
|-----------|---------------------:|
| Login | ≤ 2 detik |
| Dashboard Load | ≤ 2 detik |
| Book Search | ≤ 1 detik |
| Book Detail | ≤ 1 detik |
| Create Borrow Transaction | ≤ 2 detik |
| Return Transaction | ≤ 2 detik |
| Generate Report | ≤ 30 detik |
| Export PDF/Excel | ≤ 60 detik |

### Concurrent Users

Target minimal:

- 100 pengguna aktif secara bersamaan.
- Tetap responsif tanpa penurunan performa yang signifikan.

---

# NFR-02 Availability

## Objective

Sistem harus tersedia selama jam operasional perpustakaan.

### Target

| Metric | Target |
|--------|--------|
| Availability | ≥ 99% |
| Planned Maintenance | Di luar jam operasional |
| Automatic Restart | Ya |

---

# NFR-03 Reliability

## Objective

Sistem mampu menjaga konsistensi data meskipun terjadi kesalahan atau gangguan.

### Requirements

- Menggunakan transaksi database (ACID).
- Rollback otomatis jika proses gagal.
- Tidak boleh terjadi data ganda akibat permintaan yang sama.
- Integritas foreign key harus terjaga.

---

# NFR-04 Scalability

## Objective

Arsitektur sistem harus dapat berkembang seiring bertambahnya pengguna dan data.

### Target

Mendukung pertumbuhan hingga:

- 100.000 data buku.
- 50.000 anggota.
- 1.000.000 transaksi.
- Penambahan modul baru tanpa perubahan besar pada arsitektur.

### Recommendations

- Struktur modular.
- Service Layer.
- Repository Pattern.
- REST API yang konsisten.

---

# NFR-05 Security Requirements

## Authentication

- Password di-hash menggunakan **bcrypt**.
- JWT digunakan sebagai access token.
- Token memiliki masa berlaku yang dapat dikonfigurasi.
- Logout menghapus token dari sisi klien.

## Authorization

- Role-Based Access Control (RBAC).
- Validasi role pada setiap endpoint.
- Endpoint sensitif tidak boleh dapat diakses tanpa autentikasi.

## Password Policy

| Rule | Value |
|------|-------|
| Minimum Length | 8 karakter |
| Uppercase | Wajib |
| Lowercase | Wajib |
| Number | Wajib |
| Special Character | Disarankan |

## Session

- Session timeout dapat dikonfigurasi (default 30 menit).
- Token tidak boleh digunakan setelah logout.
- Refresh token dapat dipertimbangkan untuk versi berikutnya.

---

# NFR-06 Data Integrity

## Requirements

- Primary Key pada setiap tabel.
- Foreign Key diaktifkan.
- Constraint untuk data unik.
- Constraint NOT NULL pada field wajib.
- Validasi dilakukan di backend sebelum penyimpanan.

---

# NFR-07 Backup & Recovery

## Backup

| Type | Frequency |
|------|-----------|
| Database Backup | Harian |
| Full Backup | Mingguan |
| Manual Backup | Kapan saja oleh Admin |

### Backup Storage

- Folder lokal server.
- Lokasi eksternal (opsional pada versi mendatang).

### Recovery

- Restore dari file backup tervalidasi.
- Konfirmasi sebelum proses restore.
- Seluruh aktivitas restore dicatat pada audit log.

---

# NFR-08 Logging

## System Log

Sistem harus mencatat:

- Startup aplikasi.
- Shutdown aplikasi.
- Error aplikasi.
- Error database.
- Warning.
- Informasi operasional.

## Audit Log

Sistem harus mencatat:

- Login.
- Logout.
- Tambah/Ubah/Hapus Buku.
- Tambah/Ubah/Hapus Member.
- Peminjaman.
- Pengembalian.
- Perubahan pengaturan.

Log minimal menyimpan:

- Waktu.
- Pengguna.
- Aksi.
- Objek.
- Hasil (Success/Failed).

---

# NFR-09 Monitoring

## Monitoring Metrics

- CPU Usage.
- Memory Usage.
- Disk Usage.
- API Response Time.
- Database Connection.
- Error Rate.

Target:

- Error Rate < 1%.
- API Response Time sesuai target performa.

---

# NFR-10 Compatibility

## Browser Support

| Browser | Version |
|----------|---------|
| Chrome | 2 versi terbaru |
| Microsoft Edge | 2 versi terbaru |
| Firefox | 2 versi terbaru |
| Safari | 2 versi terbaru |

## Device Support

- Desktop.
- Laptop.
- Tablet.
- Mobile Browser (Responsive).

---

# NFR-11 Accessibility

Target mengikuti prinsip dasar **WCAG 2.1 Level AA**.

### Requirements

- Navigasi menggunakan keyboard.
- Kontras warna memenuhi standar aksesibilitas.
- Label form jelas.
- Fokus elemen terlihat.
- Pesan kesalahan mudah dipahami.
- Gambar informatif memiliki teks alternatif (alt text).

---

# NFR-12 Usability

## Objective

Antarmuka harus mudah dipelajari oleh pengguna baru.

### Requirements

- Navigasi konsisten.
- Ikon mudah dipahami.
- Maksimal tiga klik untuk mencapai fitur utama.
- Form memiliki validasi langsung (client-side) bila memungkinkan.
- Pesan sukses dan gagal mudah dipahami.

---

# NFR-13 Maintainability

Sistem harus mudah dipelihara dan dikembangkan.

### Coding Practices

- Struktur proyek modular.
- Penamaan file konsisten.
- Dokumentasi API tersedia.
- Komentar hanya pada logika kompleks.
- Mengikuti standar linting dan formatting.

---

# NFR-14 Extensibility

Sistem harus memungkinkan penambahan fitur baru tanpa perubahan besar.

Contoh fitur masa depan:

- Barcode Scanner.
- QR Code.
- RFID.
- Mobile App.
- Multi Branch.
- AI Recommendation.
- Email Notification.

---

# NFR-15 Data Retention

| Data | Retention Period |
|------|------------------|
| Audit Log | 2 tahun |
| Borrow History | Permanen |
| Return History | Permanen |
| System Log | 90 hari |
| Backup Harian | 30 hari |
| Backup Mingguan | 6 bulan |

---

# NFR-16 API Standards

Seluruh REST API harus memenuhi standar berikut:

- JSON sebagai format pertukaran data.
- HTTPS pada lingkungan produksi.
- Status code HTTP sesuai RFC.
- Penamaan endpoint konsisten.
- Pagination untuk data besar.
- Filtering dan sorting menggunakan query parameter.

---

# NFR-17 Error Handling

## Standard Error Response

Contoh struktur respons:

```json
{
  "success": false,
  "message": "Book not found",
  "errorCode": "BOOK_NOT_FOUND"
}
```

### HTTP Status Code

| Code | Description |
|------|-------------|
| 200 | OK |
| 201 | Created |
| 204 | No Content |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 409 | Conflict |
| 422 | Validation Error |
| 500 | Internal Server Error |

---

# NFR-18 Localization

Versi 1.0:

- Bahasa Indonesia.

Versi mendatang:

- English.
- Multi-language.

---

# NFR-19 Time & Date

### Time Zone

- Asia/Jakarta (default).
- Dapat dikonfigurasi.

### Date Format

- DD-MM-YYYY (UI).
- ISO 8601 untuk komunikasi API.

---

# NFR-20 Quality Attributes Summary

| Attribute | Target |
|-----------|--------|
| Performance | Tinggi |
| Security | Tinggi |
| Reliability | Tinggi |
| Availability | ≥ 99% |
| Maintainability | Tinggi |
| Scalability | Tinggi |
| Accessibility | WCAG 2.1 AA |
| Compatibility | Browser modern |
| Extensibility | Modular |
| Portability | Linux & Windows |

---

# NFR Traceability Matrix

| NFR ID | Category | Related Modules |
|--------|----------|-----------------|
| NFR-01 | Performance | Semua Modul |
| NFR-02 | Availability | Infrastruktur |
| NFR-03 | Reliability | Database & API |
| NFR-04 | Scalability | Backend |
| NFR-05 | Security | Authentication & Authorization |
| NFR-06 | Data Integrity | Database |
| NFR-07 | Backup & Recovery | Database |
| NFR-08 | Logging | Semua Modul |
| NFR-09 | Monitoring | Backend |
| NFR-10 | Compatibility | Frontend |
| NFR-11 | Accessibility | Frontend |
| NFR-12 | Usability | Frontend |
| NFR-13 | Maintainability | Source Code |
| NFR-14 | Extensibility | Arsitektur |
| NFR-15 | Data Retention | Database |
| NFR-16 | API Standards | Backend |
| NFR-17 | Error Handling | Backend |
| NFR-18 | Localization | Frontend |
| NFR-19 | Time & Date | Backend & Frontend |
| NFR-20 | Quality Attributes | Keseluruhan Sistem |

---

# End of Part 2

Pada **Part 3**, dokumen akan membahas spesifikasi implementasi yang lebih teknis, meliputi:

- Validation Rules Matrix.
- Business Rule Enforcement.
- Error Handling Matrix.
- Permission Matrix per Modul dan Aksi (Create, Read, Update, Delete).
- Workflow Validation.
- Functional Requirement Traceability Matrix (FRTM).
- Requirement Prioritization (MoSCoW).
- Acceptance Checklist untuk Developer dan QA.