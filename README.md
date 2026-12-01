# ArabPride 2.6 — Alur Belajar Terpandu (berbasis 2.5 Portal Siswa & Guru)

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
- `public/portal.js` — portal masuk Siswa/Guru, profil progres per siswa, chip pengguna di header, ekspor progres siswa, dan Panel Guru (rekap, impor, CSV). Dimuat tanpa `defer` sebelum script lain.
- `public/portal.css` — gaya portal, Panel Guru, dan chip pengguna.
- `public/alur.js` — panduan alur belajar di halaman Home: banner empat langkah, lencana pada kartu fitur, dan peringatan lunak sebelum Post-test. Hanya membaca progres; tidak mengubah kode fitur lama.
- `public/alur.css` — gaya banner alur, lencana kartu, dan jendela peringatan.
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

## Alur belajar terpandu
Di halaman pilihan fitur (Home) siswa melihat banner **Alur belajarmu** dengan empat langkah: **Pre-test → Jelajahi fitur belajar → Post-test → Hasil Belajar**. Langkah yang sedang berjalan disorot, dan banner menampilkan satu tombol aksi yang menyesuaikan progres:
1. Pre-test belum dikerjakan → tombol *Mulai Pre-test*.
2. Pre-test selesai, fitur belajar belum lengkap → tombol membuka fitur berikutnya yang belum selesai.
3. Semua fitur belajar selesai → tombol *Kerjakan Post-test*.
4. Post-test selesai → ringkasan naik/turun nilai dan tombol *Buka Dashboard Perkembangan*.

Kartu fitur diberi lencana kecil (*Mulai di sini*, *Berikutnya*, *Setelah belajar*, *Waktunya*, *✓ Selesai*). Fitur belajar yang dihitung sama dengan daftar pada Dashboard Perkembangan: Ruang Baca, Kamus Mini, Laboratorium Nahwu-Sharaf, Listening Corner, Writing Studio, dan Reading Challenge. Analisis Nahwu-Sharaf dan Mini Games bersifat pelengkap dan tidak dihitung.

**Pengunci lunak Post-test.** Jika siswa menekan Post-test sebelum Pre-test dikerjakan atau sebelum semua fitur belajar selesai, muncul jendela peringatan dengan dua pilihan: kembali belajar (diarahkan ke Pre-test atau fitur berikutnya) atau tetap lanjut ke Post-test. Tidak ada fitur yang dikunci. Banner, lencana, dan peringatan tidak ditampilkan untuk akun Guru.

## Portal Siswa & Guru
Saat pertama dibuka, pengunjung memilih **Masuk sebagai Siswa** atau **Masuk sebagai Guru**. Sesudah masuk, halaman pertama (sapaan, quote, tombol Mulai belajar) tampil seperti biasa, dan chip nama muncul di header untuk menu pengguna/keluar.

**Siswa**
- Masuk dengan nama lengkap (wajib) dan kelas (opsional). Progres tiap siswa (Pre/Post-test, kosakata favorit, 120 materi tambahan) disimpan terpisah, sehingga beberapa siswa dapat memakai satu perangkat.
- Masuk lagi dengan nama dan kelas yang sama akan melanjutkan progres sebelumnya (nama + kelas yang sama dianggap siswa yang sama).
- Menu chip **Kirim progres ke guru** menghasilkan file `.json` atau kode teks untuk dikirim ke guru (WhatsApp/email).
- Data progres lama yang sudah ada di browser sebelum portal dipasang otomatis diberikan kepada siswa pertama yang masuk.

**Guru**
- Masuk dengan kode akses guru. **Kode bawaan: `ArabPride@Guru2026` — segera ganti.**
- Panel Guru berisi: ringkasan kelas, tabel rekap (fitur, Pre/Post, selisih, kemajuan tiap 30 materi, terakhir aktif) dengan pencarian dan filter kelas, impor file/kode progres siswa, unduh rekap CSV, dan ganti kode akses.
- Guru juga dapat membuka aplikasi belajar untuk melihat materi; progres pratinjau guru tidak masuk rekap siswa.

**Mengganti kode akses guru**
1. Dari Panel Guru, bagian *Ganti kode akses guru* (berlaku di browser itu saja), atau
2. Berlaku untuk semua pengunjung: buka situs, tekan F12 > Console, ketik `ArabPridePortal.hash('kode-baru-anda')`, salin hasilnya, lalu tempel pada konstanta `TEACHER_HASH` di bagian atas `public/portal.js` dan deploy ulang. (Sesudah itu, kode yang tersimpan lewat cara 1 di browser tertentu tetap mengalahkan kode bawaan di browser tersebut.)

**Batasan penting (situs statis tanpa server)**
- Portal ini adalah pembatas dasar di sisi browser, bukan sistem keamanan akun. Kode guru diperiksa di browser sehingga pengguna yang paham teknis dapat mengakalinya. Jangan menyimpan data sensitif.
- Progres siswa tetap berada di browser/perangkat masing-masing; guru melihat rekap lintas perangkat melalui impor file/kode. Tidak ada sinkronisasi otomatis.
- Menghapus data browser atau memakai mode privat menghapus profil siswa di perangkat itu.
- Untuk akun, nilai, dan rekap kelas yang sungguh-sungguh sinkron dan aman, diperlukan backend/database (misalnya Supabase atau Firebase) pada pengembangan berikutnya.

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
- Portal siswa/guru bersifat lokal di browser (lihat bagian Portal Siswa & Guru); tidak ada akun server atau sinkronisasi database.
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
