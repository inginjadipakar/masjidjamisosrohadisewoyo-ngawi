import { foto } from "../../../lib/foto";
import { useDonation } from "../../donasi/DonationContext";

export function ClosingSection() {
  const { openDonation } = useDonation();
  return (
    <section aria-labelledby="penutup-judul" className="calm-night calm-closing">
      <div className="calm-section calm-closing-text">
        <h2 id="penutup-judul" data-reveal="lines" className="calm-h2">
          <span className="block">Masjid bukan sekadar tempat ibadah.</span>{" "}
          <span className="block">Ia adalah tempat harapan dilahirkan.</span>
        </h2>
        <div>
          <p className="calm-prose">
            Mari menjadi bagian dari perjalanan ini. Setiap donasi, setiap doa, dan setiap langkah Anda berarti.
          </p>
          <button type="button" onClick={() => openDonation()} className="calm-btn-primary calm-btn-hero mt-8">
            Mulai berdonasi
          </button>
        </div>
      </div>
      <div className="calm-closing-photo">
        <img
          data-reveal="gate"
          {...foto("/media/image/wedding/WhatsApp_Image_2026-08-06_at_10.12.06.jpeg", "(max-width: 767px) 105vw, 100vw")}
          alt="Keluarga dan jamaah berkumpul di halaman depan Masjid Jami Sosrohadisewoyo"
          loading="lazy"
          className="calm-photo"
        />
      </div>
    </section>
  );
}
