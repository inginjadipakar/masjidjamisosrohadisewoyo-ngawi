/** Ayat tentang sedekah di atas foto tangkai padi (Unsplash, Rituraj Mandal). */
export function VerseSection() {
  return (
    <section aria-label="Ayat tentang sedekah" className="calm-night calm-verse">
      <img
        data-reveal="drift"
        srcSet="/media/image/unsplash/padi-1280.webp 1280w, /media/image/unsplash/padi-2560.webp 2560w"
        sizes="(max-width: 767px) 300vw, 110vw"
        src="/media/image/unsplash/padi-1280.webp"
        alt=""
        loading="lazy"
        className="calm-photo"
      />
      <blockquote>
        <p data-reveal="ink">
          "Perumpamaan orang yang menginfakkan hartanya di jalan Allah seperti sebutir biji yang menumbuhkan tujuh
          tangkai, pada setiap tangkai ada seratus biji..."
        </p>
        <footer>QS Al-Baqarah: 261</footer>
      </blockquote>
    </section>
  );
}
