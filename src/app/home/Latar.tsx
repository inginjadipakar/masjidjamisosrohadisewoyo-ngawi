/**
 * Foto suasana di belakang sebuah section (Unsplash, diwarnai ke palet beranda).
 * `lekat`: foto diam di layar selama section panjang digulir.
 */
export function Latar({ nama, lekat = false }: { nama: "daun" | "awan"; lekat?: boolean }) {
  const src = `/media/image/unsplash/${nama}`;
  return (
    <div aria-hidden className={`calm-latar calm-latar-${nama}`} data-lekat={lekat || undefined}>
      <picture>
        <source media="(max-width: 767px)" srcSet={`${src}-hp.webp`} />
        <img src={`${src}-lebar.webp`} alt="" loading="lazy" />
      </picture>
    </div>
  );
}
