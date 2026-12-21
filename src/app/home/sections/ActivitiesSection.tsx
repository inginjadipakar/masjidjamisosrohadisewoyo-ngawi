import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { ACTIVITIES } from "../../../data/kegiatan";
import { useDonation } from "../../donasi/DonationContext";
import type { NavTarget } from "../navigation";

export function ActivitiesSection({ onNavigate }: { onNavigate: (t: NavTarget) => void }) {
  const { openDonation } = useDonation();
  const [openId, setOpenId] = useState<number | null>(ACTIVITIES[0].id);
  const baseId = useId();
  const shown = ACTIVITIES.find((a) => a.id === openId) ?? ACTIVITIES[0];

  return (
    <section id="program-section" aria-labelledby="kegiatan-judul" className="calm-section calm-joint calm-activities">
      <div className="calm-activities-intro">
        <h2 id="kegiatan-judul" data-reveal className="calm-h2">
          Kegiatan yang bisa Anda ikuti
        </h2>
        <p data-reveal className="calm-prose">
          Setiap program dirancang dengan niat tulus: bukan sekadar kegiatan, tapi keberlanjutan kebaikan bagi umat.
        </p>
        <figure className="calm-activities-figure">
          <div className="calm-teak calm-photo-frame calm-activities-photo">
            <img
              key={shown.id}
              src={shown.image}
              alt={shown.imageAlt}
              loading="lazy"
              className="calm-photo calm-fade-in"
            />
          </div>
          <figcaption className="calm-caption">{shown.pillar}</figcaption>
        </figure>
      </div>

      <ul className="calm-disclosures">
        {ACTIVITIES.map((item) => {
          const open = openId === item.id;
          const panelId = `${baseId}-${item.id}`;
          return (
            <li key={item.id} data-reveal className="calm-disclosure" data-open={open || undefined}>
              <h3>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => setOpenId(open ? null : item.id)}
                  className="calm-disclosure-toggle"
                >
                  <span className="calm-disclosure-meta">{item.pillar}</span>
                  <span className="calm-disclosure-title">{item.title}</span>
                  <ChevronDown aria-hidden className="calm-disclosure-chevron" />
                </button>
              </h3>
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
