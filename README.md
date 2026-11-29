# SkyCast

**Precise weather for your day.**

Aplikasi cuaca berbasis React Native (Expo) yang berjalan di web, Android, dan iOS dari satu codebase. SkyCast adalah purwarupa (prototype) hasil penelitian tugas akhir *"Perancangan User Interface Aplikasi Google Weather dengan Metode Design Thinking"*.

| | |
| --- | --- |
| **Versi** | 1.0.0 (lihat [CHANGELOG.md](CHANGELOG.md)) |
| **Status** | Draft, dalam pengembangan |
| **Penulis** | M Afif Maulana Susanto (NIM 202110370311473), Informatika, Universitas Muhammadiyah Malang |
| **Deployment** | `TODO: isi URL setelah deploy` |
| **Repo "PRD Only"** | `TODO: isi URL repositori PRD Only` |
| **Repo "PRD + UX Skill" (repo ini)** | `TODO: isi URL repositori ini` |

## Dokumentasi Proyek

Dokumen berikut adalah sumber kebenaran pengembangan. Urutan baca: PRD (README ini), UX-SPEC, DESIGN-SYSTEM, INTERACTION-SPEC, ACCEPTANCE-CRITERIA.

| Dokumen | Isi |
| --- | --- |
| [README.md](README.md) | PRD: kebutuhan produk, ruang lingkup, persyaratan |
| [UX-SPEC.md](UX-SPEC.md) | Struktur informasi, halaman, alur pengguna |
| [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md) | Warna, tipografi, layout, komponen |
| [INTERACTION-SPEC.md](INTERACTION-SPEC.md) | Perilaku interaksi, state, pesan error |
| [ACCEPTANCE-CRITERIA.md](ACCEPTANCE-CRITERIA.md) | Kriteria penerimaan dan status pengujian |
| [AGENTS.md](AGENTS.md) | Instruksi untuk AI coding agent |
| [CHANGELOG.md](CHANGELOG.md) | Riwayat perubahan |

## Menjalankan Aplikasi

Prasyarat: Node.js LTS dan npm.

```bash
npm install
npx expo start --web     # web
npx expo start           # Expo (Android/iOS lewat Expo Go atau development build)
npx tsc --noEmit         # cek tipe
```

## Build dan Deployment (Web)

```bash
npx expo export -p web   # hasil statis ada di folder dist/
```

Unggah isi `dist/` ke layanan hosting statis (Vercel, Netlify, atau GitHub Pages). Contoh Vercel: *Build Command* `npx expo export -p web`, *Output Directory* `dist`. Setelah deploy, isi URL pada tabel di atas dan catat di [CHANGELOG.md](CHANGELOG.md).

## Struktur Proyek

```
App.tsx                  Komposisi layar, breakpoint responsif, state loading/error
components/              Header, SearchBar, CurrentWeatherCard, StatItem, HourlyChart,
                         DailyForecastCard, SunMoonCard, WeatherIcon, WeatherSkeleton
hooks/                   useWeather (+ useCitySearch), useGeolocation
services/api.ts          Pemanggilan API dan tipe data
utils/                   weatherCodes (kode WMO), formatters
constants/theme.ts       Design tokens
```

## Teknologi

Expo SDK 58, React Native 0.88, React 19, TypeScript, react-native-web, react-native-svg, lucide-react-native, @expo-google-fonts/inter, expo-location. Data dari Open-Meteo (Forecast dan Geocoding) dan Nominatim (nama lokasi dari koordinat).

---

# PRODUCT REQUIREMENTS DOCUMENT (PRD)

**Produk:** SkyCast, aplikasi cuaca
**Versi PRD:** 1.0
**Status:** Draft
**Jenis Produk:** Aplikasi cuaca lintas platform (web, Android, iOS)

## 1. Product Overview

### 1.1 Latar Belakang

Google Weather banyak dipakai karena terintegrasi dengan Google Search dan tampilannya ringan. Namun, penyajian informasi pada tab detail cuaca masih dapat ditingkatkan dari sisi kejelasan dan kemudahan pemahaman bagi pengguna awam.

Wawancara pengguna pada tahap Empathize (Worksheet 5, 28 September 2026) menemukan bahwa tab detail cuaca, khususnya Temperature, Precipitation, dan Wind, dianggap cukup kompleks bagi pengguna awam, dan interval waktu pada grafik prakiraan belum dijelaskan secara spesifik.

SkyCast dikembangkan sebagai purwarupa yang menyajikan kondisi cuaca saat ini, prakiraan per jam, prakiraan 7 hari, serta waktu matahari terbit dan terbenam dalam satu layar yang ringkas.

### 1.2 Product Vision

Menyediakan satu tampilan cuaca yang jelas dan mudah dipahami oleh pengguna awam, sehingga mereka dapat memutuskan kegiatan harian (misalnya membawa payung) tanpa membaca grafik yang rumit.

### 1.3 Target Pengguna

Mahasiswa dan pengguna umum (awam) yang memeriksa cuaca harian melalui peramban atau HP.

## 2. User Problem

Berdasarkan wawancara U1 (satu responden):

1. Tampilan detail cuaca pada Google Weather cukup kompleks bagi pengguna awam.
2. Istilah dan grafik pada tab Temperature, Precipitation, dan Wind sulit dipahami.
3. Interval waktu pada grafik prakiraan belum dijelaskan.

> "Meskipun bisa dibilang cukup sederhana, namun menurut saya itu sedikit kompleks untuk pengguna-pengguna umum atau awam lainnya." (U1)

**Catatan keterbatasan:** target wawancara adalah 3 sampai 5 pengguna, saat ini baru U1 yang terisi. Temuan di atas bersifat indikatif dan belum dapat digeneralisasi. Wawancara U2 sampai U5 perlu dilengkapi (lihat bagian 13).

### Problem Statement

Pengguna awam membutuhkan tampilan cuaca yang menyederhanakan informasi dan menjelaskan data grafik, agar dapat memahami prakiraan cuaca dengan cepat tanpa pengetahuan teknis.

## 3. User Persona

> Persona ini adalah hipotesis berdasarkan U1 dan perlu divalidasi pada wawancara berikutnya.

**Nama:** Rina
**Usia:** 21 tahun
**Pekerjaan:** Mahasiswa aktif

**Karakteristik**
- Mengecek cuaca setiap pagi sebelum berangkat kuliah.
- Menggunakan peramban di laptop dan HP.
- Bukan ahli meteorologi; hanya ingin tahu kondisi hari ini dan besok.

**Goals**
- Mengetahui kondisi cuaca saat ini dengan sekali lihat.
- Mengetahui prakiraan beberapa jam ke depan dan beberapa hari ke depan.
- Mencari cuaca kota lain dengan mudah.

**Pain Points**
- Istilah dan grafik detail terasa rumit.
- Tidak jelas grafik menampilkan rentang waktu apa.

## 4. Product Goals

1. Menampilkan informasi cuaca inti dalam satu layar tanpa berpindah tab.
2. Mengurangi beban kognitif lewat label jelas, satuan eksplisit, dan sumbu waktu yang terbaca.
3. Memungkinkan pencarian kota dan penggunaan lokasi perangkat dengan langkah minimal.
4. Memberikan pengalaman konsisten di desktop, tablet, dan HP.
5. Menjadi purwarupa untuk tahap Prototype dan Test pada Design Thinking.

### Success Metrics

| Indikator | Target Awal | Cara Ukur |
| --- | --- | --- |
| Skor System Usability Scale (SUS) | ≥ 68 | Kuesioner setelah user testing |
| Keberhasilan tugas dasar (cek suhu, cek besok, cari kota) | ≥ 90% | User testing |
| Waktu muat data cuaca | < 3 detik pada koneksi normal | Pengukuran manual |
| Responden dapat menyebut interval waktu grafik tanpa bantuan | ≥ 80% | Wawancara pasca-uji |

Catatan: target merupakan hipotesis awal dan perlu divalidasi melalui pengujian produk.

## 5. Functional Requirements

Kolom *Status* menunjukkan kondisi pada versi 1.0.0 berdasarkan tinjauan kode (belum diuji, lihat [ACCEPTANCE-CRITERIA.md](ACCEPTANCE-CRITERIA.md)).

| ID | Kebutuhan | Prioritas | Status |
| --- | --- | --- | --- |
| FR-01 | Menampilkan kota default (London, United Kingdom) saat aplikasi dibuka | Must | Diimplementasikan |
| FR-02 | Pencarian kota dengan debounce 400 ms, minimal 2 karakter | Must | Diimplementasikan |
| FR-03 | Menampilkan hingga 6 hasil pencarian kota; memilih hasil memperbarui seluruh tampilan | Must | Diimplementasikan |
| FR-04 | Tombol lokasi memakai geolokasi perangkat dan menampilkan nama lokasi | Must | Diimplementasikan |
| FR-05 | Kartu cuaca utama: lokasi, suhu, kondisi, H dan L, tanggal, ikon | Must | Diimplementasikan |
| FR-06 | Statistik: kelembapan, angin (km/h), suhu terasa, indeks UV | Must | Diimplementasikan |
| FR-07 | Grafik suhu per jam untuk 24 jam, label waktu tiap 4 jam | Must | Diimplementasikan |
| FR-08 | Prakiraan 7 hari: hari, ikon, deskripsi, suhu tertinggi dan terendah | Must | Diimplementasikan |
| FR-09 | Kartu Sun & Moon: jam terbit, jam terbenam, progres posisi matahari | Must | Diimplementasikan |
| FR-10 | Kode cuaca WMO diterjemahkan menjadi teks dan ikon | Must | Diimplementasikan (ada catatan, lihat 13) |
| FR-11 | Tampilan skeleton saat memuat data | Must | Diimplementasikan |
| FR-12 | Pesan error dan tombol "Try Again" bila data gagal dimuat | Must | Diimplementasikan |
| FR-13 | Pesan "No city found" bila pencarian tanpa hasil | Must | Diimplementasikan |
| FR-14 | Keterangan singkat tentang rentang waktu dan arti grafik per jam | Should | Belum (menjawab temuan U1) |
| FR-15 | Nilai suhu dapat dibaca pada grafik per jam (label atau tooltip) | Should | Belum (perlu validasi pengguna) |

## 6. Non-Functional Requirements

**NFR-01 Performance**
- Data satu lokasi diambil dengan satu request forecast.
- Request yang usang dibatalkan (AbortController) saat pengguna berganti kota.

**NFR-02 Usability**
- Informasi utama (suhu dan kondisi) terlihat tanpa scroll pada desktop.
- Pencarian kota selesai dengan langkah: ketik, pilih hasil.

**NFR-03 Responsive**
- Desktop (lebar ≥ 900 px): 2 kolom. Di bawah itu: 1 kolom dengan urutan kartu utama, per jam, 7 hari, Sun & Moon.
- Tidak ada horizontal overflow pada lebar 360 px.

**NFR-04 Reliability**
- Kegagalan jaringan tidak membuat aplikasi crash; pengguna melihat pesan dan dapat mencoba lagi.
- Izin lokasi ditolak ditangani dengan pesan jelas.

**NFR-05 Accessibility**
- Status dan informasi tidak hanya dibedakan lewat warna.
- Kontrol ikon memiliki label aksesibilitas.
- Kontras teks memenuhi WCAG AA untuk teks yang membawa informasi (lihat catatan di [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md)).

**NFR-06 Security & Privacy**
- Tidak ada kredensial atau API key di source code (Open-Meteo tidak memerlukan key).
- Koordinat lokasi hanya dikirim ke layanan pihak ketiga untuk mengambil cuaca dan nama lokasi; tidak disimpan oleh aplikasi.

## 7. Business Rules

1. Kota default adalah London, United Kingdom.
2. Pencarian kota baru dijalankan jika input (setelah di-trim) minimal 2 karakter.
3. Hasil pencarian dibatasi 6 kota.
4. Grafik per jam menampilkan 24 titik pertama (hari ini, waktu lokal lokasi).
5. Prakiraan harian menampilkan 7 hari; hari pertama diberi label "Today".
6. Indeks UV diambil dari jam saat ini; jika tidak tersedia memakai UV maksimum harian.
7. Progres matahari dibatasi antara 0 dan 1: 0 sebelum terbit, 1 setelah terbenam.
8. Satuan: suhu °C, kecepatan angin km/h.
9. Waktu ditampilkan dalam zona waktu lokasi yang dipilih (`timezone=auto`).

## 8. User Stories

- **US-01** Sebagai pengguna, saya ingin melihat suhu dan kondisi cuaca saat ini dengan sekali lihat agar tahu cuaca sebelum berangkat.
- **US-02** Sebagai pengguna, saya ingin mencari kota lain agar bisa memeriksa cuaca tempat tujuan.
- **US-03** Sebagai pengguna, saya ingin memakai lokasi saya saat ini agar tidak perlu mengetik nama kota.
- **US-04** Sebagai pengguna, saya ingin melihat prakiraan per jam agar tahu perubahan suhu sepanjang hari.
- **US-05** Sebagai pengguna, saya ingin melihat prakiraan 7 hari agar bisa merencanakan kegiatan.
- **US-06** Sebagai pengguna awam, saya ingin keterangan pada grafik agar saya memahami rentang waktu dan maknanya. *(FR-14)*
- **US-07** Sebagai pengguna, saya ingin pesan yang jelas saat data gagal dimuat agar tahu langkah berikutnya.

## 9. Scope

### In Scope
- Pencarian kota dan lokasi perangkat.
- Cuaca saat ini, grafik per jam, prakiraan 7 hari, matahari terbit dan terbenam.
- Status loading, error, dan kota tidak ditemukan.
- Tampilan responsif (desktop, tablet, HP).

### Out of Scope
- Backend sendiri, algoritma prakiraan, atau integrasi data meteorologi lain.
- Akun pengguna, kota favorit, notifikasi, peringatan cuaca ekstrem, peta radar.
- Mode gelap, pilihan satuan (Fahrenheit, mph), dan multi-bahasa pada versi 1.0.
- Data fase bulan (kartu bernama "Sun & Moon" saat ini hanya memuat data matahari).

## 10. Assumptions & Dependencies

### Assumptions
- Pengguna memiliki koneksi internet.
- Pengguna memahami antarmuka berbahasa Inggris (bahasa UI saat ini).
- Pengguna memberi izin lokasi bila memakai fitur lokasi.

### Dependencies
- Open-Meteo Forecast API dan Geocoding API (gratis, tanpa API key).
- Nominatim (OpenStreetMap) untuk reverse geocoding; tunduk pada kebijakan penggunaan layanan tersebut.
- Izin lokasi dari peramban atau perangkat.
- Hosting statis untuk deployment web.

## 11. Expected Deliverables

1. Source code aplikasi SkyCast (repo ini).
2. Deployment web yang dapat diakses publik.
3. Dokumen: README (PRD), UX-SPEC, DESIGN-SYSTEM, INTERACTION-SPEC, ACCEPTANCE-CRITERIA, AGENTS, CHANGELOG.
4. Laporan pengujian berdasarkan ACCEPTANCE-CRITERIA.

## 12. Product Acceptance Criteria

Fitur dinyatakan memenuhi kebutuhan produk apabila:

1. Aplikasi menampilkan cuaca kota default saat dibuka.
2. Pengguna dapat mencari kota dan seluruh kartu diperbarui sesuai kota terpilih.
3. Pengguna dapat memakai lokasi perangkat; penolakan izin ditangani dengan pesan.
4. Semua kartu (utama, per jam, 7 hari, Sun & Moon) menampilkan data yang sesuai.
5. Kondisi loading, error, dan kota tidak ditemukan ditangani.
6. Tampilan dapat digunakan di desktop dan HP tanpa horizontal overflow.
7. Aplikasi dapat diakses lewat URL deployment.

Daftar lengkap dengan Given/When/Then dan status pengujian ada di [ACCEPTANCE-CRITERIA.md](ACCEPTANCE-CRITERIA.md).

## 13. Known Issues & Open Questions

**Temuan dari tinjauan kode (v1.0.0):**
- Kode cuaca WMO yang tidak dikenal dipetakan ke "Overcast". Ini fallback yang berpotensi menyesatkan; sebaiknya diganti label netral.
- Belum ada pengujian otomatis.
- Label aksesibilitas baru ada pada kontrol SearchBar; kartu lain belum diperiksa untuk pembaca layar.
- Grafik per jam hanya memberi label sumbu waktu; nilai suhu tidak dibaca langsung (FR-15).
- Beberapa warna teks sekunder dan aksen memiliki kontras rendah (lihat DESIGN-SYSTEM).
- Kartu bernama "Sun & Moon" belum memuat data bulan.

**Pertanyaan terbuka:**
- Apakah bahasa antarmuka perlu Bahasa Indonesia?
- Apakah FR-14 dan FR-15 masuk versi 1.1?
- Apakah wawancara tambahan (U2 sampai U5) akan mengubah prioritas fitur?

---

*End of PRD v1.0*
