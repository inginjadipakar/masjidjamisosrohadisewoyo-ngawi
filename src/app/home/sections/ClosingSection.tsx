import { useDonation } from "../../donasi/DonationContext";

export function ClosingSection() {
  const { openDonation } = useDonation();
  return (
    <section aria-labelledby="penutup-judul" className="calm-section calm-joint calm-closing">
      <div className="calm-teak calm-photo-frame calm-closing-photo">
        <img
          data-reveal="curtain"
          src="/media/image/wedding/WhatsApp_Image_2026-08-06_at_10.12.06.jpeg"
          alt="Keluarga dan jamaah berkumpul di halaman depan Masjid Jami Sosrohadisewoyo"
          loading="lazy"
          className="calm-photo"
          style={{ objectPosition: "50% 55%" }}
        />
      </div>
      <div className="calm-closing-text">
        <h2 id="penutup-judul" data-reveal className="calm-h2">
          Masjid bukan sekadar tempat ibadah. Ia adalah tempat harapan dilahirkan.
        </h2>
        <p data-reveal className="calm-prose">
          Mari menjadi bagian dari perjalanan ini. Setiap donasi, setiap doa, dan setiap langkah Anda berarti.
        </p>
        <div data-reveal className="mt-8">
          <button type="button" onClick={() => openDonation()} className="calm-btn-primary calm-btn-hero">
            Mulai berdonasi
          </button>
        </div>
      </div>
    </section>
  );
}
