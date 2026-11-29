# Changelog

Seluruh perubahan penting pada proyek SkyCast dicatat di file ini.

Format mengikuti [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) dan penomoran versi mengikuti [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added
- Dokumentasi "PRD + UX Skill":
  - `README.md` berisi PRD SkyCast v1.0.
  - `UX-SPEC.md`, `DESIGN-SYSTEM.md`, `INTERACTION-SPEC.md`, `ACCEPTANCE-CRITERIA.md`.
  - `AGENTS.md` untuk AI coding agent (menggantikan AGENTS.md bawaan Expo, aturan Expo dipertahankan).
  - `CHANGELOG.md`.

### Planned
- Deployment web dan pencatatan URL pada README.
- FR-14: keterangan rentang waktu dan arti grafik per jam.
- FR-15: nilai suhu dapat dibaca pada grafik per jam.
- Pengujian terhadap ACCEPTANCE-CRITERIA dan pelaporan hasilnya.
- Wawancara pengguna tambahan (U2 sampai U5).

### Known Issues
- Kode cuaca WMO yang tidak dikenal ditampilkan sebagai "Overcast".
- Belum ada pengujian otomatis.
- Beberapa warna teks sekunder memiliki kontras rendah.
- Label aksesibilitas baru tersedia pada SearchBar.

## [1.0.0] - 2026-11-29

Purwarupa pertama SkyCast (commit awal repositori).

### Added
- Header dengan judul, subjudul, dan pencarian kota (debounce 400 ms, minimal 2 karakter, hingga 6 hasil).
- Tombol lokasi perangkat dengan reverse geocoding Nominatim.
- Kartu cuaca utama: lokasi, suhu, kondisi, H/L, tanggal, kelembapan, angin, suhu terasa, indeks UV.
- Grafik suhu per jam (24 jam, spline monoton, label tiap 4 jam) dengan `react-native-svg`.
- Kartu prakiraan 7 hari.
- Kartu Sun & Moon dengan jam terbit, jam terbenam, dan progres matahari.
- Pemetaan kode cuaca WMO ke teks dan ikon.
- Skeleton loading, kartu error dengan tombol "Try Again", banner error lokasi, dan pesan kota tidak ditemukan.
- Layout responsif: 2 kolom pada lebar ≥ 900 px, 1 kolom di bawahnya, mode compact di bawah 600 px.
- Design tokens pada `constants/theme.ts` dan font Inter.
- Konfigurasi Expo untuk web, Android, dan iOS.

## [0.1.0] - 2026-09-28

### Research
- Worksheet 5 (User Interview) tahap Empathize: wawancara U1 terhadap pengguna Google Weather. Temuan: tab detail cuaca dianggap kompleks bagi pengguna awam dan interval waktu grafik belum dijelaskan.

[Unreleased]: #
[1.0.0]: #
[0.1.0]: #
