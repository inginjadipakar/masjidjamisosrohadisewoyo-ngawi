import { foto } from "../../../lib/foto";
import { useEffect, useId, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown } from "lucide-react";
import { ACTIVITIES } from "../../../data/kegiatan";
import { useDonation } from "../../donasi/DonationContext";
import type { NavTarget } from "../navigation";

export function ActivitiesSection({ onNavigate }: { onNavigate: (t: NavTarget) => void }) {
  const { openDonation } = useDonation();
  const [openId, setOpenId] = useState<number | null>(ACTIVITIES[0].id);
  // Foto terakhir tetap tampil di layar lebar walau semua kegiatan ditutup.
  const [shownId, setShownId] = useState(ACTIVITIES[0].id);
  const baseId = useId();

  // Tinggi daftar berubah saat dibuka-tutup; titik gulir di bawahnya dihitung ulang.
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    ScrollTrigger.refresh();
  }, [openId]);

  const toggle = (id: number) => {
    setOpenId(openId === id ? null : id);
    setShownId(id);
  };

  return (
    <section id="program-section" aria-labelledby="kegiatan-judul" className="calm-section calm-activities">
      <header className="calm-head">
        <h2 id="kegiatan-judul" data-reveal="lines" className="calm-h2">
          Kegiatan yang bisa Anda ikuti
        </h2>
        <p className="calm-prose">
          Setiap program dirancang dengan niat tulus: bukan sekadar kegiatan, tapi keberlanjutan kebaikan bagi umat.
        </p>
      </header>

      <ul data-reveal="rows" className="calm-disclosures">
        {ACTIVITIES.map((item) => {
          const open = openId === item.id;
          const panelId = `${baseId}-${item.id}`;
          return (
            <li key={item.id} className="calm-disclosure" data-open={open || undefined}>
              <h3>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => toggle(item.id)}
                  className="calm-disclosure-toggle"
                >
                  <span className="calm-disclosure-title">{item.title}</span>
                  <span className="calm-disclosure-meta">{item.pillar}</span>
                  <ChevronDown aria-hidden className="calm-disclosure-chevron" />
                </button>
              </h3>
              {item.id === shownId && (
                <div className="calm-media calm-activity-photo">
                  <img {...foto(item.image, [480, 360])} alt={item.imageAlt} loading="lazy" className="calm-photo calm-photo-enter" />
                </div>
              )}
              {open && (
                <div id={panelId} className="calm-disclosure-panel">
                  <p>{item.description}</p>
                  {item.service === "sewa-ruangan" ? (
                    <button
                      type="button"
                      onClick={() => onNavigate({ kind: "view", view: "sewa-ruangan" })}
                      className="calm-link"
                    >
                      Lihat sewa ruangan
                    </button>
                  ) : (
                    <button type="button" onClick={() => openDonation()} className="calm-link">
                      Ikut berkontribusi
                    </button>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
