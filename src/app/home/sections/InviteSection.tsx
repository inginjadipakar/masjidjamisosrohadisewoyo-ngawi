import { useDonation } from "../../donasi/DonationContext";

const PHOTOS = [
  { src: "/media/image/bg/bg%20(11).jpeg", alt: "Anak-anak dan pengurus berkumpul di ruang utama masjid", position: "50% 70%" },
  { src: "/media/image/bg/bg%20(5).jpeg", alt: "Jamaah ibu-ibu berfoto bersama di depan mihrab", position: "45% 60%" },
  { src: "/media/image/bg/bg%20(8).jpeg", alt: "Pengurus berbincang dengan jamaah di dalam masjid", position: "22% 50%" },
];

export function InviteSection() {
  const { openDonation } = useDonation();
  return (
    <section id="cta-section" aria-labelledby="ajakan-judul" className="calm-section calm-joint calm-invite">
      <div className="calm-invite-photos">
        {PHOTOS.map((photo) => (
          <div key={photo.src} className="calm-teak calm-photo-frame">
            <img
              data-reveal="curtain"
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              className="calm-photo"
              style={{ objectPosition: photo.position }}
            />
          </div>
        ))}
      </div>
      <div className="calm-invite-text">
        <h2 id="ajakan-judul" data-reveal className="calm-h2">
          Setiap langkah kecil menjadi amal yang terus mengalir.
        </h2>
        <p data-reveal className="calm-prose">
          Bergabunglah bersama jamaah yang memilih untuk berbuat baik.
        </p>
        <div data-reveal className="mt-8">
          <button type="button" onClick={() => openDonation()} className="calm-btn-primary">
            Mari berbagi
          </button>
        </div>
      </div>
    </section>
  );
}
