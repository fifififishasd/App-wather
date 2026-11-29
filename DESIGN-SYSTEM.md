# DESIGN SYSTEM

## Produk: SkyCast, aplikasi cuaca

**Versi:** 1.0
**Status:** Draft
**Referensi:** README.md (PRD) v1.0, UX-SPEC.md v1.0
**Sumber nilai:** `constants/theme.ts` dan komponen pada `components/`

# 1. Design Direction

## 1.1 Design Concept

Modern Minimalist Weather Dashboard.

Karakteristik:

- Antarmuka bersih dengan kartu putih di atas latar abu-abu terang.
- Hierarki visual jelas: suhu sangat besar dan tipis, label kecil huruf kapital.
- Sudut sangat membulat dan bayangan sangat halus.
- Satu warna aksen biru untuk ikon dan elemen aktif, oranye hanya untuk matahari.
- Responsif: desktop, tablet, HP.

## 1.2 Design Principles

- **Clarity:** Informasi cuaca mudah dibaca dan dipindai.
- **Consistency:** Semua kartu memakai radius, border, dan padding yang sama.
- **Simplicity:** Tidak ada elemen dekoratif selain gradasi halus pada kartu utama.
- **Accessibility:** Kontras dan label memadai (lihat bagian 10).
- **Scalability:** Nilai visual dipusatkan pada token.

# 2. Color System

## 2.1 Token Warna (dari `COLORS`)

| Token | Hex | Penggunaan |
| --- | --- | --- |
| background | #F5F5F5 | Latar halaman |
| cardBg | #FFFFFF | Kartu |
| cardBorder | #E2E8F0 | Border kartu |
| divider | #F1F5F9 | Garis pemisah |
| primaryText | #0F172A | Judul dan teks utama |
| secondaryText | #64748B | Teks pendukung |
| mutedText | #94A3B8 | Placeholder, label kecil, suhu terendah |
| accentBlue | #2F80FF | Ikon cuaca, grafik, tombol utama |
| accentBlueSoft | #EFF6FF | Latar ikon matahari terbenam |
| accentOrange | #F97316 | Ikon dan progres matahari |
| accentOrangeSoft | #FFF7ED | Latar ikon matahari terbit |
| pillBg | #F1F5F9 | Badge H dan L |
| pillText | #475569 | Teks badge |
| skeletonBase | #E2E8F0 | Skeleton |
| skeletonHighlight | #F1F5F9 | Skeleton highlight |
| errorBg | #FEF2F2 | Latar error |
| errorBorder | #FECACA | Border error |
| errorText | #DC2626 | Teks dan ikon error |

## 2.2 Aturan Penggunaan Warna

- Biru dipakai untuk ikon cuaca, grafik, dan tombol aksi.
- Oranye hanya untuk informasi matahari.
- Merah hanya untuk error.
- Warna tidak boleh menjadi satu-satunya pembeda informasi; teks atau ikon selalu menyertai.

# 3. Typography System

## 3.1 Font Family

Primary: **Inter** (Light 300, Regular 400, Medium 500, SemiBold 600, Bold 700), dimuat lewat `@expo-google-fonts/inter`. Fallback: font sistem.

## 3.2 Skala Tipografi (dari komponen)

| Penggunaan | Ukuran | Bobot |
| --- | --- | --- |
| Suhu utama | 96 | Light |
| Judul halaman ("SkyCast") | 28 | Bold |
| Kondisi cuaca | 20 | (sesuai komponen) |
| Judul kartu | 17 | SemiBold |
| Nilai statistik | 18 | (sesuai komponen) |
| Waktu matahari | 15 | (sesuai komponen) |
| Teks isi, lokasi, subjudul | 14 | Regular / Medium |
| Teks pendukung, deskripsi harian | 13 | Regular |
| Caption, label sumbu grafik | 12 | Regular |
| Label statistik (huruf kapital) | 11 | SemiBold |

Catatan: ukuran terkecil 11 px pada label berwarna muted perlu dicermati untuk keterbacaan (lihat bagian 10).

# 4. Spacing System

| Penggunaan | Nilai |
| --- | --- |
| xs | 4 |
| sm | 8 |
| md | 16 |
| lg | 24 |
| xl | 32 |

Jarak antar kartu dan antar kolom: 24. Padding kartu: 24 (kartu utama dapat lebih besar). Padding halaman: 24 horizontal, 32 vertikal.

# 5. Layout System

## 5.1 Main Layout

- Lebar konten maksimum: 1180.
- Desktop: 2 kolom, rasio kiri:kanan sekitar 1,85 : 1.
  - Kiri: Kartu Cuaca Utama, Hourly Forecast.
  - Kanan: 7-Day Forecast, Sun & Moon.
- Bukan desktop: 1 kolom dengan urutan kartu utama, per jam, 7 hari, Sun & Moon.

## 5.2 Breakpoint (aktual di kode)

| Mode | Lebar | Tata letak |
| --- | --- | --- |
| Compact | < 600 px | 1 kolom, kartu utama versi compact |
| Tablet / HP besar | 600–899 px | 1 kolom |
| Desktop | ≥ 900 px | 2 kolom |

Catatan: breakpoint 900 dan 600 berbeda dengan template umum (640 dan 1024). Keputusan ini mengikuti kode saat ini; bila diubah, catat di DECISIONS.md.

# 6. Component Design Specifications

## 6.1 Card
- Background `cardBg`, border 1 px `cardBorder`.
- Radius 26 (kartu biasa) dan 28 (kartu utama).
- Padding 24.
- Bayangan sangat halus (`CARD_SHADOW`: opacity 0,03, radius 12, elevation 1).

## 6.2 Search Bar
- Bentuk pil (radius 999), ikon kaca pembesar di kiri.
- Tombol hapus (X) muncul bila ada input; tombol lokasi di kanan.
- Saat fokus, border berubah (state `containerFocused`).
- Dropdown hasil: nama kota (14), wilayah dan negara (12), pemisah antar baris.

## 6.3 Pill Badge (H dan L)
- Background `pillBg`, teks `pillText`, ukuran 12, radius 999.

## 6.4 Stat Item
- Ikon kecil (14), label huruf kapital 11 `secondaryText`/muted, nilai 18.
- Empat item dalam satu baris pada kartu utama.

## 6.5 Weather Icon
- Delapan jenis: sun, cloud-sun, cloud, fog, drizzle, rain, snow, thunderstorm.
- Warna `accentBlue`, stroke 1,75. Ukuran: 20 (daftar), 108 (kartu utama), 80 (compact).

## 6.6 Hourly Chart
- Garis kurva monoton (spline kubik Hermite) agar dataran suhu tetap rata, tanpa overshoot.
- Fill gradasi biru transparan, grid putus-putus tipis.
- Tinggi area 180. Label sumbu X ukuran 12.

## 6.7 Sun Progress Bar
- Track abu-abu muda, fill `accentOrange`, lebar sesuai progres 0 sampai 100%.

## 6.8 Skeleton
- Warna `skeletonBase` dan `skeletonHighlight`, tata letak mengikuti desktop atau mobile.

## 6.9 Error Card dan Banner
- Kartu error: ikon `AlertCircle` 28, judul 18 SemiBold, pesan 14, tombol "Try Again" (biru, pil).
- Banner error: latar `errorBg`, border `errorBorder`, teks `errorText` 13 Medium; dapat diketuk untuk menutup.

# 7. Iconography

- Pustaka: **lucide-react-native**.
- Stroke 1,75 (garis tipis, konsisten).
- Ukuran umum: 14–16 (kontrol kecil dan statistik), 18–20 (judul kartu, ikon matahari), 28 (error), 80–108 (ikon cuaca utama).
- Ikon yang dipakai: Search, Navigation, X, MapPin, Droplets, Wind, Thermometer, Sun, CloudSun, Sunrise, Sunset, AlertCircle, RefreshCw.

# 8. Design Tokens

```json
{
  "color": {
    "background": "#F5F5F5",
    "cardBg": "#FFFFFF",
    "cardBorder": "#E2E8F0",
    "primaryText": "#0F172A",
    "secondaryText": "#64748B",
    "mutedText": "#94A3B8",
    "accentBlue": "#2F80FF",
    "accentOrange": "#F97316",
    "errorText": "#DC2626"
  },
  "radius": { "card": 26, "mainCard": 28, "pill": 999, "iconBox": 10 },
  "spacing": { "xs": 4, "sm": 8, "md": 16, "lg": 24, "xl": 32 },
  "font": { "family": "Inter", "weights": [300, 400, 500, 600, 700] }
}
```

Nilai visual harus diambil dari `constants/theme.ts`, bukan ditulis ulang secara acak di komponen.

# 9. Calendar Component

Tidak berlaku. SkyCast tidak memiliki komponen kalender; prakiraan 7 hari ditampilkan sebagai daftar.

# 10. Accessibility Guidelines

Perkiraan rasio kontras terhadap latar putih (dihitung dari nilai hex, perlu diverifikasi dengan alat kontras sebelum finalisasi):

| Warna | Perkiraan rasio | Catatan |
| --- | --- | --- |
| primaryText #0F172A | sangat tinggi | Aman |
| secondaryText #64748B | ± 4,7 : 1 | Memenuhi AA untuk teks biasa |
| accentBlue #2F80FF | ± 3,7 : 1 | Cukup untuk ikon dan teks besar, kurang untuk teks kecil |
| mutedText #94A3B8 | ± 2,6 : 1 | Di bawah AA; jangan dipakai untuk informasi penting |
| accentOrange #F97316 | ± 2,8 : 1 | Hanya untuk ikon dan elemen dekoratif |

Aturan:

- Teks yang membawa informasi (suhu, jam, label statistik) tidak boleh memakai `mutedText` pada ukuran kecil.
- Pembeda informasi tidak hanya warna: kondisi cuaca selalu disertai teks.
- Kontrol berbentuk ikon wajib memiliki `accessibilityLabel` (sudah ada pada SearchBar: "Search city", "Clear search", "Use current location").
- Ukuran teks minimal 12 untuk konten; 11 hanya untuk label huruf kapital dan perlu ditinjau.
- Kartu dan grafik perlu deskripsi untuk pembaca layar (belum diterapkan).

# 11. Design Consistency Rules

- Gunakan komponen yang ada sebelum membuat yang baru.
- Jangan menambah warna baru tanpa memperbarui dokumen ini dan `theme.ts`.
- Semua kartu memakai radius, border, dan padding yang sama.
- Ikon hanya dari lucide-react-native dengan stroke 1,75.
- Satuan selalu ditulis eksplisit (°, %, km/h).
- Hindari elemen dekoratif yang tidak membawa informasi.
- Tata letak responsif mengikuti breakpoint pada bagian 5.2.

**End of DESIGN-SYSTEM v1.0**
