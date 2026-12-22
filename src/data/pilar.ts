/* Tiga pilar masjid. Teks dipindah dari beranda lama; foto diganti foto kegiatan masjid sendiri. */
import { BookOpen, Gem, Gift, HandCoins, Handshake, Heart, Monitor, ShoppingBag, Star, Users, Wheat } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface PillarProgram {
  label: string;
  Icon: LucideIcon;
  /** Program yang punya halaman sendiri di situs. */
  to?: "zakat";
}

export interface Pillar {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  /** Titik fokus foto saat dipotong. */
  imagePosition?: string;
  programs: PillarProgram[];
}

export const PILLARS: Pillar[] = [
  {
    id: "baitullah",
    name: "Baitullah",
    subtitle: "Membawa cahaya bagi setiap insan.",
    description:
      "Rumah Allah bukan sekadar tempat ibadah, tetapi tempat lahirnya generasi Qur'ani, doa-doa terbaik dipanjatkan, dan kepedulian tumbuh menjadi amal.",
    image: "/media/image/bg/bg%20(10).jpeg",
    imageAlt: "Kajian di depan mihrab Masjid Jami Sosrohadisewoyo",
    imagePosition: "50% 55%",
    programs: [
      { label: "Kajian & Ilmu", Icon: BookOpen },
      { label: "Santunan Yatim", Icon: Heart },
      { label: "Tahsin Al-Qur'an", Icon: Star },
      { label: "Ibadah & Doa", Icon: Users },
    ],
  },
  {
    id: "baitul-mal",
    name: "Baitul Mal",
    subtitle: "Mengelola amanah, menghadirkan keberkahan.",
    description:
      "Setiap donasi yang Anda titipkan, kami kelola dengan amanah untuk membantu mereka yang membutuhkan dan mensejahterakan umat.",
    image: "/media/image/bg/bg%20(4).jpeg",
    imageAlt: "Pengurus masjid menyerahkan bantuan kepada jamaah di ruang utama masjid",
    imagePosition: "50% 45%",
    programs: [
      { label: "ATM Beras", Icon: Wheat },
      { label: "Jumat Berbagi", Icon: Gift },
      { label: "Zakat", Icon: HandCoins, to: "zakat" },
      { label: "Infaq & Sedekah", Icon: Heart },
    ],
  },
  {
    id: "baitul-muamalah",
    name: "Baitul Muamalah",
    subtitle: "Menggerakkan ekonomi umat, menumbuhkan kebermanfaatan.",
    description:
      "Melalui kolaborasi dan inovasi, kami hadir menjadi jembatan kebaikan yang menghubungkan manfaat bagi banyak orang.",
    image: "/media/image/wedding/WhatsApp_Image_2026-08-06_at_10.12.05.jpeg",
    imageAlt: "Pasangan pengantin di halaman depan Masjid Jami Sosrohadisewoyo",
    imagePosition: "50% 60%",
    programs: [
      { label: "Wedding Islami", Icon: Gem },
      { label: "Tahsin Online", Icon: Monitor },
      { label: "Kolaborasi", Icon: Handshake },
      { label: "UMKM Masjid", Icon: ShoppingBag },
    ],
  },
];
