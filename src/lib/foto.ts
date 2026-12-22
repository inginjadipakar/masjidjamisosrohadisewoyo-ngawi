/*
 * Versi HD foto beranda (WebP, ukuran asli dan 2×) di /media/image/hd.
 * `src` tetap foto asli: menjadi cadangan untuk browser lama.
 */
const HD: Record<string, [nama: string, lebar: number, tinggi: number]> = {
  "/media/image/footerbg.png": ["fasad", 1360, 810],
  "/media/image/bg/bg%20(6).jpeg": ["jamaah-ruang-utama", 1280, 720],
  "/media/image/wedding/WhatsApp_Image_2026-08-06_at_10.12.06.jpeg": ["halaman-depan", 1280, 1021],
  "/media/image/wedding/WhatsApp_Image_2026-08-06_at_10.12.05.jpeg": ["pilar-muamalah", 1280, 853],
  "/media/image/bg/bg%20(4).jpeg": ["pilar-mal", 720, 1280],
  "/media/image/bg/bg%20(10).jpeg": ["pilar-baitullah", 720, 1280],
  "/media/image/santunan.jpeg": ["santunan", 1280, 720],
  "/media/image/lansia.jpeg": ["lansia", 1040, 468],
  "/media/image/aula.jpg": ["aula", 1360, 713],
  "/media/image/bg/bg%20(9).jpeg": ["kelas", 1280, 720],
  "/media/image/bg/bg%20(7).jpeg": ["pelatihan", 720, 1280],
  "/media/image/wedding/WhatsApp_Image_2026-08-06_at_10.12.06__1_.jpeg": ["keluarga-janur", 1280, 853],
  "/media/image/bg/bg%20(11).jpeg": ["anak-anak", 1280, 720],
};

/**
 * Atribut <img> untuk sebuah foto. `tampil` adalah nilai `sizes`, atau kotak [lebar, tinggi] px
 * yang diisi penuh (object-fit: cover), sehingga lebar yang dibutuhkan mengikuti rasio fotonya.
 */
export function foto(src: string, tampil: string | [number, number]) {
  const hd = HD[src];
  if (!hd) return { src };
  const [nama, w, h] = hd;
  const sizes = typeof tampil === "string" ? tampil : `${Math.ceil(Math.max(tampil[0], (tampil[1] * w) / h))}px`;
  return { sizes, srcSet: [w, w * 2].map((x) => `/media/image/hd/${nama}-${x}.webp ${x}w`).join(", "), src };
}
export const DAFTAR_HD = HD;
