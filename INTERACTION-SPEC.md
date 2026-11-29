# INTERACTION SPECIFICATION

## Produk: SkyCast, aplikasi cuaca

**Versi:** 1.0
**Status:** Draft
**Referensi:** README.md (PRD) v1.0, UX-SPEC.md v1.0, DESIGN-SYSTEM.md v1.0

Dokumen ini menjelaskan perilaku interaksi, state, validasi, dan pesan. Nilai pada tabel mengikuti perilaku kode v1.0.0 (hasil tinjauan kode, belum diuji).

# 1. Global State Aplikasi

| State | Kondisi | Tampilan |
| --- | --- | --- |
| Fonts loading | Font Inter belum siap | Skeleton |
| Loading | Data cuaca sedang diambil | Skeleton |
| Error | Pengambilan cuaca gagal | Kartu error + "Try Again" |
| Success | Data tersedia | Semua kartu |

Aturan:
- Setiap perubahan lokasi memicu pemuatan ulang dan menampilkan skeleton.
- Request cuaca yang masih berjalan dibatalkan saat lokasi berubah.
- Hanya satu state yang tampil pada satu waktu (loading, error, atau data).

# 2. Search Interaction

## 2.1 Aturan

| Aturan | Nilai |
| --- | --- |
| Panjang minimum | 2 karakter (setelah di-trim) |
| Debounce | 400 ms |
| Jumlah hasil maksimum | 6 |
| Bahasa hasil | Inggris |
| Penutupan dropdown saat blur | Ditunda 180 ms agar ketukan pada hasil terdaftar |

## 2.2 State Dropdown

| Kondisi | Tampilan |
| --- | --- |
| Input < 2 karakter | Dropdown tidak tampil |
| Mencari | Spinner + "Searching cities..." |
| Ada hasil | Daftar: nama kota, lalu wilayah dan negara |
| Tidak ada hasil | `No city found for "<input>"` |
| Gagal | "Search failed. Check your connection." (merah) |

## 2.3 Aksi

| Aksi | Hasil |
| --- | --- |
| Mengetik | Mulai hitung mundur debounce; permintaan lama dibatalkan |
| Menekan hasil | Lokasi diganti, input dikosongkan, dropdown ditutup, banner error lokasi dihapus |
| Menekan X | Input dan hasil dikosongkan, permintaan dibatalkan |
| Menekan Enter | Tidak ada aksi khusus (pemilihan lewat ketuk hasil) |

Catatan: pemilihan hasil dengan keyboard (panah dan Enter) belum didukung.

# 3. Location Interaction

| Aksi / Kondisi | Hasil |
| --- | --- |
| Menekan ikon lokasi | Ikon menjadi spinner dan tombol dinonaktifkan |
| Web: izin diberikan | Ambil koordinat (akurasi standar, batas waktu 10 detik, cache hingga 60 detik) |
| Native: izin diminta | Memakai izin lokasi foreground; akurasi Balanced |
| Native: izin ditolak | Banner "Location permission denied." |
| Gagal (web: izin ditolak atau timeout) | Banner "Unable to determine your current location." |
| Berhasil | Nama lokasi diambil dari Nominatim; bila gagal, label "Current Location" |
| Banner ditekan | Banner ditutup |
| Memilih kota dari pencarian | Banner ditutup |

# 4. Weather Data Interaction

| Kondisi | Hasil |
| --- | --- |
| Aplikasi dibuka | Muat cuaca London, United Kingdom |
| Respons HTTP bukan 2xx | Error: "Weather request failed (<kode>)" |
| Jaringan gagal | Error dengan pesan dari sistem atau "Unable to load weather data. Please try again." |
| Menekan "Try Again" | Muat ulang lokasi yang sama |
| Kode cuaca tidak dikenal | Ditampilkan sebagai "Overcast" (known issue, lihat README bagian 13) |

# 5. Data Display Rules

| Elemen | Aturan |
| --- | --- |
| Suhu | Dibulatkan, ditulis dengan simbol derajat, misalnya `11°` |
| Kelembapan | Dibulatkan, `%` |
| Angin | Dibulatkan, `km/h` |
| Tanggal | Format "Weekday, D Month" (en-GB), memakai tanggal lokal lokasi |
| Hari prakiraan | Indeks pertama "Today", sisanya singkatan hari |
| Waktu | Format HH:MM, waktu lokal lokasi |
| UV | Jam saat ini; cadangan UV maksimum harian |
| Progres matahari | 0 sebelum terbit, 1 setelah terbenam, linear di antaranya |
| Grafik per jam | 24 titik; label sumbu tiap 4 jam |

# 6. Responsive Interaction

| Lebar | Perilaku |
| --- | --- |
| ≥ 900 px | 2 kolom |
| < 900 px | 1 kolom |
| < 600 px | Kartu utama compact |
| Perubahan ukuran jendela | Tata letak menyesuaikan tanpa memuat ulang data |
| Lebar grafik | Mengikuti lebar kartu (diukur saat layout) |

# 7. Feedback Rules

- Proses yang berjalan (mencari, mencari lokasi, memuat) selalu menunjukkan indikator.
- Kesalahan ditampilkan dekat sumbernya: dropdown untuk pencarian, banner untuk lokasi, kartu untuk data.
- Pesan error memakai kalimat singkat dan tidak menampilkan detail teknis berlebihan.
- Banner error lokasi tidak menutupi kartu cuaca yang sedang tampil.

# 8. Rencana Interaksi (Belum Diimplementasikan)

| ID | Interaksi | Terkait |
| --- | --- | --- |
| IX-01 | Keterangan rentang waktu grafik per jam (teks di dekat grafik) | FR-14 |
| IX-02 | Tooltip atau label nilai suhu saat grafik disentuh atau di-hover | FR-15 |
| IX-03 | Pemilihan hasil pencarian dengan keyboard (panah, Enter, Escape) | NFR-05 |
| IX-04 | Pengumuman hasil untuk pembaca layar saat data selesai dimuat | NFR-05 |

# 9. Validasi Input

| Input | Aturan | Perilaku bila tidak valid |
| --- | --- | --- |
| Kata kunci kota | Min. 2 karakter setelah trim | Tidak mencari, dropdown tidak tampil |
| Spasi saja | Dianggap kosong | Sama seperti di atas |

**End of INTERACTION-SPEC v1.0**
