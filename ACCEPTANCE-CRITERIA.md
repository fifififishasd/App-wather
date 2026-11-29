# ACCEPTANCE CRITERIA

## Produk: SkyCast, aplikasi cuaca

**Versi:** 1.0
**Status:** Draft
**Referensi:** README.md (PRD) v1.0, UX-SPEC.md, DESIGN-SYSTEM.md, INTERACTION-SPEC.md

## Cara Membaca

- **Status pengujian** memakai: `Pass`, `Fail`, `Blocked`, `Not Tested`.
- Status `Pass` hanya boleh diisi bersama bukti (tangkapan layar, log, atau catatan uji) pada kolom *Bukti*.
- Kolom *Tinjauan kode* menyatakan apakah perilaku tampak didukung oleh source code v1.0.0. Ini **bukan** hasil uji.
- Prioritas: **Must** atau **Should** (mengikuti PRD).
- Saat dokumen ini ditulis, aplikasi belum dijalankan dan belum diuji; seluruh status awal adalah `Not Tested` atau `Blocked`.

# 1. Functional

| ID | Prioritas | Given | When | Then | Terkait | Tinjauan kode | Status | Bukti |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AC-01 | Must | Internet aktif | Aplikasi dibuka | Cuaca London, United Kingdom tampil pada semua kartu | FR-01 | Didukung | Not Tested | |
| AC-02 | Must | Aplikasi terbuka | Pengguna mengetik "Mal" lalu menunggu 400 ms | Dropdown menampilkan hasil kota (maks. 6) | FR-02, FR-03 | Didukung | Not Tested | |
| AC-03 | Must | Aplikasi terbuka | Pengguna mengetik 1 karakter | Tidak ada pencarian dan dropdown tidak tampil | FR-02 | Didukung | Not Tested | |
| AC-04 | Must | Dropdown menampilkan hasil | Pengguna menekan satu kota | Skeleton tampil, lalu semua kartu menampilkan kota itu; input dikosongkan | FR-03 | Didukung | Not Tested | |
| AC-05 | Must | Aplikasi terbuka | Pengguna mengetik kota yang tidak ada (misal "zzzzqq") | Muncul `No city found for "zzzzqq"` | FR-13 | Didukung | Not Tested | |
| AC-06 | Must | Internet terputus | Pengguna mencari kota | Muncul "Search failed. Check your connection." | FR-02 | Didukung | Not Tested | |
| AC-07 | Must | Izin lokasi diberikan | Pengguna menekan ikon lokasi | Ikon menjadi spinner, lalu cuaca lokasi perangkat tampil dengan nama lokasi | FR-04 | Didukung | Not Tested | |
| AC-08 | Must | Izin lokasi ditolak | Pengguna menekan ikon lokasi | Banner error muncul; data cuaca sebelumnya tetap tampil | FR-04 | Didukung | Not Tested | |
| AC-09 | Must | Banner error tampil | Pengguna menekan banner atau memilih kota | Banner hilang | FR-04 | Didukung | Not Tested | |
| AC-10 | Must | Data berhasil dimuat | Halaman ditampilkan | Kartu utama menampilkan lokasi, suhu, kondisi, H, L, tanggal, ikon | FR-05 | Didukung | Not Tested | |
| AC-11 | Must | Data berhasil dimuat | Halaman ditampilkan | Empat statistik tampil: HUMIDITY (%), WIND (km/h), FEELS LIKE (°), UV INDEX | FR-06 | Didukung | Not Tested | |
| AC-12 | Must | Data berhasil dimuat | Halaman ditampilkan | Grafik per jam menampilkan 24 titik dan label 00:00, 04:00, 08:00, 12:00, 16:00, 20:00 | FR-07 | Didukung | Not Tested | |
| AC-13 | Must | Data berhasil dimuat | Halaman ditampilkan | 7 baris prakiraan; baris pertama berlabel "Today" | FR-08 | Didukung | Not Tested | |
| AC-14 | Must | Data berhasil dimuat | Halaman ditampilkan | Jam terbit, jam terbenam, dan bilah progres tampil | FR-09 | Didukung | Not Tested | |
| AC-15 | Must | Waktu sekarang sebelum terbit | Kartu Sun & Moon tampil | Progres 0% | FR-09 | Didukung | Not Tested | |
| AC-16 | Must | Waktu sekarang setelah terbenam | Kartu Sun & Moon tampil | Progres 100% | FR-09 | Didukung | Not Tested | |
| AC-17 | Must | Respons API berisi kode WMO yang dikenal (misal 53) | Prakiraan harian tampil | Teks "Moderate drizzle" dan ikon drizzle | FR-10 | Didukung | Not Tested | |
| AC-18 | Must | Respons API berisi kode WMO tidak dikenal | Prakiraan tampil | Tidak menampilkan "Overcast" secara menyesatkan | FR-10 | Tidak didukung (known issue) | Not Tested | |
| AC-19 | Should | Data berhasil dimuat | Pengguna melihat grafik per jam | Ada keterangan teks rentang waktu grafik | FR-14 | Belum ada | Blocked | |
| AC-20 | Should | Data berhasil dimuat | Pengguna menyentuh atau mengarahkan kursor ke grafik | Nilai suhu pada jam tersebut terbaca | FR-15 | Belum ada | Blocked | |

# 2. State dan Error

| ID | Prioritas | Given | When | Then | Terkait | Tinjauan kode | Status | Bukti |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AC-21 | Must | Aplikasi memuat data | Request sedang berjalan | Skeleton tampil | FR-11 | Didukung | Not Tested | |
| AC-22 | Must | Internet terputus | Aplikasi memuat cuaca | Kartu error "Could not load weather" dan tombol "Try Again" | FR-12 | Didukung | Not Tested | |
| AC-23 | Must | Kartu error tampil dan internet kembali | Pengguna menekan "Try Again" | Skeleton, lalu data tampil | FR-12 | Didukung | Not Tested | |
| AC-24 | Must | Pengguna berganti kota dengan cepat dua kali | Request pertama belum selesai | Hanya data kota terakhir yang tampil | NFR-01 | Didukung (AbortController) | Not Tested | |

# 3. Responsive

| ID | Prioritas | Given | When | Then | Terkait | Tinjauan kode | Status | Bukti |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AC-25 | Must | Lebar ≥ 900 px | Halaman dibuka | Dua kolom: kiri kartu utama + per jam; kanan 7 hari + Sun & Moon | NFR-03 | Didukung | Not Tested | |
| AC-26 | Must | Lebar < 900 px | Halaman dibuka | Satu kolom dengan urutan kartu utama, per jam, 7 hari, Sun & Moon | NFR-03 | Didukung | Not Tested | |
| AC-27 | Must | Lebar 360 px | Halaman dibuka | Tidak ada horizontal overflow dan tidak ada elemen terpotong | NFR-03 | Belum diverifikasi | Not Tested | |
| AC-28 | Must | Ukuran jendela diubah | Melewati 900 px | Tata letak berubah tanpa memuat ulang data | NFR-03 | Didukung | Not Tested | |

# 4. Accessibility

| ID | Prioritas | Given | When | Then | Terkait | Tinjauan kode | Status | Bukti |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AC-29 | Must | Halaman dibuka | Kontrol ikon pada SearchBar diperiksa | Memiliki label: "Search city", "Clear search", "Use current location" | NFR-05 | Didukung | Not Tested | |
| AC-30 | Must | Halaman dibuka | Teks informasi diperiksa dengan alat kontras | Teks informasi memenuhi kontras WCAG AA (4,5 : 1) | NFR-05 | Sebagian (mutedText kurang) | Not Tested | |
| AC-31 | Should | Halaman dibuka | Pengguna menavigasi dengan keyboard | Seluruh kontrol dapat dijangkau dengan fokus terlihat | NFR-05 | Belum diverifikasi | Not Tested | |

# 5. Deployment

| ID | Prioritas | Given | When | Then | Terkait | Tinjauan kode | Status | Bukti |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AC-32 | Must | `npx expo export -p web` dijalankan | Build selesai | Folder `dist/` terbentuk tanpa error | Deliverable 2 | Belum diverifikasi | Not Tested | |
| AC-33 | Must | `dist/` di-deploy ke hosting statis | URL dibuka dari perangkat lain | Aplikasi tampil dan memuat data cuaca | Deliverable 2 | Belum ada URL | Blocked | |
| AC-34 | Must | `npx tsc --noEmit` dijalankan | Pemeriksaan selesai | Tidak ada error tipe | Kualitas kode | Belum diverifikasi | Not Tested | |

# 6. Ringkasan Status

Perbarui tabel ini setiap kali pengujian dijalankan.

| Status | Jumlah |
| --- | --- |
| Pass | 0 |
| Fail | 0 |
| Blocked | 3 (AC-19, AC-20, AC-33) |
| Not Tested | 31 |
| **Total** | **34** |

# 7. Catatan Pengujian

- Uji fungsional dilakukan pada peramban desktop dan HP (lebar 360 px dan 768 px).
- Uji lokasi dilakukan dengan izin diberikan dan ditolak.
- Uji error dilakukan dengan memutus jaringan.
- Pengujian pengguna (SUS dan tugas dasar) dilakukan terpisah pada tahap Test Design Thinking, dengan target pada README bagian 4.

**End of ACCEPTANCE-CRITERIA v1.0**
