import { useDonation } from "../../donasi/DonationContext";

const HERO_PHOTO = "/media/image/bg/bg%20(6).jpeg";

/** Hero foto penuh: jamaah di ruang utama, teks di atas tirai gelap di bagian bawah. */
export function HeroSection({ onExplore }: { onExplore: () => void }) {
  const { openDonation } = useDonation();
  return (
    <section aria-labelledby="hero-judul" className="calm-hero">
      <figure className="calm-hero-figure">
        <img
          src={HERO_PHOTO}
          alt="Jamaah perempuan berkumpul di ruang utama masjid yang berkarpet hijau"
          width={1280}
          height={720}
          fetchPriority="high"
          className="calm-hero-photo"
        />
        <figcaption className="calm-hero-caption">Jamaah berkumpul di ruang utama masjid.</figcaption>
      </figure>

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
          <button type="button" onClick={onExplore} className="calm-btn-glass">
            Kenali kegiatan masjid
          </button>
        </div>
      </div>
    </section>
  );
}
