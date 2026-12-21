import { useDonation } from "../../donasi/DonationContext";

const HERO_PHOTO = "/media/image/bg/bg%20(13).jpeg";

export function HeroSection({ onExplore }: { onExplore: () => void }) {
  const { openDonation } = useDonation();
  return (
    <section aria-labelledby="hero-judul" className="calm-hero">
      <div className="calm-hero-text">
        <h1 id="hero-judul" data-reveal className="calm-hero-title">
          Rumah Allah yang terbuka untuk semua.
        </h1>
        <p data-reveal className="calm-hero-lede">
          Masjid Jami Sosrohadisewoyo di Ngawi, Jawa Timur: tempat shalat, mengaji, dan saling menolong bagi
          jamaah sekitar dan siapa pun yang singgah.
        </p>
        <div data-reveal className="calm-hero-actions">
          <button type="button" onClick={() => openDonation()} className="calm-btn-primary calm-btn-hero">
            Donasi
          </button>
          <button type="button" onClick={onExplore} className="calm-link">
            Kenali kegiatan masjid
          </button>
        </div>
      </div>

      <figure className="calm-hero-figure">
        <div className="calm-teak calm-photo-frame">
          <img
            data-reveal="curtain"
            src={HERO_PHOTO}
            alt="Anak-anak yatim duduk di depan spanduk santunan Masjid Jami Sosrohadisewoyo"
            width={720}
            height={1280}
            fetchPriority="high"
            className="calm-photo"
          />
        </div>
        <figcaption className="calm-caption">Santunan anak yatim dan duafa di serambi masjid.</figcaption>
      </figure>
    </section>
  );
}
