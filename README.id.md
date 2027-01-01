<div align="center">

<img src="docs/images/hero.id.svg" width="100%" alt="AIO untuk Claude Code. Satu perintah. 34.707 skill. Hanya yang tepat.">

<br>

[![check](https://github.com/rayrxn/aio/actions/workflows/check.yml/badge.svg)](https://github.com/rayrxn/aio/actions/workflows/check.yml)
![34.707 skill](https://img.shields.io/badge/skill-34.707-6ea0ff)
![1.958 repositori](https://img.shields.io/badge/repositori-1.958-6ea0ff)
[![Lisensi MIT](https://img.shields.io/badge/lisensi-MIT-3fa66b)](LICENSE)

[English](README.md) · **Bahasa Indonesia**

[Pasang](#pasang) · [Kenapa AIO](#kenapa-aio) · [Yang bisa dibuat](#yang-bisa-kamu-buat) · [Angka](#angkanya) · [Mode hemat](#mode-hemat) · [Perpustakaan](#perpustakaan) · [Keamanan](#apakah-aman) · [Tanya jawab](#tanya-jawab)

</div>

Claude jauh lebih hebat mengerjakan sesuatu kalau punya skill yang tepat: panduan dari orang yang ahli di bidang itu, yang diikuti Claude sambil bekerja. Ribuan skill tersedia gratis di GitHub. Yang sulit adalah menemukan yang pas.

**AIO yang mencarikannya.** Tulis keinginanmu dengan bahasa biasa. Claude mencari di 34.707 skill, memuat beberapa yang cocok, mengerjakan tugasnya, lalu membuka atau menjalankan hasilnya untuk memeriksa.

```
/aio pitch deck untuk startup saya
```

<table>
<tr>
<td align="center" width="25%"><h3>34.707</h3>skill siap pakai<br><sub>44 kategori, 1.958 repositori</sub></td>
<td align="center" width="25%"><h3>2.100×</h3>lebih ringan daripada memuat semua nama<br><sub>781 token, bukan 1,64 juta</sub></td>
<td align="center" width="25%"><h3>31 ms</h3>untuk mencari di semuanya<br><sub>di komputermu sendiri</sub></td>
<td align="center" width="25%"><h3>0,4 dtk</h3>untuk mengambil tiga skill<br><sub>langsung dari pembuatnya</sub></td>
</tr>
</table>

<div align="center"><sub>Hasil ukur nyata yang bisa <a href="docs/benchmarks.md">kamu ulangi sendiri</a>.</sub></div>

## Kenapa AIO

| | Mencari skill sendiri | Dengan AIO |
|---|---|---|
| **Mencari** | Menjelajah GitHub, membuka dan membandingkan repositori | Satu kalimat, 31 ms |
| **Memilih** | Membaca satu per satu lalu menebak | Claude memilih yang cocok dengan tugasmu |
| **Memasang** | Menyalin file untuk tiap skill | Tidak perlu. Simpan favoritmu dengan satu tekan |
| **Konteks** | Setiap skill terpasang memakan tempat di setiap pesan | 781 token, sebesar apa pun perpustakaannya |
| **Menggabungkan** | Dimuat satu per satu | Sampai 10 skill sekaligus |
| **Memeriksa** | Kamu sendiri | Claude membuka atau menjalankan hasilnya |
| **Limit** | Baru tahu saat habis | Terlihat langsung, dengan tiga mode hemat |

**Dibuat untuk** siapa saja yang berkarya dengan Claude Code: developer, desainer, pendiri usaha, marketer, pelajar, pembuat game, dan semua yang lebih suka menjelaskan hasil daripada berburu alat.

## Pasang

```bash
claude plugin marketplace add rayrxn/aio
claude plugin install skill-pilot@aio
```

Buka sesi baru dan ketik `/aio menu`. Kamu perlu Claude Code versi terbaru.

<details>
<summary>Pasang dari dalam Claude Code, atau perbarui</summary>

```
/plugin install skill-pilot --marketplace rayrxn/aio
```

Untuk memperbarui dari versi sebelumnya:

```bash
claude plugin marketplace update aio
claude plugin update skill-pilot@aio
```

</details>

<img src="docs/images/overview.png" width="100%" alt="Panel AIO: mode hemat di kiri, perpustakaan skill dengan dua skill terpilih di kanan">

<div align="center"><sub>Panel samping dengan data contoh. Tersedia juga dalam bahasa Indonesia.</sub></div>

## Yang bisa kamu buat

Semua ini sudah punya skill di perpustakaan. Salin satu, lalu ganti kata-katanya:

| Kamu mau | Ketik | Salah satu skill di dalamnya |
|---|---|---|
| Slide | `/aio pitch deck untuk startup saya` | [`pitch-deck`](https://github.com/anthropics/financial-services) |
| Website yang menjual | `/aio periksa landing page saya dan perbaiki` | [`landing-page-conversion-audit`](https://github.com/github/awesome-copilot) |
| Brand yang konsisten | `/aio panduan brand untuk kedai kopi saya` | [`brand-guidelines`](https://github.com/anthropics/skills) |
| Pembayaran | `/aio pasang checkout Stripe di toko saya` | [`stripe-best-practices`](https://github.com/stripe/ai) |
| Kontrak diperiksa | `/aio periksa kontrak ini dan tulis risikonya` | [`review-contract`](https://github.com/anthropics/knowledge-work-plugins) |
| Kode lebih aman | `/aio periksa keamanan proyek ini` | [`security-review`](https://github.com/getsentry/skills) |
| Jawaban dari data | `/aio analisis sales.csv dan buat grafik trennya` | [`data-analysis`](https://github.com/bytedance/deer-flow) |
| Podcast | `/aio episode podcast dari artikel ini` | [`podcast-generation`](https://github.com/bytedance/deer-flow) |
| Video | `/aio naskah YouTube tentang kopi rumahan` | [`youtube-script-writer`](https://github.com/aiskillstore/marketplace) |
| Pekerjaan baru | `/aio perbaiki CV saya untuk posisi desainer` | [`resume-bullet-writer`](https://github.com/davila7/claude-code-templates) |
| Game Roblox | `/aio simpan progres pemain di game Roblox saya` | [`roblox-datastores`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) |
| Aplikasi iPhone | `/aio tambah gestur geser di aplikasi SwiftUI saya` | [`swiftui-gestures`](https://github.com/dpearson2699/swift-ios-skills) |

## Yang terjadi saat kamu mengetik /aio

Kamu tidak perlu memilih skill. Semua ini berjalan sendiri:

| Langkah | Yang dilakukan Claude | Waktu | Token |
|---|---|---|---|
| 1 | Membaca petunjuk AIO | | sekitar 1.100 |
| 2 | Mencari di 34.707 skill di komputermu | 31 ms | sekitar 520 untuk 8 hasil |
| 3 | Mengambil yang cocok, diperiksa dari pola berbahaya | 0,4 detik untuk tiga | sekitar 2.000 per skill |
| 4 | Mengerjakan tugas | tergantung tugas | tergantung tugas |
| 5 | Membuka atau menjalankan hasilnya untuk memeriksa | tergantung tugas | tergantung tugas |

Tugas dengan tiga skill dimulai dengan sekitar 8.500 token panduan. 34.704 skill lainnya tidak memakan apa pun, karena tetap di GitHub sampai dibutuhkan.

Mencari dan mengambil skill butuh kurang dari setengah detik. Sisa waktunya dipakai untuk tugasmu.

## Angkanya

**Seluruh perpustakaan seharga satu catatan pendek.**

<img src="docs/images/context.id.svg" width="100%" alt="Token di setiap pesan: 1.640.000 untuk nama dan penjelasan semua skill, 781 untuk AIO">

Setiap skill yang terpasang menaruh nama dan penjelasannya di konteks Claude, dipakai atau tidak: sekitar 47 token per skill. Kalau semua 34.707 dipasang, 1,64 juta token sudah terpakai sebelum kamu mengetik apa pun. AIO hanya menambah 781, dan angkanya tetap walau perpustakaannya bertambah.

Konteks yang lega berarti percakapan lebih panjang, lebih banyak file milikmu yang terbaca, dan limit tidak habis untuk skill yang tidak kamu pakai.

## Mode hemat

**Strict memakai 81% lebih sedikit token untuk tugas yang sama.** Ini hasil ukur, bukan perkiraan: sesi Claude Code asli di komputer dengan 34 konektor (server MCP) serta daftar skill dan agen yang panjang.

<img src="docs/images/saver.id.svg" width="100%" alt="Token untuk tugas empat langkah yang sama: mati 322.600, Low 322.000, Balance 173.500, Strict 61.200">

| Level | Awal sesi | Seluruh tugas uji | Token yang dihemat | Paling cocok untuk |
|---|---|---|---|---|
| Mati | 74.300 | 322.600 | | Belajar, penjelasan panjang |
| **Low** | 74.300 | 322.000 | sekitar 0% | Jawaban lebih pendek, sisanya sama |
| **Balance** | 38.600 | 173.500 | **46%** | Membuat sesuatu, hampir setiap saat |
| **Strict** | **13.000** | **61.200** | **81%** | Bikin limit awet |

Dengan Claude Opus, awal sesi 73.400 token saat mati dan 12.500 dengan Strict: **83% lebih hemat**.

<details>
<summary><b>Cara mengukurnya</b></summary>

Tiap level mendapat tugas yang sama: tiga perintah berurutan, lalu jawaban pendek. Yang dihitung adalah semua token input di tiap langkah, termasuk yang dari cache, sesuai laporan Claude Code. Awal sesi adalah rata-rata dua sesi per level, tugasnya satu kali penuh per level, keduanya dengan Claude Haiku pada 1 Januari 2027. Opus satu kali awal sesi per kondisi.

Ini token, bukan persen limit paketmu: Anthropic tidak membuka cara menghitung limit. Hematnya paling besar kalau konektor, plugin, dan skill-mu banyak, dan persentasenya mengecil saat percakapan makin panjang. Tugas ujinya hanya butuh jawaban pendek, jadi hemat dari jawaban yang lebih singkat belum termasuk.

</details>

Tekan **Matikan** kapan saja.

| Level | Yang berubah | Akibatnya |
|---|---|---|
| **Low** | Tanpa basa-basi. Konektor kembar disembunyikan. | Hampir tidak terasa |
| **Balance** | Jawaban pendek, kode sekecil mungkin. Konektor besar yang 14 hari tidak dipakai disembunyikan. Keterangan skill dan agen serta output perintah yang panjang diringkas. | Penjelasan lebih sedikit. Konektor tersembunyi harus dinyalakan dulu sebelum dipakai. |
| **Strict** | Jawaban sangat singkat. Semua konektor yang 7 hari tidak dipakai disembunyikan beserta petunjuknya. Skill, agen, dan alat hanya ditulis namanya atau ditemukan lewat pencarian, lalu dimuat saat perlu. Petunjuk konektor datang saat pertama dipakai. Output perintah yang panjang dan teks awal dari plugin lain dipotong. | Tanpa penjelasan, pilihan lain, atau subagen kecuali diminta. Alat atau skill bisa butuh satu langkah tambahan saat pertama dipakai. Panel tidak menampilkan sisa waktu. |

Claude diminta tidak pernah memendekkan kode, perintah, teks error, peringatan keamanan, pemeriksaan input, atau tes. Saat output perintah yang panjang dipotong, awal dan akhirnya tetap ada, ditambah baris di tengah yang menyebut masalah, sejauh muat.

Begitu percakapan lewat 150.000 token, AIO menyarankan `/clear` untuk tugas berikutnya.

Mode ini juga mencegah konektor (server MCP) menumpuk. Panel menampilkan setiap konektor yang disembunyikan beserta konteks yang dilegakan, dan satu tekan mengembalikannya.

### Matikan yang tidak kamu pakai

Tiap plugin dan skill menambah bacaan Claude. Buka `/aio menu`, lalu **Skill**, lalu **Nyala/Mati**:

- Matikan dan nyalakan satu plugin atau satu skill
- **Matikan semua** dengan satu tekan. Penghemat token (Ponytail, Caveman, Headroom) dan AIO tetap nyala
- **Nyalakan lagi** mengembalikan plugin yang kamu matikan di sini

Tidak ada yang dihapus. Plugin diubah di file setelan Claude Code sendiri, dan salinannya disimpan di sebelahnya. Berlaku mulai sesi berikutnya.

Ganti level di awal sesi. Kalau diganti di tengah, Claude membaca ulang seluruh percakapan satu kali.

## Perpustakaan

<img src="docs/images/categories.id.svg" width="100%" alt="Jumlah skill di tiap 44 kategori">

Slide, desain, kode, keuangan, video, game, hukum, kesehatan: kalau dikerjakan di komputer, kemungkinan besar ada skill-nya di sini. Cari di panel, atau biarkan Claude yang mencari.

**1.770 di antaranya langsung dari tim resmi**, dan panel menandainya dengan **Resmi**. Beberapa repositori di dalamnya:

[Anthropic](https://github.com/anthropics/knowledge-work-plugins) · [Google](https://github.com/google/skills) · [Microsoft](https://github.com/microsoft/skills) · [OpenAI](https://github.com/openai/skills) · [Cloudflare](https://github.com/cloudflare/skills) · [Stripe](https://github.com/stripe/ai) · [Figma](https://github.com/figma/mcp-server-guide) · [Flutter](https://github.com/flutter/agent-plugins) · [Hugging Face](https://github.com/huggingface/skills) · [WordPress](https://github.com/WordPress/agent-skills) · [Firebase](https://github.com/firebase/agent-skills) · [Sentry](https://github.com/getsentry/skills) · [Twilio](https://github.com/twilio/ai) · [HashiCorp](https://github.com/hashicorp/agent-skills) · [MongoDB](https://github.com/mongodb/agent-skills) · [ElevenLabs](https://github.com/elevenlabs/skills)

<sub>Nama menunjukkan siapa yang menerbitkan skill, bukan dukungan perusahaan itu untuk AIO.</sub>

### Pakai satu, atau banyak


- **Pakai beberapa sekaligus.** Pilih skill desain, skill tulisan, dan skill slide, lalu tekan **Pakai bersama**. Paling banyak 10.
- **Simpan yang bagus.** **Pasang** menyimpan skill ke folder skill milikmu beserta file teks di sebelahnya, dan tetap bisa dipakai tanpa AIO. Gambar dan file biner lain tidak ikut, dan panel memberi tahu kalau itu terjadi.

### Dipilih, bukan ditumpuk

Kami memeriksa 173.554 file skill dan menyimpan satu dari lima. Salinan persis, tes, templat, file yang belum jadi, dan teks berbahaya tidak ikut, jadi pencarianmu berisi skill yang layak dipakai.

<img src="docs/images/funnel.id.svg" width="100%" alt="173.554 file SKILL.md ditemukan, 139.042 setelah salinan persis dibuang, 34.707 masuk perpustakaan">

## Perintah

| Ketik | Hasilnya |
|---|---|
| `/aio <tugas>` | Mencari skill, mengerjakan, lalu memeriksa hasil |
| `/aio rencana <tugas>` | Membuat rencana dulu, belum mengubah apa pun |
| `/aio cepat <tugas>` | Memakai satu skill saja, lebih hemat limit |
| `/aio pasang <skill>` | Menyimpan skill dari perpustakaan secara permanen |
| `/aio lanjut` | Meneruskan pekerjaan terakhir |
| `/aio cek` | Memeriksa hasil terakhir dan memperbaikinya |
| `/aio menu` | Membuka panel samping |

<details>
<summary><b>Semua isi panel samping</b></summary>

| Tab | Isinya |
|---|---|
| **Ringkasan** | Yang sedang dikerjakan Claude, mode hemat, sisa limit, jam reset, dan langkah berikutnya |
| **Tugas** | Daftar tugas yang bisa dikerjakan Claude berurutan, dan contoh perintah siap pakai |
| **Skill** | Skill yang terpasang dan seluruh perpustakaan, dengan pencarian dan 44 kategori |
| **Biaya** | Paket kamu, pemakaian yang sama di Pro, Max, dan Ultra, serta perkiraan harga API |
| **Statistik** | Limit per hari, isi konteks, dan file yang diubah |
| **Atur** | Bahasa Indonesia atau Inggris, paket, dan notifikasi |

</details>

Baru pertama kali? Baca [tutorial langkah demi langkah](docs/tutorial-id.txt).

## Apakah aman?

Setiap skill melewati gerbang yang sama sebelum dibaca Claude:

- **Dikunci.** Setiap skill menunjuk ke satu versi persis, jadi isinya tidak bisa berubah setelah disaring.
- **Disaring dua kali.** Semuanya diperiksa dari pola berbahaya yang dikenal, lalu diperiksa lagi saat dimuat. Pembaruan terakhir menolak 291.
- **Dilucuti saat dipasang.** Skill yang dipasang kehilangan hook, izin alat, dan perintah otomatisnya. Skill yang sudah kamu punya tidak pernah ditimpa.
- **Kamu yang memutuskan.** Claude diminta bertanya sebelum memasang atau menjalankan sesuatu dari skill. Pemeriksaan otomatis tidak bisa menangkap semuanya, jadi baca dulu sebelum setuju.

Menemukan skill yang buruk? [Laporkan](https://github.com/rayrxn/aio/issues/new/choose).

## Privasi

**Tanpa server. Tanpa pelacakan. Tanpa akun.** Tugas dan statistik disimpan di komputermu. Untuk mengenali paket, panel membaca `.claude.json` dan hanya mengambil nama paketnya. Halaman Nyala/Mati membaca `settings.json` Claude Code, dan hanya mengubah daftar plugin di dalamnya saat kamu menekan tombol di sana. Memuat atau memasang skill dari perpustakaan berarti mengakses GitHub.

## Tanya jawab

<details>
<summary><b>Apakah saya harus tahu skill mana yang dipakai?</b></summary>

Tidak. Jelaskan hasil yang kamu mau. Claude mencari, memilih, lalu memberi tahu dalam satu baris skill apa yang dipakai dan dari mana asalnya.

</details>

<details>
<summary><b>Apakah 34.707 skill membuat Claude lambat?</b></summary>

Tidak. Yang ada di komputermu hanya indeksnya, dan dibuka sekali per sesi dalam sekitar 0,1 detik. Claude baru melihat isi skill setelah skill itu dipilih.

</details>

<details>
<summary><b>Bisa pakai skill milik sendiri juga?</b></summary>

Bisa. Claude melihat skill yang sudah terpasang lebih dulu, lalu memakai perpustakaan untuk yang belum ada.

</details>

<details>
<summary><b>Mode hemat mana yang sebaiknya dipilih?</b></summary>

Mulai dari Balance. Pakai Low kalau kamu suka penjelasan, dan Strict saat limit hampir habis. Gantilah di awal sesi, karena mengganti di tengah membuat Claude membaca ulang seluruh percakapan satu kali.

</details>

<details>
<summary><b>Apakah berbayar?</b></summary>

AIO gratis dan open source. Kamu butuh Claude Code, dan tugasmu memakai limit seperti biasa. Angka biaya di panel adalah perkiraan harga API, bukan tagihan.

</details>

<details>
<summary><b>Bisa mengerjakan daftar tugas sendiri?</b></summary>

Bisa. Tambahkan tugas di tab **Tugas** lalu jalankan antreannya. Antrean berhenti di persentase limit yang kamu pilih, atau saat Claude perlu bertanya.

</details>

<details>
<summary><b>Bagaimana cara menghapusnya?</b></summary>

```bash
claude plugin uninstall skill-pilot@aio
```

Skill yang kamu pasang dari perpustakaan tetap ada di folder skill milikmu.

</details>

## Bantu AIO berkembang

Kalau AIO menghemat waktumu, satu bintang membantu orang lain menemukannya. Tahu skill yang layak masuk? [Usulkan di sini](https://github.com/rayrxn/aio/issues/new/choose).

## Ikut membantu

Usulan skill, laporan bug, dan terjemahan sangat diterima. Lihat [CONTRIBUTING.md](CONTRIBUTING.md).

## Kredit dan lisensi

AIO ada berkat para pembuat 1.958 repositori di perpustakaan. Lihat [semua sumber dan lisensinya](library/SOURCES.md). 129 di antaranya tidak mencantumkan lisensi dan ditandai `none`; tanya pembuatnya dulu sebelum memakai ulang atau memasangnya. Setiap skill tetap memakai lisensinya sendiri; kode di repositori ini berlisensi [MIT](LICENSE). Dibuat dengan Claude Code. AIO adalah proyek independen, bukan produk Anthropic.
