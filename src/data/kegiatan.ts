/* Kegiatan masjid di beranda. Teks dari beranda lama; foto disesuaikan dengan isi kegiatannya. */
export interface Activity {
  id: number;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  pillar: string;
  /** Kegiatan yang punya halaman layanan sendiri. Tanpa ini, ajakannya donasi. */
  service?: "sewa-ruangan";
}

export const ACTIVITIES: Activity[] = [
  {
    id: 1,
    title: "Acara Santunan Kolaborasi dengan Kecanduan Sedekah Ngawi dan Laz Ummul Quro",
    description:
      "Program santunan akbar hasil kolaborasi hangat bersama komunitas Kecanduan Sedekah Ngawi dan LAZ Ummul Quro untuk membahagiakan anak-anak yatim dan dhuafa.",
    image: "/media/image/santunan.jpeg",
    imageAlt: "Anak-anak yatim berfoto bersama pengurus di depan spanduk santunan",
    pillar: "Baitul Mal",
  },
  {
    id: 2,
    title: "Bingkisan Keluarga Dhuafa dan Lansia Dhuafa di Sekitar Masjid Jami Sosrohadisewoyo",
    description:
      "Program kepedulian berbagi bingkisan sembako dan santunan harian untuk keluarga dhuafa dan lansia di sekitar Masjid Jami Sosrohadisewoyo.",
    image: "/media/image/lansia.jpeg",
    imageAlt: "Pengurus masjid menyerahkan bingkisan kepada jamaah lansia",
    pillar: "Baitul Mal",
  },
  {
    id: 3,
    title: "Aula Masjid Tersedia untuk Acara Keluarga & Korporat",
    description:
      "Fasilitas aula lantai 2 & ruang serbaguna dengan kapasitas hingga 300 orang untuk menyelenggarakan acara pernikahan islami, syukuran, dan meeting organisasi.",
    image: "/media/image/aula.jpg",
    imageAlt: "Aula masjid yang lapang dengan lantai mengilap dan kaligrafi di dinding",
    pillar: "Baitul Muamalah",
    service: "sewa-ruangan",
  },
  {
    id: 4,
    title: "Kelas Tahsin Online",
    description:
      "Belajar membaca Al-Qur'an dengan tajwid yang benar bersama ustadz berpengalaman: fleksibel, terjangkau, dan bisa diikuti dari mana saja kapan saja.",
    image: "/media/image/bg/bg%20(9).jpeg",
    imageAlt: "Jamaah ibu-ibu mengikuti kelas di dalam masjid",
    pillar: "Baitullah",
  },
  {
    id: 5,
    title: "Kolaborasi & Pelatihan Umat",
    description:
      "Bergabunglah dalam ekosistem wirausaha Islami: pelatihan keterampilan, pendampingan bisnis halal, dan jaringan kolaborasi yang saling menguatkan.",
    image: "/media/image/bg/bg%20(7).jpeg",
    imageAlt: "Pemateri menyampaikan pelatihan di depan layar presentasi di masjid",
    pillar: "Baitul Muamalah",
  },
];
