# ArabPride 2.4 — Koleksi 30 Materi (berbasis 2.3 Home Button Navigation)

ArabPride 2.3 adalah pengembangan dari proyek HTML, CSS, dan JavaScript asli. Seluruh materi inti dan mekanisme asesmen/permainan lama dipertahankan, lalu ditambahkan navigasi halaman berbasis Home sebagai pusat akses dan enam area belajar baru. Menu fitur tidak lagi memenuhi bagian atas setiap halaman; siswa memilih fitur dari kartu akses di Home, lalu masuk ke tampilan khusus fitur tersebut.

## Struktur proyek
- `public/index.html` — struktur halaman dan materi inti ArabPride.
- `public/style.css` — desain pastel, responsif, dan komponen UI.
- `public/app.js` — skrip navigasi/kuis lama (dipertahankan sebagai bagian sumber).
- `public/extra.js` — materi bacaan tambahan, Pre-test/Post-test, dan data Mini Games lama.
- `public/enhancements.js` — audio bacaan, analisis teks tambahan, pemisahan halaman tiga Mini Games, dan alur asesmen lama.
- `public/arabpride-v2.js` — Home feature hub, navigasi halaman, Kamus Mini, Laboratorium Nahwu-Sharaf, Listening Corner, Writing Studio, Reading Challenge, dan Dashboard progres.
- `public/materi30-data.js` — data baru: 30 materi untuk masing-masing Laboratorium Nahwu-Sharaf, Listening Corner, Reading Challenge, dan Writing Studio (total 120).
- `public/materi30.js` — tampilan/logika koleksi 30 materi; hanya menambahkan blok baru di bawah isi lama tiap panel.
- `vercel.json` — konfigurasi situs statis.

## Pola navigasi
- Halaman pertama berisi sapaan, tombol **Mulai belajar**, dan quote QS. Al-Mujadalah ayat 11. Tombol tersebut membuka Home (pusat akses seluruh fitur).
- Home menjadi pusat akses seluruh fitur.
- Home menampilkan tombol fitur dalam satu kisi ringkas; tombol membuka satu tampilan fitur tersendiri.
- Tidak ada panel fitur panjang yang ditumpuk di bawah Home dan tidak ada menu fitur berjajar di bagian atas.
- Saat membuka fitur, layar Home disembunyikan dan hanya panel fitur yang dipilih ditampilkan; tersedia tombol Kembali dan Beranda. Perpindahan fitur mengembalikan posisi tampilan ke bagian atas, bukan menggulir ke bagian bawah halaman.
- Logo ArabPride di header dapat digunakan untuk kembali ke Home.

## Halaman dan fitur
- Home
- Pre-test
- Ruang Baca (materi lama)
- Kamus Mini
- Analisis Nahwu-Sharaf (analisis lama)
- Laboratorium Nahwu-Sharaf (latihan tambahan)
- Listening Corner
- Writing Studio
- Reading Challenge
- Mini Games (Sentence Puzzle, Tebak Jenis Kata, Deteksi Sharaf)
- Post-test
- Hasil Belajar

## Penyimpanan progres
Progres Kamus Mini, latihan baru, dan nilai asesmen disimpan di `localStorage` browser. Data hanya tersimpan pada browser/perangkat yang digunakan dan tidak tersinkronisasi ke perangkat lain. Tombol **Hapus progres lokal** tersedia di Dashboard.

## Audio dan validasi materi
Audio menggunakan Speech Synthesis/Text-to-Speech Arab yang tersedia di perangkat. Kualitas suara dan pelafalan bergantung pada browser/perangkat; audio ini bukan rekaman penutur yang telah ditashih. Materi, contoh, dan kunci jawaban tambahan perlu ditelaah guru/ahli bahasa Arab sebelum digunakan sebagai penilaian formal.

## Menjalankan secara lokal
Dari folder proyek, jalankan:

```bash
npx serve public
```

Lalu buka alamat lokal yang ditampilkan. Alternatifnya, buka `public/index.html` langsung di browser (beberapa fitur audio bergantung pada dukungan browser).

## Deploy ke Vercel
1. Unggah seluruh isi folder proyek ke repository GitHub.
2. Impor repository di Vercel.
3. Pilih Framework Preset `Other`.
4. Root Directory: `./`.
5. Output Directory: `public`.
6. Build Command dapat dikosongkan karena proyek berupa situs statis.
7. Deploy.

Baca `PANDUAN_GITHUB_VERCEL.md` untuk langkah lebih rinci.

## Batasan versi ini
- Tidak ada akun/login atau sinkronisasi database.
- Progres tersimpan lokal di browser.
- Listening menggunakan TTS perangkat, bukan rekaman audio studio.
- Pemeriksaan Writing Studio masih berbasis pola latihan sederhana, bukan penilaian bahasa alami/AI.
- Konten dan kunci jawaban tambahan perlu validasi ahli sebelum dipakai sebagai asesmen resmi.

## Tambahan versi 2.4 — Koleksi 30 Materi
Setiap fitur di bawah ini mendapat blok **Koleksi 30 Materi** di bagian bawah panelnya. Latihan, soal, dan kunci lama tetap berada di atas dan tidak diubah.

| Fitur | Isi 30 materi |
|---|---|
| Laboratorium Nahwu-Sharaf | 30 soal pilihan ganda berpembahasan: Jenis Kata (1–10), Fungsi Nahwu (11–20), Sharaf (21–30) |
| Listening Corner | 30 kalimat/percakapan pendek (audio TTS, putar normal/pelan), soal, lalu teks dan terjemahan terbuka setelah menjawab |
| Reading Challenge | 30 bacaan berharakat, masing-masing 2 pertanyaan pemahaman, audio, dan terjemahan acuan |
| Writing Studio | 30 latihan terjemah, susun kata, dan lengkapi kalimat dengan catatan kaidah; pemeriksaan mengabaikan harakat |

Fitur pendukung: nomor materi 1–30 dengan penanda selesai, filter kelompok, tombol Sebelumnya/Berikutnya, penghitung progres, dan ringkasan progres tambahan di Hasil Belajar. Progres 30 materi disimpan di `localStorage` dengan kunci terpisah (`arabpride.materi30.progress`) sehingga tidak bercampur dengan progres lama; tombol "Hapus progres 30 materi" ada di Hasil Belajar.

Perubahan pada file lama bersifat aditif: dua tag `<script>` di `index.html`, satu baris `window.arabprideMark=mark;` di `arabpride-v2.js`, dan CSS baru di akhir `style.css`.
