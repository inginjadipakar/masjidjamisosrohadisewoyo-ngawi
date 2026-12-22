import { foto } from "../../../lib/foto";
import { useId } from "react";
import { useDonation } from "../../donasi/DonationContext";
import { KerawangPattern } from "../Kerawang";

const PHOTOS = [
  { src: "/media/image/bg/bg%20(11).jpeg", alt: "Anak-anak dan pengurus berkumpul di ruang utama masjid", position: "50% 70%" },
  { src: "/media/image/wedding/WhatsApp_Image_2026-08-06_at_10.12.06__1_.jpeg", alt: "Pengantin berbusana Jawa diapit keluarganya di bawah gapura janur", position: "56% 50%" },
  { src: "/media/image/bg/bg%20(2).jpeg", alt: "Seorang anak berbicara di depan teman-temannya pada acara santunan", position: "50% 70%" },
];

export function InviteSection() {
  const { openDonation } = useDonation();
  const patternId = `ajakan${useId().replace(/:/g, "")}`;
  return (
    <section id="cta-section" aria-labelledby="ajakan-judul" className="calm-invite">
      <div className="calm-section calm-invite-text">
        <h2 id="ajakan-judul" data-reveal="lines" className="calm-h2">
          Setiap langkah kecil menjadi amal yang terus mengalir.
        </h2>
        <div>
          <p className="calm-prose">Bergabunglah bersama jamaah yang memilih untuk berbuat baik.</p>
          <button type="button" onClick={() => openDonation()} className="calm-btn-primary mt-6">
            Mari berbagi
          </button>
        </div>
      </div>
      {/* Tiga lengkung berjajar dengan dinding kerawang, seperti fasad masjid */}
      <div data-reveal="arcade" className="calm-arcade">
        <svg aria-hidden className="calm-arcade-wall">
          <defs>
            <KerawangPattern id={patternId} size={44} />
          </defs>
          <rect width="100%" height="100%" fill={`url(#${patternId})`} />
        </svg>
        {PHOTOS.map((photo) => (
          <div key={photo.src} className="calm-arch">
            <img
              {...foto(photo.src, [453, 640])}
              alt={photo.alt}
              loading="lazy"
              className="calm-photo"
              style={{ objectPosition: photo.position }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
