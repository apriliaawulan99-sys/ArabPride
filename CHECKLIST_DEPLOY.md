# Checklist Publikasi ArabPride 2.0

## Sebelum unggah
- [ ] ZIP diekstrak.
- [ ] Folder `public` berisi `index.html`, `style.css`, `extra.js`, `enhancements.js`, `arabpride-v2.js`, `materi30-data.js`, dan `materi30.js`.
- [ ] `vercel.json` berada di folder utama.
- [ ] Tidak ada API key atau data pribadi siswa.
- [ ] Materi/kunci jawaban tambahan ditelaah guru bahasa Arab.

## Konfigurasi Vercel
- [ ] Repository GitHub yang benar diimpor.
- [ ] Framework Preset: `Other`.
- [ ] Root Directory: `./`.
- [ ] Output Directory: `public`.
- [ ] Build Command kosong/tidak diperlukan.
- [ ] Deployment berstatus Ready.

## Pengujian setelah deploy
- [ ] Home tampil sebagai halaman pembuka.
- [ ] Navigasi Home, Pre-test, Ruang Baca, Kamus Mini, Analisis, Laboratorium, Listening, Writing, Reading Challenge, Mini Games, Post-test, dan Hasil Belajar berfungsi.
- [ ] Tombol kembali dan Home berfungsi.
- [ ] Seluruh bacaan dan analisis lama tersedia.
- [ ] Pre-test dan Post-test masing-masing 30 soal.
- [ ] Tiga Mini Games lama dapat dimainkan.
- [ ] Pencarian dan favorit Kamus Mini berfungsi.
- [ ] Latihan Laboratorium menampilkan koreksi.
- [ ] Audio Listening dan bacaan dapat diputar bila browser mendukung TTS.
- [ ] Latihan Writing menampilkan umpan balik.
- [ ] Reading Challenge dapat memuat bacaan dan memeriksa jawaban.
- [ ] Dashboard menampilkan nilai dan progres yang tersimpan.
- [ ] Progres tetap ada setelah halaman dimuat ulang pada browser yang sama.
- [ ] Tampilan diuji di laptop dan HP.

## Catatan penggunaan
- Progres `localStorage` hanya ada di browser/perangkat tersebut; bukan database atau akun.
- TTS berbeda kualitasnya menurut perangkat dan bukan rekaman penutur yang telah ditashih.
- Pemeriksaan Writing masih berupa latihan pola sederhana.
- Validasi materi dan kunci jawaban oleh guru/ahli tetap diperlukan sebelum asesmen formal.


## Pemeriksaan navigasi Home-first (ArabPride 2.1)
- [x] Menu fitur tidak ditampilkan sebagai panel navigasi di bagian atas halaman.
- [x] Home menjadi pusat akses melalui kartu fitur yang dikelompokkan.
- [x] Kartu Home membuka tampilan fitur tersendiri.
- [x] Tombol Kembali dan Beranda tersedia pada halaman fitur.
- [x] Logo header mengarah kembali ke Home.
- [ ] Laboratorium, Listening Corner, Reading Challenge, dan Writing Studio masing-masing menampilkan Koleksi 30 Materi (nomor 1–30 dapat dibuka).
- [ ] Progres 30 materi tetap tersimpan setelah halaman dimuat ulang dan tampil di Hasil Belajar.
- [ ] Seluruh 120 materi baru ditelaah guru/ahli bahasa Arab sebelum dipakai sebagai penilaian resmi.

## Pemeriksaan Portal Siswa & Guru (ArabPride 2.5)
- [ ] Kunjungan pertama menampilkan portal dengan pilihan Siswa dan Guru.
- [ ] Masuk siswa (nama + kelas) membuka halaman pembuka; chip nama tampil di header.
- [ ] Keluar lalu masuk sebagai siswa lain: progres tidak tercampur; masuk kembali dengan nama sama memulihkan progres.
- [ ] Menu **Kirim progres ke guru** mengunduh file .json dan menampilkan kode.
- [ ] Masuk guru dengan kode bawaan berhasil; kode salah ditolak.
- [ ] **Kode akses guru bawaan sudah diganti** (lihat README).
- [ ] Impor file/kode progres menambah siswa pada rekap; unduh CSV berfungsi.
- [ ] Semua fitur lama (Home, 11 fitur, 120 materi tambahan, Dashboard) tetap berfungsi setelah masuk.

## Pemeriksaan Alur Belajar Terpandu (ArabPride 2.6)
- [ ] Siswa baru melihat banner "Mulai dari Pre-test" dan lencana "Mulai di sini" pada Pre-test.
- [ ] Setelah Pre-test dikerjakan, banner pindah ke tahap "jelajahi fitur" dan menyarankan fitur berikutnya.
- [ ] Menekan Post-test lebih awal menampilkan peringatan; "Tetap lanjut Post-test" tetap membuka Post-test.
- [ ] Setelah semua fitur belajar selesai, Post-test terbuka tanpa peringatan.
- [ ] Setelah Post-test, banner menampilkan selisih nilai dan mengarah ke Dashboard Perkembangan.
- [ ] Akun Guru tidak melihat banner, lencana, maupun peringatan.
- [ ] Semua fitur lama tetap berfungsi.
