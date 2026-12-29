import { foto } from "../../../lib/foto";
import { useId, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { PILLARS } from "../../../data/pilar";
import { KerawangPattern } from "../Kerawang";
import { Latar } from "../Latar";
import type { NavTarget } from "../navigation";
import { usePillarWindow } from "../pillarMotion";

const ZAKAT: NavTarget = { kind: "view", view: "zakat", hash: "zakat" };

export function PillarsSection({ onNavigate }: { onNavigate: (t: NavTarget) => void }) {
  const root = useRef<HTMLElement>(null);
  const uid = useId().replace(/:/g, "");
  usePillarWindow(root);

  return (
    <section ref={root} id="pilar-section" aria-label="Tiga pilar masjid" className="calm-pillars">
      <Latar nama="daun" lekat />
      {/* Jendela bersama untuk layar lebar. Foto yang sama, beserta teks alternatifnya, ada di tiap pilar. */}
      <div aria-hidden="true" className="calm-window-track">
        <div className="calm-window">
          <svg className="calm-window-lattice">
            <defs>
              <KerawangPattern id={`pilar${uid}`} size={26} />
            </defs>
            <rect width="100%" height="100%" fill={`url(#pilar${uid})`} />
          </svg>
          <div data-pane className="calm-window-pane">
            {PILLARS.map((pillar) => (
              <img key={pillar.id} {...foto(pillar.image, [520, 660])} alt="" loading="lazy" style={{ objectPosition: pillar.imagePosition }} />
            ))}
          </div>
        </div>
      </div>

      <div className="calm-pillar-list">
        {PILLARS.map((pillar, i) => (
          <article key={pillar.id} id={`pilar-${i}`} className="calm-pillar">
            <div className="calm-pillar-photo">
              <img {...foto(pillar.image, [640, 800])} alt={pillar.imageAlt} loading="lazy" style={{ objectPosition: pillar.imagePosition }} />
            </div>
            <div className="calm-pillar-text">
              <h2 data-reveal="lines" className="calm-pillar-name">{pillar.name}</h2>
              <p data-reveal="lines" className="calm-pillar-sub">{pillar.subtitle}</p>
              <p className="calm-pillar-desc">{pillar.description}</p>
              <ul className="calm-pillar-programs" aria-label={`Program ${pillar.name}`}>
                {pillar.programs.map(({ label, to }) => (
                  <li key={label}>
                    {to === "zakat" ? (
                      <button type="button" onClick={() => onNavigate(ZAKAT)} className="calm-program calm-program-link">
                        <span>{label}</span>
                        <span className="calm-program-hint">
                          hitung zakat
                          <ArrowRight aria-hidden className="size-4" />
                        </span>
                      </button>
                    ) : (
                      <span className="calm-program">{label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
