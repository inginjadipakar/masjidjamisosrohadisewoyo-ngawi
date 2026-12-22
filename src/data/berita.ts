/* Berita & aktivitas di beranda (dipindah dari beranda lama). */
export interface NewsItem {
  id: number;
  pillar: string;
  title: string;
  /** Tanggal terbit, format ISO (YYYY-MM-DD). */
  date: string;
  /** Foto kegiatannya; tampil sebagai pratinjau di daftar berita. */
  image: string;
}

export const NEWS: NewsItem[] = [
  {
    id: 1,
    pillar: "Baitul Mal",
    title: "Acara Santunan Kolaborasi dengan Kecanduan Sedekah Ngawi dan Laz Ummul Quro",
    date: "2026-07-28",
    image: "/media/image/santunan.jpeg",
  },
  { id: 2, pillar: "Baitul Muamalah", title: "Aula Masjid Tersedia untuk Acara Keluarga & Korporat", date: "2026-07-22", image: "/media/image/aula.jpg" },
  {
    id: 3,
    pillar: "Baitul Mal",
    title: "Bingkisan Keluarga Dhuafa dan Lansia Dhuafa di Sekitar Masjid Jami Sosrohadisewoyo",
    date: "2026-07-15",
    image: "/media/image/lansia.jpeg",
  },
  { id: 4, pillar: "Baitullah", title: "Kelas Tahsin Batch 12 Resmi Dibuka, Daftar Sekarang", date: "2026-07-10", image: "/media/image/bg/bg%20(9).jpeg" },
];

/** "2026-07-10" → "10 Juli 2026" */
export function formatTanggal(iso: string): string {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
}
