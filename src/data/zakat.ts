/* ──────────────────────────────────────────────────────────
   Angka acuan kalkulator zakat. Perbarui setiap tahun / bila
   BAZNAS menerbitkan ketetapan baru, lalu ganti `berlakuPer`.
   ────────────────────────────────────────────────────────── */

export const ZAKAT_ACUAN = {
  berlakuPer: "2026-12-21",
  /** Harga dasar emas Antam 1 gram, 21 Des 2026. Pengunjung bisa mengubahnya. */
  hargaEmasPerGram: 2_458_000,
  /** SK Ketua BAZNAS No. 15 Tahun 2026 (setara 85 g emas 14 karat). */
  nisabPenghasilanBulanan: 7_640_144,
  /**
   * Keputusan Ketua BAZNAS RI No. 14 Tahun 2026 (nasional).
   * Nilai khusus BAZNAS Kabupaten Ngawi belum ditemukan: ganti bila sudah ada.
   */
  fitrahPerJiwaRupiah: 50_000,
  fitrahBerasKgPerJiwa: 2.5,
  /** HPP gabah kering panen 2026 (harga pembelian pemerintah). Pengunjung bisa mengubahnya. */
  hargaGabahPerKg: 6_500,
  sumber: [
    {
      label: "Nisab zakat penghasilan 2026 (SK Ketua BAZNAS No. 15/2026)",
      url: "https://www.metrotvnews.com/read/N4ECo24o-baznas-tetapkan-wajib-zakat-masyarakat-berpenghasilan-rp7640144-per-bulan",
    },
    {
      label: "Zakat fitrah 2026 Rp50.000 per jiwa (BAZNAS RI)",
      url: "https://cahaya.kompas.com/aktual/26B10124320190/baznas-tetapkan-zakat-fitrah-2026-rp-50000-ini-rinciannya",
    },
    {
      label: "Harga emas Antam 21 Desember 2026",
      url: "https://www.cnnindonesia.com/ekonomi/20261221095313-92-1441246/harga-emas-antam-stabil-di-level-rp2458-juta-per-gram-hari-ini",
    },
    {
      label: "HPP gabah kering panen 2026 Rp6.500/kg",
      url: "https://www.tempo.co/ekonomi/harga-pembelian-gabah-oleh-pemerintah-2026-tetap-rp-6-500-2106714",
    },
  ],
};
