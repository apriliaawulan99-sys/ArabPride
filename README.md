# ArabPride — Starter Website (GitHub + Vercel)

Paket ini berisi prototipe awal ArabPride dan panduan publikasi melalui GitHub dan Vercel.

## Isi paket
- `public/index.html` — halaman dan konten belajar.
- `public/style.css` — desain responsif.
- `public/app.js` — skrip kuis lama yang dipertahankan untuk kompatibilitas.
- `public/extra.js` — materi tambahan, pre-test/post-test, tiga mini games, dan hasil belajar.
- `public/enhancements.js` — audio bacaan, analisis tambahan, serta navigasi halaman ArabPride.
- `vercel.json` — konfigurasi situs statis.
- `PANDUAN_GITHUB_VERCEL.md` — petunjuk lengkap.
- `CHECKLIST_DEPLOY.md` — checklist publikasi.

## Pratinjau
Buka `public/index.html` di browser. Untuk server lokal, pasang Node.js lalu jalankan `npx serve public` dari folder proyek.

## Batasan prototipe
Navigasi, materi, dan kuis pilihan ganda berjalan di browser. Login, database, penyimpanan progres, rekaman audio, speech-to-text, dan panel guru belum dibuat. Jangan masukkan data pribadi siswa. Validasi materi dan kunci jawaban bersama guru/ahli bahasa Arab sebelum digunakan.

## Pembaruan alur dan interaksi
- Pre-test tampil pertama sebelum Ruang Baca; Post-test menjadi sesi kelima setelah Mini Games.
- Audio bacaan menggunakan Speech Synthesis browser dengan locale Arab Saudi (ar-SA); ketersediaan suara bergantung pada perangkat/browser.
- Mini Games terdiri dari 3 permainan dengan 10 soal masing-masing. Sentence Puzzle menyediakan bank potongan kata, ruang susun, pemeriksaan, dan menu kunci jawaban terpisah.
- Analisis teks tambahan 04–07 disusun per kalimat dan mencantumkan analisis setiap kata yang tersedia dalam data teks.


Pembaruan: 15 soal pada masing-masing dari 3 mini games; pre-test dan post-test masing-masing 30 soal. Audio memakai text-to-speech Arab pada perangkat dengan laju diperlambat. Pelafalan TTS berbeda menurut suara/perangkat dan tidak dapat dijamin sebagai rekaman qari/penutur yang tervalidasi; untuk akurasi mutlak gunakan rekaman audio Arab berharakat yang telah diperiksa ahli.


## Navigasi versi revisi
Home kini menjadi halaman pembuka tersendiri. Navigasi utama selalu tersedia untuk membuka Home, Pre-test, Ruang Baca, Analisis Nahwu-Sharaf, Mini Games, Post-test, dan Hasil Belajar. Setiap bagian ditampilkan sebagai halaman/tampilan terpisah; halaman permainan individual juga memiliki tombol kembali. Seluruh konten belajar dan tiga permainan yang sudah tersedia dipertahankan.
