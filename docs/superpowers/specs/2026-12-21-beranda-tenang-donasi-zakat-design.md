# Desain: Beranda yang Teduh, Pop Up Donasi, dan Kalkulator Zakat

Tanggal: 2026-12-21 · Situs: Masjid Jami Sosrohadisewoyo, Ngawi · Konteks produk: `PRODUCT.md`

## 1. Maksud dan alasan

Saat ini situs terasa seperti template startup: gradasi, badge berkedip, huruf 9–11px, lima keluarga font, dan pop up donasi yang muncul sendiri 1,5 detik setelah setiap halaman dibuka. Pemilik ingin situs terasa **teduh dan tenang, seperti masuk masjid, bukan seperti startup**.

Beranda terutama ditujukan untuk **jamaah sekitar Ngawi**, banyak di antaranya sepuh dan membuka situs dari HP. Tujuannya mengajak mereka ikut kajian dan berdonasi. Pengunjung kedua adalah khalayak umum (donatur atau perantau).

Pekerjaan ini terdiri dari empat bagian:
1. Pop up donasi diperbaiki.
2. Kalkulator zakat ditambahkan.
3. Tampilan beranda dirombak supaya tidak terasa generik.
4. Setiap section beranda diberi animasi yang tenang.

## 2. Sasaran, bukan sasaran, dan anti-sasaran

**Sasaran**
- Jamaah sepuh bisa membaca semua teks di HP: teks badan minimal 16px, kontras tinggi, target sentuh besar.
- Donasi mudah ditemukan, tapi tidak pernah menyela.
- Jamaah bisa menghitung zakatnya sendiri lalu langsung membayarnya.
- Beranda punya identitas yang khas untuk masjid ini, tidak bisa dipakai masjid lain begitu saja.

**Bukan sasaran**
- Halaman wedding, sewa ruangan, MJS Edukasi, TPA, dan admin TPA tidak diredesign. Halaman-halaman itu harus tetap tampil dan berfungsi seperti sekarang.
- Tidak ada payment gateway atau donasi otomatis bulanan.
- Tidak ada jadwal kajian di beranda (keputusan pemilik).
- Angka acuan zakat tidak diambil otomatis dari internet.

**Anti-sasaran (gagal meskipun secara teknis berjalan)**
- Situs masih terasa seperti startup: gradasi, glow, badge berkedip, kartu bertumpuk.
- Animasi membajak guliran atau membingungkan jamaah lansia.
- Ada angka atau klaim yang tidak nyata, misalnya "1.000+ penerima manfaat".
- Ada nomor rekening palsu yang bisa ditransfer.
- Fitur TPA, admin, atau wedding rusak.

## 3. Batasan

- **Tidak boleh diubah:** keempat nomor rekening BSI (Operasional 7271613638, BUMM 7271614122, Investasi/Wakaf 7271613983, Event 7271613851) dan nomor WhatsApp donasi `6287894416915`.
- **Alur pembayaran tetap:** transfer ke rekening BSI masjid, lalu konfirmasi lewat WhatsApp.
- **Stack yang sudah ada:** Vite, React, Tailwind v4, shadcn/Radix, `motion`, dan `gsap`. Tidak menambah framework baru.
- **Deploy:** situs live di Vercel dan push ke GitHub langsung men-deploy. Jangan commit atau push tanpa persetujuan pemilik.
- **Gerak:** wajib menghormati `prefers-reduced-motion`.
- **Proses desain:** visual dan animasi dikerjakan dengan skill Impeccable. Arah visual dipilih lewat ronde `concept-seed` milik Impeccable sebelum ada kode visual.

## 4. Pendekatan yang dipertimbangkan

| Pendekatan | Ringkasan | Kelebihan dan kekurangan |
|---|---|---|
| **1. Pecah komponen (dipilih)** | Beranda, navbar, footer, pop up, dan halaman zakat dipindah ke komponen baru. View lain tetap di `App.tsx`. | Gaya baru bisa diisolasi dan halaman lain aman. Perlu teliti saat memindahkan sekitar 1.200 baris beranda beserta sambungannya. |
| 2. Edit langsung di `App.tsx` | Struktur tetap. | File makin besar, dan gaya baru sulit dicegah bocor ke halaman lain. |
| 3. Router terpisah | Beranda jadi route `react-router`. | Paling bersih, tapi navigasi `currentView` dan hash (`#admin-tpa`, `#tpa-daftar`) harus diubah, padahal fitur itu justru ingin dijaga. |

Pemilik memilih **pendekatan 1**.

## 5. Keputusan yang sudah disepakati

### 5.1 Cakupan
- **Dirombak:** beranda, navbar bersama, dan footer bersama, ditambah pop up donasi dan halaman zakat yang baru.
- **Tidak disentuh secara visual:** isi halaman wedding (termasuk footer hitamnya sendiri), sewa ruangan, edukasi, TPA, dan admin.
- **Bagian bersama ikut gaya baru di semua view tempat bagian itu muncul** (disetujui saat memilih cakupan A, "ikut gaya baru karena muncul di mana-mana"):
  - Navbar.
  - Footer global (`App.tsx` sekitar baris 4046–4181). Footer ini tampil di semua view kecuali `tpa-mjs` dan `admin-tpa`: beranda, sewa, edukasi, wedding, dan zakat.
- *Keputusan builder (Claude):* wedding saat ini menampilkan dua footer, yaitu footer hitamnya sendiri dan footer global. Keduanya dibiarkan apa adanya, karena isi halaman wedding tidak disentuh. Footer lama tidak dipertahankan di mana pun, sehingga tombol "Donasi Sekarang" di footer ikut membuka pop up.

### 5.2 Rasa visual
Teduh dan tenang: ritme pelan, ruang lega, satu fokus per layar, huruf besar yang enak dibaca. Usulan jangkar identitas adalah gedung masjid ini sendiri, yaitu **fasad mashrabiya putih yang mengukir cahaya menjadi bayangan geometris**, bukan motif Islami generik. Arah visual final (palet, huruf, komposisi) **belum dipilih**. Itu langkah pertama implementasi (lihat §6, Fase 1).

Fakta yang sudah pasti:
- Huruf Playfair Display, Plus Jakarta Sans, DM Serif, dan DM Sans termasuk daftar "default AI" Impeccable. Untuk gaya baru, keempatnya diganti kecuali ada alasan kuat.
- Baloo 2 tetap dimuat karena dipakai TPA.
- Font lama yang masih dipakai halaman lain tidak boleh dihapus dari pemuatan.

### 5.3 Pop up donasi
- **Tidak muncul otomatis.** Pemicu `setTimeout` 1,5 detik di `App.tsx` (sekitar baris 710) dihapus.
- Pop up terbuka **hanya** dari tombol Donasi. Semua tombol Donasi (navbar desktop "DONASI", menu HP "DONASI SEKARANG", tombol di section donasi, CTA, dan footer) membuka pop up, tidak lagi langsung ke WhatsApp.
- **Dua langkah:**
  1. *Mau berdonasi untuk apa?* Pilih satu tujuan, lalu isi nominal (boleh dilewati). Pilihan nominal: 50rb, 100rb, 250rb, atau "Lainnya" (isian bebas).
  2. *Transfer ke rekening ini.* Tampil bank, nomor rekening, dan nama penerima dengan tombol Salin, lalu tombol "Konfirmasi lewat WhatsApp" dan tombol Kembali.
- **Pemetaan tujuan ke rekening:**

  | Tujuan (bahasa jamaah) | Rekening |
  |---|---|
  | Infak & sedekah masjid | Operasional 7271613638 |
  | Wakaf & pembangunan | Investasi/Wakaf 7271613983 |
  | Santunan yatim & qurban | Event 7271613851 |
  | Zakat | Rekening Zakat (placeholder, lihat di bawah) |

- **BUMM tidak tampil di pop up.** Rekening itu untuk pembayaran layanan (sewa, umrah, tahsin online), bukan donasi. BUMM dipindah ke footer bersama dengan label "Pembayaran layanan masjid", sehingga terlihat juga oleh pengunjung halaman sewa dan wedding.
- **Rekening Zakat (placeholder):** ada di data dengan nomor kosong (`null`). Selama kosong, langkah 2 menampilkan "Rekening zakat sedang disiapkan pengurus" tanpa nomor dan tanpa tombol salin. Tombol konfirmasi WhatsApp tetap berfungsi. **Jangan pernah menampilkan nomor palsu.** Begitu nomor diisi di satu tempat dalam data, tampilannya otomatis menjadi rekening biasa.
- **Pesan WhatsApp** wajib menyebut tujuan, nominal (kalau diisi), dan nama serta nomor rekening. Ini sekaligus memperbaiki bug: `handleWhatsAppDonation` (sekitar baris 892) sekarang hanya membaca nominal, sehingga rekening yang dikirim dari section donasi (sekitar baris 3802) terbuang.
- **Aksesibilitas:** memakai Radix Dialog (Esc menutup, fokus terkunci, judul untuk pembaca layar). Semua teks minimal 16px. Gaya template lama dihapus: dua kartu bertumpuk, `animate-pulse`, gradasi, backdrop-blur, dan judul "Bukan sekadar donasi…".
- **Bisa dibuka dengan isi awal:** pop up menerima tujuan dan nominal awal. Dipakai oleh section donasi (tujuan sudah terpilih) dan oleh kalkulator zakat (tujuan "Zakat" dan nominal hasil hitung).

### 5.4 Kalkulator zakat
- **Halaman sendiri**, view baru `zakat` yang bisa dibuka langsung lewat hash `#zakat`, mengikuti pola `#tpa-daftar`. Supaya mudah dibagikan di grup WhatsApp.
- **Pintu masuk:** ajakan "Hitung zakat Anda" di section donasi beranda, dan tautan di menu Baitul Mal (item "Zakat" di pilar Baitul Mal dan di navigasi).
- **Jenis zakat:**
  - Kalkulator utama: **penghasilan**, **maal** (tabungan, emas, perak; zakat emas termasuk di sini), **fitrah**, dan **pertanian**. Pertanian relevan karena Ngawi daerah padi: 5% untuk sawah irigasi berbiaya, 10% untuk tadah hujan.
  - **Perdagangan** dibuat sebagai kalkulator terpisah dengan isian lengkap: aset lancar, piutang lancar, stok, dan utang jatuh tempo.
- **Angka acuan (pilihan A):** nilai tetap di satu file data, misalnya `src/data/zakat.ts`, beserta tanggal berlakunya. Isinya harga emas per gram, besaran fitrah per jiwa (uang, dan/atau beras dalam kg), serta harga gabah atau beras untuk pertanian. Halaman menampilkan "berlaku per <tanggal>". Harga emas tampil sebagai isian yang sudah terisi tapi **bisa diubah pengunjung**.
- **Hasil** menampilkan apakah sudah mencapai nisab, besar zakat, dan tombol "Bayar zakat ini" yang membuka pop up donasi dengan tujuan Zakat dan nominal terisi. Kalau belum mencapai nisab, tampilkan penjelasan yang lembut dan ajakan bersedekah tanpa paksaan.
- Halaman ini memakai gaya visual baru.

### 5.5 Section donasi di beranda
- Diubah dari formulir menjadi **cerita ke mana dana jamaah mengalir**. Isinya empat tujuan yang sama dengan pop up, masing-masing dengan foto kegiatan asli, satu kalimat dampak, dan tombol yang membuka pop up dengan tujuan itu terpilih.
- **Pilihan sekali/bulanan dihapus** (state `donationType` dan `impactText`), karena tidak ada mekanisme donasi rutin dan tombol "Mulai Donasi Bulanan" menyesatkan.
- Ada ajakan ke `#zakat`.
- **Daftar rekening tetap terlihat** (keputusan pemilik). Blok "Daftar Rekening Resmi" (sekitar baris 3821–3872) dipertahankan dalam bentuk yang tenang dan mudah dibaca: Operasional, Wakaf, Santunan (Event), dan Zakat (placeholder, tanpa nomor), masing-masing dengan tombol Salin. Sebagian jamaah hanya ingin menyalin nomor tanpa membuka pop up, dan daftar yang terlihat membangun kepercayaan. BUMM tidak ada di sini, karena tampil di footer.

### 5.6 Klaim dan konten
- **Ganti dengan kalimat tanpa angka:** "1.000 penerima manfaat" muncul tiga kali di beranda: kartu "ATM Beras Menjangkau 1.000 Penerima Manfaat", angka besar "1.000+", dan section donasi "1.000+ Penerima Manfaat · Setiap bulan, tanpa henti". Pemilik menyatakan angka ini tidak nyata.
- *Keputusan builder (Claude):* kalimat "ribuan jiwa" di CTA (sekitar baris 3577) dan section penutup (sekitar baris 4028) juga diganti dengan kalimat tanpa angka. Alasannya sama: klaim jumlah tanpa bukti.
- Label "7/6/5 Program Aktif" di slide pilar dipertahankan, karena sesuai dengan daftar program di menu.
- Beranda memakai beberapa foto stok Unsplash, misalnya kartu "Wedding Islami". Sesuai prinsip "tunjukkan kegiatan nyata", foto stok diganti foto asli dari `public/media/` (`image/`, `image/bg/` berisi 14 foto, `image/wedding/`, dan `vidio/story.mp4`) kalau ada yang cocok.
- Tidak boleh menambah testimoni, angka, atau klaim baru.

### 5.7 Animasi
- **Tenang, seperti cahaya yang berpindah.** Teks naik perlahan, foto terbuka seperti tirai, dan garis pola mashrabiya tergambar mengikuti guliran (pola DrawSVG/ScrollTrigger dari referensi Awwwards).
- Section yang menempel (pinned) paling banyak satu di seluruh beranda. Tidak ada scroll-jacking menyamping.
- **Slide pilar yang sekarang** (`PilarScrollSection`, guliran menyamping berbasis scroll) diubah menjadi guliran ke bawah biasa.
- Tidak ada pantulan (`back.out`), denyut, atau kedip.
- **Animasi pembuka layar terbelah dihapus** (keputusan pemilik). Yang dihapus: `useEffect` intro di `App.tsx` sekitar baris 829–848, beserta overlay `transition-overlay`, `split-top`, `split-bottom`, dan `overlay-brand` bila tidak dipakai lagi. Intro ini menutup layar sekitar 1,5 detik di semua view dan tidak menghormati reduced-motion. Sambutan beranda digantikan oleh gerak masuk hero yang pelan (fase 4). Konsekuensi yang disetujui: view lain, termasuk TPA dan wedding, juga langsung tampil tanpa intro.
- `prefers-reduced-motion: reduce` mematikan semua gerak transform dan scrub. Konten langsung tampil, cukup dengan fade singkat atau tanpa animasi sama sekali. Tidak ada tombol "matikan animasi" yang terlihat.
- Konten harus tetap terlihat walaupun JavaScript animasi gagal. Jangan memulai elemen dari `opacity: 0` di CSS tanpa fallback.
- Pustaka: GSAP ScrollTrigger untuk gerak yang terikat guliran, dan `motion` untuk masuk-keluar pop up.

### 5.8 Struktur kode (pendekatan 1)
- **Komponen baru** (lokasi persis diserahkan ke builder, misalnya `src/app/home/`): `HomePage` (semua section beranda), `Navbar`, `HomeFooter`, `DonationDialog`, dan `ZakatPage`.
- **Data:** `src/data/donasi.ts` berisi rekening, pemetaan tujuan, dan placeholder zakat. `src/data/zakat.ts` berisi angka acuan dan tanggal berlaku. Data `bankAccounts` yang sekarang ada di `App.tsx` dipindah ke sini. Nomor rekening tidak boleh berubah.
- **Isolasi gaya:** token visual baru (warna, font, skala huruf) hanya berlaku di dalam satu kelas pembungkus untuk komponen baru. View lain tidak boleh berubah tampilan.
- *Keputusan builder (Claude):* `triggerPageTransition` tidak pernah dipanggil di mana pun, jadi dihapus.
- **Sambungan yang harus dijaga:** `setCurrentView`, listener hash di `App.tsx` (sekitar baris 755–790, `#admin-tpa`, `#tpa-daftar`) ditambah `#zakat`, serta navigasi ke wedding, sewa, edukasi, dan TPA dari navbar dan beranda.
- **Pemilik state pop up:** state berada di `App` (atau context), sehingga tombol Donasi dari navbar, beranda, dan halaman zakat bisa membuka pop up dengan isi awal.

## 6. Urutan fase

1. **Arah visual.** Jalankan alur Impeccable *new-work → world*: `concept-seed --scope direction --mode persuade`, lalu halaman pilihan dengan beberapa kartu arah. Pemilik memilih. Kontrak arah ditulis ke surface brief. DESIGN.md ditulis oleh documenter di akhir.
2. **Pop up donasi.** Bangun `DonationDialog` dan data donasi, sambungkan semua tombol Donasi, hapus pemicu otomatis, dan perbaiki pesan WhatsApp.
3. **Halaman kalkulator zakat.** View `#zakat`, data acuan, kalkulator utama dan perdagangan, lalu sambungkan ke pop up.
4. **Redesign dan animasi beranda per section,** termasuk navbar dan footer: hero, cerita, pilar, program/kegiatan, CTA, donasi, berita, dan penutup. Animasi dibuat bersamaan dengan redesign tiap section.

Setiap fase diakhiri dengan pemeriksaan visual (tangkapan layar Impeccable di ukuran desktop dan HP) dan pengecekan bahwa view lain tidak berubah.

## 7. Diserahkan ke builder

- Nama file dan folder persis untuk komponen baru.
- Rumus zakat dan angka awal di `src/data/zakat.ts`. **Wajib diverifikasi ke sumber resmi (BAZNAS/Kemenag) dan dicantumkan sumbernya di file.** Acuan umum yang biasa dipakai: nisab maal, penghasilan, dan perdagangan setara 85 gram emas dengan tarif 2,5%; nisab pertanian 5 wasaq (sekitar 653 kg gabah) dengan tarif 5% atau 10%; fitrah 2,5 kg atau 3,5 liter beras per jiwa, atau uang setara sesuai ketetapan daerah. Angka-angka ini harus dicek ulang sebelum dipakai.
- Detail teks UI, mengikuti suara yang tenang dan sopan dalam Bahasa Indonesia, tanpa bahasa jualan.
- Pemilihan foto asli untuk tiap section dan tujuan donasi.
- Section mana yang mendapat satu-satunya efek pinned, atau tidak ada sama sekali.
