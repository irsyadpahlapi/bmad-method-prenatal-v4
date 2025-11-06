# BMAD Method Prenatal Calculator v4

Aplikasi kalkulator kehamilan berbasis web yang menggunakan metode standar perhitungan kehamilan untuk menghitung usia kehamilan dan Hari Perkiraan Lahir (HPL).

## 🌟 Fitur

- **Perhitungan Usia Kehamilan**: Menghitung usia kehamilan dalam minggu dan hari
- **Hari Perkiraan Lahir (HPL)**: Menentukan tanggal perkiraan kelahiran bayi
- **Dua Metode Perhitungan**:
  - Rumus Naegele (Metode standar internasional)
  - Rumus 4 1/3 (Metode alternatif)
- **Informasi Trimester**: Detail perkembangan janin per trimester
- **Penyesuaian Siklus Haid**: Mendukung siklus haid tidak teratur (20-45 hari)
- **Responsive Design**: Tampilan optimal di desktop, tablet, dan mobile
- **Interface Bahasa Indonesia**: Mudah dipahami dan user-friendly

## 🚀 Cara Menggunakan

### Langkah-langkah:

1. **Buka aplikasi** dengan membuka file `index.html` di browser
2. **Masukkan tanggal HPHT** (Hari Pertama Haid Terakhir)
3. **Sesuaikan panjang siklus haid** (default 28 hari)
4. **Pilih metode perhitungan** (Naegele atau 4 1/3)
5. **Klik tombol "Hitung Kehamilan"**
6. **Lihat hasil** yang mencakup:
   - Usia kehamilan saat ini
   - Hari Perkiraan Lahir (HPL)
   - Trimester kehamilan
   - Hari tersisa hingga HPL
   - Informasi perkembangan janin

## 📊 Metode Perhitungan

### 1. Rumus Naegele
Metode standar yang paling umum digunakan di seluruh dunia:

**Formula:**
```
HPL = HPHT + 7 hari - 3 bulan + 1 tahun
```

**Contoh:**
- HPHT: 2 Oktober 2025
- Perhitungan: 2 + 7 = 9, Oktober (10) - 3 = Juli (7), 2025 + 1 = 2026
- HPL: 9 Juli 2026

**Penyesuaian Siklus:**
- Jika siklus > 28 hari: ditambahkan selisihnya
- Jika siklus < 28 hari: dikurangi selisihnya

### 2. Rumus 4 1/3
Metode alternatif yang memberikan perhitungan detail:

**Formula:**
```
Usia Kehamilan = (Selisih Bulan × 4,33 minggu) + (Selisih Hari / 7)
HPL = HPHT + 280 hari
```

## 🏗️ Struktur File

```
bmad-method-prenatal-v4/
│
├── index.html          # Halaman utama aplikasi
├── styles.css          # Styling dan desain responsive
├── script.js           # Logika perhitungan dan interaksi
└── README.md           # Dokumentasi
```

## 💻 Teknologi

- **HTML5**: Struktur aplikasi
- **CSS3**: Styling dengan gradient dan animasi modern
- **JavaScript (Vanilla)**: Logika perhitungan tanpa dependency

## 🎨 Fitur Desain

- Gradient background (Purple-Blue)
- Card-based layout
- Responsive untuk semua ukuran layar
- Smooth animations
- Color-coded information sections
- Mobile-first approach

## 📱 Kompatibilitas

Aplikasi ini kompatibel dengan:
- ✅ Google Chrome (versi terbaru)
- ✅ Mozilla Firefox (versi terbaru)
- ✅ Safari (versi terbaru)
- ✅ Microsoft Edge (versi terbaru)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## ⚠️ Disclaimer

**PENTING:** 
- Hasil perhitungan ini adalah **estimasi** dan tidak menggantikan konsultasi medis profesional
- Untuk hasil yang lebih akurat, lakukan pemeriksaan **USG** (Ultrasonografi)
- Konsultasikan dengan dokter kandungan atau bidan untuk pemeriksaan lengkap
- USG trimester pertama memberikan hasil yang paling presisi

## 📖 Referensi

Aplikasi ini dikembangkan berdasarkan:
- Pedoman ACOG (American College of Obstetricians and Gynecologists)
- Standar perhitungan kehamilan Indonesia
- Metode Naegele yang telah divalidasi secara medis
- Praktik kebidanan modern

## 🔄 Versi

**v4.0** - November 2025
- ✨ Interface baru dengan desain modern
- 🎯 Dua metode perhitungan (Naegele & 4 1/3)
- 📊 Informasi trimester yang detail
- 📱 Fully responsive design
- 🌐 Bahasa Indonesia

## 👨‍💻 Developer

Dikembangkan untuk membantu ibu hamil dan tenaga kesehatan dalam melakukan perhitungan kehamilan dengan mudah dan akurat.

## 📄 Lisensi

Aplikasi ini dapat digunakan secara bebas untuk keperluan edukasi dan non-komersial.

---

**© 2025 BMAD Method Prenatal Calculator v4**