<div align="center">

<img src=".claude-plugin/icon.svg" width="72" alt="">

# AIO for Claude Code

**Satu perintah. 5.000 skill. Claude memilih yang tepat.**

[![check](https://github.com/rayrxn/aio/actions/workflows/check.yml/badge.svg)](https://github.com/rayrxn/aio/actions/workflows/check.yml)
[![MIT license](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

[English](README.md) · Bahasa Indonesia

<img src="docs/images/overview.png" alt="Panel AIO: ringkasan, biaya, dan perpustakaan skill">

<sub>Panel dengan data contoh. Tampilannya juga tersedia dalam bahasa Indonesia.</sub>

</div>

Skill yang bagus untuk Claude tersebar di ratusan repositori GitHub. Mencari, menilai, dan memasangnya satu per satu makan waktu. Kalau terlalu banyak yang dipasang, konteks Claude cepat penuh.

AIO menggantinya dengan satu perintah. Tulis apa yang kamu mau, lalu Claude mencari di perpustakaan berisi 5.000 skill, memuat beberapa yang cocok saja, mengerjakan tugasnya, dan memeriksa hasilnya.

```
/aio buat website untuk kedai kopi saya
```

## Pasang

Di terminal:

```bash
claude plugin marketplace add rayrxn/aio
claude plugin install skill-pilot@aio
```

Atau di dalam Claude Code:

```
/plugin install skill-pilot --marketplace rayrxn/aio
```

Setelah itu buka sesi baru dan ketik `/aio menu`. Kamu perlu Claude Code versi terbaru.

## Cara kerja

```mermaid
flowchart LR
  A["/aio tugasmu"] --> B["Cari di 5.000 skill<br/>di komputermu"]
  B --> C["Ambil paling banyak 3<br/>dari repositori aslinya"]
  C --> D["Periksa teksnya dari<br/>pola berbahaya"]
  D --> E["Kerjakan tugas"]
  E --> F["Periksa hasil"]
```

Perpustakaannya adalah indeks: nama, penjelasan singkat, dan tautan. Isi skill diambil hanya saat dibutuhkan, jadi skill lainnya tidak memakan konteks.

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

| Tab | Isinya |
|---|---|
| **Ringkasan** | Yang sedang dikerjakan Claude, sisa limit, jam reset, dan langkah berikutnya |
| **Tugas** | Daftar tugas yang bisa dikerjakan Claude berurutan, dan contoh perintah siap pakai |
| **Skill** | Skill yang terpasang dan seluruh perpustakaan, dengan pencarian dan 18 kategori |
| **Biaya** | Paket kamu, pemakaian yang sama di Pro, Max, dan Ultra, serta perkiraan harga API |
| **Statistik** | Limit per hari, isi konteks, dan file yang diubah |
| **Atur** | Bahasa Indonesia atau Inggris, paket, dan notifikasi |

Baru pertama kali? Baca [tutorial langkah demi langkah](docs/tutorial-id.txt).

## Apakah aman?

Skill di sini dibuat oleh banyak orang, jadi ini penting.

- **Dikunci.** Setiap skill menunjuk ke satu commit, jadi isinya tidak bisa berubah setelah disaring.
- **Disaring dua kali.** Semuanya diperiksa otomatis dari pola berbahaya yang dikenal, lalu teksnya diperiksa lagi saat dimuat.
- **Bertanya dulu.** Claude diminta bertanya sebelum memasang atau menjalankan sesuatu dari skill.
- **Tidak sempurna.** Belum ada orang yang membaca 5.000 skill itu satu per satu. Penyaringan otomatis mengurangi risiko, bukan menghilangkannya. Baca dulu sebelum menyetujui permintaan Claude.

Menemukan skill yang buruk? [Laporkan](https://github.com/rayrxn/aio/issues/new/choose).

## Privasi

Tidak ada server dan tidak ada pengiriman data pemakaian. Tugas dan statistik disimpan di komputermu. Untuk mengenali paket, panel membaca `.claude.json` dan hanya mengambil nama paketnya. Memuat skill dari perpustakaan berarti mengakses GitHub.

## Perlu diketahui

- Angka biaya adalah perkiraan, bukan tagihan.
- Antrean otomatis memakai limit kamu. Antrean berhenti di persentase yang kamu pilih, atau saat Claude bertanya.
- AIO masih proyek muda. Kalau ada yang kurang, tolong laporkan.
- Ini bukan produk resmi Anthropic.

## Ikut membantu

Usulan skill, laporan bug, dan terjemahan sangat diterima. Lihat [CONTRIBUTING.md](CONTRIBUTING.md).

## Kredit dan lisensi

AIO ada berkat para pembuat 285 repositori di perpustakaan. Lihat [semua sumber dan lisensinya](library/SOURCES.md). Dua puluh di antaranya tidak mencantumkan lisensi dan ditandai `none`; tanya pembuatnya dulu sebelum memakai ulang teksnya. Setiap skill tetap memakai lisensinya sendiri; kode di repositori ini berlisensi [MIT](LICENSE). Dibuat dengan Claude Code.
