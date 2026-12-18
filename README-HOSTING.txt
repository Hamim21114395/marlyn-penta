=========================================================
PANDUAN HOSTING & EDIT WEBSITE
Ulang Tahun ke-24 — Marlyn Pentagraf Agam (30 Januari 2027)
=========================================================

ISI PAKET FOLDER:
- index.html        : Halaman utama website (edisi langsung hari ulang tahun)
- style.css         : Tampilan & animasi tema Golden Hour Senja
- script.js         : Data ucapan, 16 foto galeri, tanggal, musik, kue & 24 doa
- images/           : Semua 16 foto yang sudah dioptimasi & dirapikan orientasinya
                      (ukuran total ~2.09 MB, cepat dibuka di HP!)

YANG DIPERBARUI DI VERSI 4:
- Menghapus hitung mundur (countdown) beserta kode HTML/CSS/JS terkait
- Menyesuaikan seluruh teks agar pas diberikan tepat di hari ulang tahun
  (menghapus istilah "menyambut", "menjelang", "menuju", "lebih awal", atau "nanti")
- Menyederhanakan konfigurasi di script.js (langsung edisi hari-H, 30 Januari 2027)

RIWAYAT VERSI SEBELUMNYA:
- Versi 3: Menambahkan foto ke-16 ("Mahkota Emas") ke kategori Favorit
  (total 16 foto: 2 Masa Kecil, 7 Keseharian, 7 Favorit)
- Versi 2: Menambahkan 5 foto baru (saat itu total 15 foto), memperbaiki tampilan
  flip Kartu Harapan (24 Doa), menghapus bagian "Bonus Kecil", dan memperbarui
  tanggal ulang tahun ke 30 Januari 2027

---------------------------------------------------------
1. CARA BUKA PRATINJAU DI LAPTOP / PC
---------------------------------------------------------
1) Ekstrak (Extract All / Unzip) file website-ultah-marlyn-24-v4.zip
2) Buka folder hasil ekstrak ("website-ultah-marlyn-24")
3) Klik dua kali file "index.html" (otomatis terbuka di browser)

---------------------------------------------------------
2. CARA UBAH TANGGAL, PENGIRIM, SURAT, ATAU DOA
---------------------------------------------------------
Buka file "script.js" dengan Notepad / VS Code, lalu edit bagian paling atas (const CONFIG = { ... }):
- birthdayDisplay   : Teks tanggal yang tampil ("30 Januari 2027")
- editionLabel      : Label kecil di layar amplop pembuka
- heroIntro         : Paragraf pembuka di bagian Hero
- coverNote         : Pesan singkat di amplop pembuka
- senderSignature   : Ubah tanda tangan pengirim surat
- letterDateLabel   : Ubah tanggal/edisi surat jika perlu
- letterParagraphs  : Edit isi paragraf surat ulang tahun
- gallery           : Tambah/edit judul, kategori, catatan, dan posisi crop foto
- wishes            : Edit 24 doa & harapan

---------------------------------------------------------
3. CARA MENGGANTI MUSIK KE LAGU MP3 SENDIRI (OPSIONAL)
---------------------------------------------------------
Secara bawaan, website sudah memiliki alunan kotak musik "Happy Birthday"
otomatis (Web Audio API), sehingga tidak perlu file MP3 tambahan.

Kalau ingin memakai lagu MP3 sendiri:
1) Salin file lagu ke dalam folder yang sama dengan index.html, beri nama: music.mp3
2) Buka "script.js", ubah baris:
   customMusicUrl: "",
   menjadi:
   customMusicUrl: "music.mp3",

---------------------------------------------------------
4. CARA HOSTING SENDIRI (PILIH SALAH SATU)
---------------------------------------------------------

A. Paling Cepat — Netlify Drop (Gratis, 30 detik)
   1) Buka https://app.netlify.com/drop
   2) Login/daftar akun gratis
   3) Drag & drop seluruh folder "website-ultah-marlyn-24" ke halaman Drop
   4) Link https://...netlify.app langsung aktif dan siap dikirim lewat WhatsApp!

B. Gratis Permanen — GitHub Pages
   1) Buat repository baru di GitHub (misalnya: ulang-tahun-marlyn)
   2) Upload isi folder (index.html, style.css, script.js, folder images/)
   3) Masuk Settings -> Pages -> Source: Deploy from a branch -> pilih main / root -> Save
   4) Tunggu ~1 menit, link https://username.github.io/ulang-tahun-marlyn aktif

C. Vercel (Gratis)
   1) Sambungkan repository GitHub ke Vercel atau gunakan Vercel CLI ("vercel --prod")
   2) Framework Preset: Other (Static HTML) -> Deploy

D. Shared Hosting / cPanel
   1) Masuk cPanel -> File Manager -> buka folder "public_html"
      (atau subfolder misal public_html/marlyn24)
   2) Upload file ZIP ini, klik kanan -> Extract
   3) Pastikan file index.html berada langsung di dalam folder tujuan

---------------------------------------------------------
CATATAN THUMBNAIL WHATSAPP (OPSIONAL)
---------------------------------------------------------
Supaya saat link dikirim di WhatsApp muncul foto pratinjau senja di tepi danau,
buka "index.html" dan ganti baris:
  <meta property="og:image" content="images/01-senja-danau.jpg" />
dengan URL lengkap domain kamu, misalnya:
  <meta property="og:image" content="https://namadomainmu.com/images/01-senja-danau.jpg" />
