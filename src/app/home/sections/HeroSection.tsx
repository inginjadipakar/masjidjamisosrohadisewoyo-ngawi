import { foto } from "../../../lib/foto";
import { useId, useRef } from "react";
import { useDonation } from "../../donasi/DonationContext";
import { KerawangPattern } from "../Kerawang";
import { useHeroEntrance } from "../heroMotion";

/**
 * Hero "masuk lewat lengkung": fasad masjid memenuhi layar, lalu lengkung lantai atas
 * membuka saat digulir sampai pengunjung berada di ruang shalat bersama jamaah.
 * Tanpa gerak (skrip gagal atau gerak dikurangi), kedua foto tampil berurutan.
 */
export function HeroSection({ onExplore }: { onExplore: () => void }) {
  const { openDonation } = useDonation();
  const root = useRef<HTMLElement>(null);
  const patternId = `kerawang${useId().replace(/:/g, "")}`;
  useHeroEntrance(root);

  return (
    <section ref={root} aria-labelledby="hero-judul" className="calm-gate">
      <div className="calm-gate-stage">
        <div className="calm-gate-first">
          <div className="calm-gate-front">
            <div className="calm-gate-scene" data-gate="scene">
              <img
                data-gate="facade"
                {...foto("/media/image/footerbg.png", "(max-width: 767px) 230vw, 100vw")}
                alt="Masjid Jami Sosrohadisewoyo dilihat dari halaman depan, dengan deretan lengkung berkerawang putih"
                width={1360}
                height={810}
                fetchPriority="high"
                className="calm-gate-facade"
              />
            </div>
            <div className="calm-gate-heading" data-gate="heading">
              <h1 id="hero-judul" data-gate="title" className="calm-gate-title">
                Rumah Allah yang terbuka untuk semua.
              </h1>
            </div>
          </div>

          <div className="calm-gate-bar" data-gate="bar">
            <p className="calm-gate-lede">
              Masjid Jami Sosrohadisewoyo di Ngawi, Jawa Timur: tempat shalat, mengaji, dan saling menolong bagi jamaah
              sekitar dan siapa pun yang singgah.
            </p>
            <div className="calm-gate-actions">
              <button type="button" onClick={() => openDonation()} className="calm-btn-primary">
                Donasi
              </button>
              <button type="button" onClick={onExplore} className="calm-btn-secondary calm-gate-explore">
                Kenali kegiatan masjid
              </button>
            </div>
          </div>
        </div>

        <svg aria-hidden className="calm-gate-lattice" data-gate="lattice">
          <defs>
            <KerawangPattern id={patternId} size={40} />
          </defs>
          <path data-gate="ring" fill={`url(#${patternId})`} fillRule="evenodd" />
        </svg>

        <figure className="calm-gate-inside" data-gate="inside">
          <img
            data-gate="hall"
            {...foto("/media/image/bg/bg%20(6).jpeg", "(max-width: 767px) 385vw, 100vw")}
            alt="Jamaah perempuan berkumpul di ruang utama masjid yang berkarpet hijau"
            width={1280}
            height={720}
            className="calm-gate-hall"
          />
          <figcaption className="calm-gate-caption">
            <span className="calm-gate-caption-mask">
              <span data-gate="caption">Jamaah berkumpul di ruang utama masjid.</span>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
