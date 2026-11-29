# USER EXPERIENCE SPECIFICATION (UX-SPEC)

## Produk: SkyCast, aplikasi cuaca

**Versi:** 1.0
**Referensi:** README.md (PRD) v1.0
**Status:** Draft

# 1. UX Overview

## 1.1 UX Objective

Membantu pengguna, terutama pengguna awam, memahami kondisi cuaca hari ini dan beberapa hari ke depan dalam satu layar yang sederhana, jelas, dan mudah dipindai.

Pengguna harus dapat:

- Mengetahui suhu dan kondisi cuaca saat ini.
- Mengetahui perubahan suhu sepanjang hari.
- Mengetahui prakiraan 7 hari.
- Mengetahui waktu matahari terbit dan terbenam.
- Mencari cuaca kota lain atau memakai lokasi saat ini.
- Memahami apa yang ditampilkan grafik, termasuk rentang waktunya.

## 1.2 UX Design Principles

- **Visibility:** Suhu dan kondisi cuaca adalah informasi paling menonjol.
- **Simplicity:** Satu halaman, tanpa tab detail yang berlapis.
- **Consistency:** Semua kartu memakai gaya, ikon, dan satuan yang sama.
- **Feedback:** Setiap proses (memuat, mencari, mencari lokasi) menampilkan status yang jelas.
- **Error Prevention and Recovery:** Kesalahan dijelaskan dengan bahasa sederhana dan disertai cara mencoba lagi.
- **Accessibility:** Informasi tidak hanya dibedakan lewat warna; kontrol memiliki label.

# 2. User Context

## 2.1 Primary Persona

**Rina, 21 tahun, mahasiswa aktif** (persona hipotesis berdasarkan wawancara U1, perlu divalidasi).

Karakteristik:

- Mengecek cuaca setiap pagi.
- Menggunakan peramban di laptop dan HP.
- Tidak familiar dengan istilah meteorologi.

## 2.2 User Goals

| Goal | Expected Experience |
| --- | --- |
| Mengetahui cuaca saat ini | Suhu dan kondisi terlihat besar pada kartu utama |
| Merencanakan hari | Grafik per jam dan prakiraan 7 hari mudah dibaca |
| Mencari kota lain | Kolom pencarian selalu terlihat di header |
| Memakai lokasi sendiri | Satu ketukan pada ikon lokasi |
| Memahami grafik | Rentang waktu dan arti grafik dijelaskan |

## 2.3 Main User Scenario

Rina membuka SkyCast pada pagi hari. Ia langsung melihat suhu 11° dan kondisi "Overcast" pada kartu utama, lalu menggulir ke grafik per jam untuk melihat apakah suhu naik siang nanti. Ia melihat prakiraan 7 hari untuk merencanakan akhir pekan, kemudian mengetik nama kota tujuan perjalanannya pada kolom pencarian dan memilih hasil. Seluruh kartu berubah ke kota tersebut.

## 2.4 Keterlacakan Temuan Riset ke Desain

| Temuan U1 | Respons desain | Status |
| --- | --- | --- |
| Detail cuaca terlalu kompleks bagi pengguna awam | Semua informasi inti dalam satu halaman, tanpa tab detail; statistik dibatasi 4 item berlabel | Diterapkan di v1.0 |
| Interval waktu grafik tidak dijelaskan | Label waktu 00:00 sampai 20:00 tiap 4 jam; keterangan teks rentang waktu | Label waktu diterapkan; keterangan teks = FR-14 (belum) |
| Istilah Temperature, Precipitation, Wind sulit dipahami | Label sederhana (HUMIDITY, WIND, FEELS LIKE, UV INDEX) dengan satuan eksplisit | Diterapkan sebagian; penjelasan istilah = FR-14 (belum) |

Catatan: temuan berasal dari satu responden dan belum diuji pada pengguna lain.

# 3. Information Architecture (IA)

## 3.1 Sitemap

SkyCast adalah aplikasi satu halaman (single screen).

```
SkyCast (Home)
│
├── Header
│   ├── Judul "SkyCast" + subjudul
│   └── Pencarian kota
│       ├── Input teks
│       ├── Tombol hapus pencarian
│       ├── Tombol lokasi saat ini
│       └── Daftar hasil (dropdown)
│
├── Banner error lokasi (muncul bila perlu)
│
├── Kartu Cuaca Utama
│   ├── Lokasi, suhu, kondisi, H/L
│   ├── Ikon cuaca dan tanggal
│   └── 4 statistik: Humidity, Wind, Feels Like, UV Index
│
├── Hourly Forecast (grafik 24 jam)
│
├── 7-Day Forecast
│
└── Sun & Moon (matahari terbit, terbenam, progres)
```

## 3.2 Primary Navigation

Tidak ada navigasi antar-halaman. Interaksi utama adalah pencarian kota dan tombol lokasi di header. Tidak boleh ada tombol navigasi yang tidak berfungsi.

# 4. Page / Section Specification

## SECTION-01: Header

**Purpose:** Identitas aplikasi dan titik masuk untuk berganti lokasi.

**Information Components**
- Judul "SkyCast" dan subjudul "Precise weather for your day."
- Kolom pencarian berbentuk pil dengan placeholder "Search city...".

**User Actions**
- Mengetik nama kota.
- Memilih hasil pencarian.
- Menghapus input.
- Menekan ikon lokasi.

**Expected Outcome:** Pengguna dapat berganti lokasi dalam dua langkah (ketik, pilih).

## SECTION-02: Kartu Cuaca Utama

**Purpose:** Menjawab "bagaimana cuaca sekarang" dalam sekali lihat.

**Information Components**
- Nama lokasi dengan ikon pin.
- Suhu saat ini (ukuran terbesar di halaman).
- Kondisi cuaca (teks).
- Badge H (tertinggi) dan L (terendah) hari ini.
- Ikon kondisi cuaca dan tanggal lengkap.
- Empat statistik: kelembapan (%), angin (km/h), suhu terasa (°), indeks UV.

**Expected Outcome:** Pengguna memahami kondisi cuaca tanpa interaksi tambahan.

## SECTION-03: Hourly Forecast

**Purpose:** Menunjukkan perubahan suhu sepanjang 24 jam hari ini.

**Information Components**
- Judul dengan ikon.
- Grafik garis area suhu dengan garis grid putus-putus.
- Label waktu pada sumbu X tiap 4 jam (00:00, 04:00, 08:00, 12:00, 16:00, 20:00).

**Gap yang diketahui:** nilai suhu pada grafik tidak dibaca langsung (FR-15) dan rentang waktu belum dijelaskan dengan teks (FR-14).

## SECTION-04: 7-Day Forecast

**Purpose:** Membantu perencanaan beberapa hari ke depan.

**Information Components (per baris)**
- Hari ("Today", lalu singkatan hari).
- Ikon cuaca.
- Deskripsi kondisi.
- Suhu tertinggi (tebal) dan terendah (abu-abu).

## SECTION-05: Sun & Moon

**Purpose:** Menunjukkan lama siang hari dan posisi matahari saat ini.

**Information Components**
- Jam matahari terbit (ikon oranye) dan terbenam (ikon biru).
- Bilah progres posisi matahari antara terbit dan terbenam.

**Catatan:** data bulan belum ada pada v1.0.

# 5. User Flow

## 5.1 Flow: Mencari Kota

```
Home
  |
  v
Fokus ke kolom pencarian
  |
  v
Ketik minimal 2 karakter
  |
  v
Tunggu 400 ms --> Tampilkan "Searching cities..."
  |
  +---- Gagal ----------> "Search failed. Check your connection."
  |
  +---- Tidak ada hasil -> "No city found for ..."
  |
  +---- Ada hasil
           |
           v
     Pilih salah satu hasil
           |
           v
     Kartu menampilkan loading (skeleton)
           |
           +---- Gagal --> Kartu error + "Try Again"
           |
           +---- Berhasil --> Semua kartu menampilkan kota baru
```

## 5.2 Flow: Memakai Lokasi Saat Ini

```
Home
  |
  v
Tekan ikon lokasi (ikon berubah menjadi spinner)
  |
  v
Izin lokasi
  |
  +---- Ditolak / gagal --> Banner error (ketuk untuk menutup)
  |
  +---- Diizinkan
           |
           v
     Ambil koordinat --> Ambil nama lokasi --> Muat cuaca
           |
           v
     Semua kartu menampilkan lokasi pengguna
```

## 5.3 Flow: Memulihkan dari Error Data

```
Kartu error "Could not load weather"
  |
  v
Tekan "Try Again"
  |
  v
Skeleton --> Berhasil: tampilkan data / Gagal: kartu error lagi
```

# 6. User Interaction Requirements

## 6.1 Search
- Kolom pencarian selalu terlihat di header.
- Input dipangkas spasi di awal dan akhir sebelum dicari.
- Daftar hasil menampilkan nama kota dan wilayah, negara.
- Memilih hasil menutup daftar dan mengosongkan input.

## 6.2 Location
- Ikon lokasi menampilkan status berproses.
- Kegagalan lokasi tidak menghapus data cuaca yang sedang tampil.

## 6.3 Data States
- Saat memuat: skeleton sesuai tata letak (desktop atau mobile).
- Saat gagal: kartu error dengan pesan dan tombol coba lagi.

# 7. Responsive Experience

## Desktop (≥ 900 px)
- Dua kolom: kiri kartu utama dan grafik per jam; kanan 7-Day dan Sun & Moon.
- Lebar konten maksimum 1180 px, di tengah.

## Tablet dan HP (< 900 px)
- Satu kolom dengan urutan: kartu utama, per jam, 7 hari, Sun & Moon.

## HP kecil (< 600 px)
- Kartu utama memakai mode compact (ikon lebih kecil, susunan atas-bawah).

# 8. Empty, Loading, and Error States

| Kondisi | Tampilan |
| --- | --- |
| Memuat data | Skeleton |
| Data gagal dimuat | Kartu error: "Could not load weather" + pesan + "Try Again" |
| Kota tidak ditemukan | "No city found for \"...\"" pada dropdown |
| Pencarian gagal | "Search failed. Check your connection." pada dropdown |
| Izin lokasi ditolak | Banner: "Location permission denied." |
| Lokasi tidak bisa ditentukan | Banner: "Unable to determine your current location." |

# 9. UX Error Prevention

- Pencarian tidak dijalankan untuk input kurang dari 2 karakter.
- Permintaan lama dibatalkan saat pengguna mengetik atau berganti kota.
- Pesan error memakai bahasa sederhana dan menyebut tindakan berikutnya.
- Ikon lokasi dinonaktifkan selama proses pencarian lokasi untuk mencegah permintaan ganda.

# 10. UX Deliverables

Dokumen ini menjadi acuan untuk:

- Sitemap dan user flow.
- Page/section specification.
- Wireframe dan prototipe interaktif.
- UI design dan desain responsif.
- Interaction specification ([INTERACTION-SPEC.md](INTERACTION-SPEC.md)).

# 11. UX Design Constraints

- Seluruh elemen harus mendukung tujuan utama: memahami cuaca dengan cepat.
- Suhu dan kondisi cuaca harus menjadi informasi paling mudah ditemukan.
- Tidak boleh ada navigasi atau tombol tanpa fungsi.
- Tidak boleh ada fitur di luar ruang lingkup PRD tanpa persetujuan.
- Semua alur utama harus dapat diselesaikan tanpa kebingungan pengguna.

**End of UX-SPEC v1.0**
