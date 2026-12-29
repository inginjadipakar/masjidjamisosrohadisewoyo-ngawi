# Foto utuh dan video cerita (disetujui 2026-12-29)

**Mengapa:** pengurus masjid menilai potongan lengkung runcing membuat isi foto dan video tidak kelihatan, dan mengirim video baru untuk situs.

**Tujuan**
- Video pengurus menggantikan `story.mp4` di bagian cerita: bingkai mendatar 16:9 yang membesar saat digulir, lebar maksimal 1100px (sumber 848×478). Tanpa suara sejak awal, berulang, ada tombol jeda dan suara, berhenti saat keluar layar.
- Semua foto beranda persegi panjang bersudut tegas: pilar, kegiatan, ajakan, donasi, berita, penutup.
- Gerak: video membesar; foto pilar tersingkap seperti tirai; foto ajakan naik dengan jarak berbeda; foto penutup melebar.

**Bukan tujuan:** transisi lengkung di hero tetap, sebab berakhir satu layar penuh. Warna, teks, dan urutan bagian tetap.

**Batasan:** gerak hanya dari JS di dalam `prefers-reduced-motion: no-preference`; tanpa itu semua isi tampil. Tanpa dependensi baru. Tidak ada commit atau push tanpa izin.

**Pendekatan:** (A, dipilih) video membesar di bagian cerita. (B) video sebagai hero: buram di layar besar. (C) video maju mengikuti guliran: berat di HP.

**Potongan:** video berhenti di 59,2 detik. Kunjungan ke rumah warga tidak ditampilkan (keputusan pemilik situs, 2026-12-29).

## Rencana
1. Aset: `public/media/vidio/cerita-masjid.mp4` dan poster `.webp`.
2. `StorySection`: video, tombol, jeda di luar layar. Tes di `StorySection.test.tsx`.
3. `.calm-arch` menjadi `.calm-media` tanpa clip-path; `calm-lengkung` dihapus. Tes di `HomePage.test.tsx`.
4. `motion.ts`: `arch` → `widen`, `arcade` → `stagger`, `gate` memakai `inset()`; `pillarMotion.ts` memakai tirai `inset()`.
5. Tes, cek tipe, build, lalu periksa di browser (desktop, HP, gerak dikurangi).
