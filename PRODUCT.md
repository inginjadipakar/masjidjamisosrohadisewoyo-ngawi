# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Utama: jamaah sekitar Ngawi, Jawa Timur.** Banyak di antaranya jamaah sepuh yang membuka situs dari HP. Beranda ditujukan untuk mengajak mereka ikut kajian dan berdonasi (dikonfirmasi pemilik, 2026-12-21).
- **Kedua: khalayak umum**, misalnya donatur atau perantau di luar Ngawi, yang ingin mengenal masjid dan ikut membantu.
- **Audiens halaman lain:** orang tua calon murid TPA (halaman TPA MJS, pendaftaran), calon pengantin dan keluarga (wedding organizer), penyewa aula atau ruangan, serta peserta kelas MJS Edukasi. Pengurus memakai portal admin TPA.

## Product Purpose

Situs resmi Masjid Jami Sosrohadisewoyo, Ngawi. Situs ini menghubungkan jamaah dengan kegiatan masjid dan menjadi jalur donasi dengan cara transfer ke rekening BSI masjid lalu mengonfirmasi lewat WhatsApp. Situs berhasil kalau jamaah sekitar merasa diajak datang dan membantu, dan kalau berdonasi terasa mudah serta tidak memaksa.

## Positioning

Masjid ini dikelola dalam tiga pilar: **Baitullah** (ibadah, kajian, tahsin, santunan yatim), **Baitul Mal** (ATM Beras, Jumat Berbagi, zakat, infaq dan sedekah), dan **Baitul Muamalah** (wedding Islami, tahsin online, sewa aula, UMKM masjid, keagenan umrah dan haji). Gedungnya punya fasad mashrabiya putih (disebut dalam salinan halaman wedding).

## Operating Context

- Donasi tidak memakai payment gateway. Jamaah transfer ke salah satu dari empat rekening BSI atas nama Masjid Jami Sosrohadisewoyo, lalu mengonfirmasi ke WhatsApp pengurus.
- Situs live di Vercel. Setiap push ke GitHub langsung men-deploy.

## Capabilities and Constraints

- Stack yang sudah ada: Vite, React, Tailwind, shadcn/Radix, motion (Framer Motion), dan GSAP. Hampir semua halaman ada di satu file `src/app/App.tsx` (sekitar 4.200 baris) dengan view: beranda, sewa ruangan, MJS Edukasi, wedding organizer, TPA MJS, dan admin TPA.
- **Tidak boleh diubah:** keempat nomor rekening BSI (Operasional 7271613638, BUMM 7271614122, Investasi/Wakaf 7271613983, Event 7271613851) dan nomor WhatsApp donasi 6287894416915.
- Fitur TPA, admin TPA, dan wedding harus tetap berfungsi.
- Beranda **tidak** memuat jadwal kajian (keputusan pemilik, 2026-12-21).

## Brand Commitments

- Nama: Masjid Jami Sosrohadisewoyo (MJS). Logo ada di `public/media/image/logo.png` dan `logo2.png`.
- Rasa yang diinginkan pemilik: teduh dan tenang, seperti masuk masjid, bukan seperti startup.

## Evidence on Hand

- Foto asli kegiatan dan gedung: `public/media/image/` (santunan.jpeg, lansia.jpeg, aula.jpg, baitullah.png, baitulmal.png, baitulmuamalah.png, bg/ berisi 14 foto, wedding/), serta video `public/media/vidio/story.mp4`.
- Kegiatan nyata: santunan kolaborasi dengan Kecanduan Sedekah Ngawi dan LAZ Ummul Quro, bingkisan untuk keluarga dan lansia dhuafa, aula berkapasitas hingga 300 orang.
- Belum ada: angka total donasi, jumlah jamaah, atau testimoni. Jangan dikarang.

## Product Principles

1. Tenang lebih dulu. Situs mengajak, tidak mendesak.
2. Terbaca oleh jamaah sepuh di HP adalah syarat, bukan nilai tambah.
3. Donasi tetap jujur dan sederhana: rekening masjid dan konfirmasi WhatsApp, tanpa trik urgensi.
4. Tunjukkan kegiatan nyata masjid, bukan klaim.

## Accessibility & Inclusion

Banyak pengguna jamaah lansia: teks utama minimal 16px, kontras tinggi, target sentuh besar, dan wajib menghormati `prefers-reduced-motion`.
