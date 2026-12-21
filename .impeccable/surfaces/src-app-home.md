---
version: 1
slug: "src-app-home"
primary_target: "src/app/home"
related_targets: ["src/app/donasi","src/app/zakat"]
---

# Surface brief — Beranda Masjid Jami Sosrohadisewoyo (src/app/home)

Scope: beranda + bagian bersama (navbar, footer global), pop up donasi (src/app/donasi), halaman #zakat (src/app/zakat). View wedding/sewa/edukasi/TPA/admin tidak diubah isinya.
Mode: Persuade.
Audience: jamaah sekitar Ngawi (banyak sepuh, membuka dari HP Android, sering lewat tautan grup WhatsApp); kedua khalayak umum/donatur luar kota.
Job: merasa diajak datang ke masjid dan ikut kajian; menemukan cara membantu (donasi per tujuan, zakat) tanpa didesak.
Proof: foto kegiatan asli di public/media (santunan, lansia, aula, interior masjid berplafon kayu dan kisi emas); tidak ada angka/testimoni.
Constraints: PRODUCT.md; teks ≥16px (badan 17–18px); kontras AA; reduced-motion dihormati; rekening & WA tetap; gaya hanya di .mjs-calm.

## Direction contract

THESIS: Situs ini adalah serambi masjid Jawa yang teduh — tiang dan balok kayu jati membingkai dinding kapur putih tempat isi dibaca dengan tenang. Menolak default kategori: hijau tua + emas + ornamen kubah, dan juga putih minimalis ala startup.

OWN-WORLD: Dinding kapur dingin #EEF0EA sebagai bidang baca (panel terang #F7F8F4), kayu jati #6B3F1D/#8C5A2E/#4A2A12 berserat halus hanya untuk struktur (balok navigasi, saka di tepi, bingkai panel, footer), satu inlay kuningan #B08A3E sebagai garis pemandu dan satu-satunya aksen aksi, tinta coklat-hitam #231C16, teduh #5E6B61 untuk teks sekunder. Judul Zilla Slab 700 seperti papan nama kayu berukir; badan Atkinson Hyperlegible untuk mata jamaah sepuh. Tanpa kartu berkotak, tanpa bayangan, tanpa gradasi dekoratif: isi duduk di dinding, dipisah sambungan kayu. Panel kaca berbingkai jati (seperti lemari Qur'an / kotak infak kaca) memamerkan foto asli dan rekening; panel aktif tampak terang dari dalam.

STORY: Jamaah membuka tautan → langsung merasa masuk serambi yang teduh dan melihat kegiatan nyata masjid → mengenali tiga pilar dan program yang bisa ia ikuti → menemukan ke mana bantuannya mengalir (empat tujuan) dan bisa menghitung zakat → menekan Donasi, menyalin rekening, mengabari pengurus lewat WhatsApp → menutup dengan alamat dan kontak masjid.

FIRST VIEWPORT: Balok jati melintang penuh di atas (tinggi ~84px desktop/64px HP) memuat nama masjid berhuruf kapital Zilla Slab dan tautan Kegiatan · Baitul Mal · Zakat · Layanan serta tombol Donasi kuningan; garis inlay kuningan 3px tepat di bawah balok. Dua saka jati 64px mengapit tepi kiri-kanan (desktop; HP menjadi tepi jati 10px). Dinding kapur berisi grid 2 kolom: kiri label tempat "NGAWI, JAWA TIMUR", judul ~76px (HP ~40px) 3 baris, paragraf 24–26px, tombol Donasi kuningan 64px + tautan "Kenali kegiatan masjid"; kanan panel kaca berbingkai jati 14px berisi foto santunan asli dengan keterangan di bawahnya. Aksi utama: Donasi (membuka pop up).

FORM: Grounded direction #7 "Kayu jati masjid" (serambi masjid Jawa), assigned index 7 of 7; seed:b28be11eaad762e5. Raises: night-market → satu inlay kuningan menyambung seluruh halaman dan tergambar mengikuti guliran (signature motion); akari → cahaya sebagai status, panel kaca aktif terang dari dalam; cracktro → tanpa kartu berkotak; nixie → satu aksen hangat per layar; cloud-edge → bidang teks tetap kapur tanpa warna. Motion grammar: panel bergeser pelan seperti pintu lemari kayu (≤24px, 500–700ms, ease tanpa overshoot), foto terbuka seperti tirai, inlay tergambar; reduced-motion → tampil langsung.

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

## Open decisions
- Section mana (jika ada) yang mendapat satu-satunya efek menempel.
- Foto per section/tujuan donasi dipilih di fase 4.
