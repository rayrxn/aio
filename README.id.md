# AIO untuk Claude Code

**Satu perintah. 5.000 skill. Claude memilih yang tepat.**

[Read in English](README.md)

Ketik `/aio` lalu apa yang kamu mau. Claude mencari di perpustakaan berisi 5.000 skill, memuat yang cocok saja, mengerjakan tugasnya, lalu memeriksa hasilnya.

```
/aio buat website untuk kedai kopi saya
```

## Pasang

Di terminal, jalankan `claude`, lalu ketik:

```
/plugin install skill-pilot --marketplace rayrxn/aio
```

Setelah itu buka sesi baru dan ketik `/aio menu`. Kamu perlu Claude Code versi terbaru.

## Perintah

| Ketik | Hasilnya |
|---|---|
| `/aio <tugas>` | Mencari skill, mengerjakan, lalu memeriksa hasil |
| `/aio rencana <tugas>` | Membuat rencana dulu, belum mengubah apa pun |
| `/aio cepat <tugas>` | Memakai satu skill saja, lebih hemat limit |
| `/aio lanjut` | Meneruskan pekerjaan terakhir |
| `/aio cek` | Memeriksa hasil terakhir dan memperbaikinya |
| `/aio menu` | Membuka panel samping |

## Panel samping

- **Ringkasan**: yang sedang dikerjakan Claude, sisa limit, jam reset, dan langkah berikutnya
- **Tugas**: daftar tugas yang bisa dikerjakan Claude berurutan, dan contoh perintah siap pakai
- **Skill**: skill yang terpasang dan seluruh perpustakaan, dengan pencarian dan 18 kategori
- **Biaya**: paket kamu, pemakaian yang sama di Pro, Max, dan Ultra, serta perkiraan harga API
- **Statistik**: limit per hari, isi konteks, dan file yang diubah
- **Atur**: bahasa Indonesia atau Inggris, paket, dan notifikasi

## Perpustakaan

- 5.000 skill dari 285 repositori. 1.656 di antaranya dari perusahaan pembuat produknya, misalnya Anthropic, Google, Microsoft, Stripe, dan Vercel.
- Ini indeks, bukan salinan. Skill diambil dari repositori aslinya saat dibutuhkan, jadi 5.000 skill tidak memenuhi konteks. Perlu koneksi internet.
- Setiap skill dikunci ke satu commit, jadi isinya tidak bisa berubah setelah disaring.
- Semuanya disaring otomatis dari pola berbahaya yang dikenal, lalu diperiksa lagi saat dimuat. Belum ada orang yang membaca 5.000 skill itu satu per satu. Claude diminta bertanya dulu sebelum memasang atau menjalankan sesuatu dari skill.
- Lihat [semua sumber dan lisensinya](library/SOURCES.md).

## Privasi

Panel ini tidak punya server dan tidak mengirim data pemakaian. Tugas dan statistik disimpan di komputermu. Untuk mengenali paket, panel membaca `.claude.json` dan hanya mengambil nama paketnya. Memuat skill dari perpustakaan berarti mengakses GitHub.

## Perlu diketahui

- Angka biaya adalah perkiraan, bukan tagihan.
- Antrean otomatis memakai limit kamu. Antrean berhenti di persentase yang kamu pilih, atau saat Claude bertanya.
- Ini bukan produk resmi Anthropic.

Proyek ini berlisensi MIT. Setiap skill di perpustakaan tetap memakai lisensinya sendiri.
