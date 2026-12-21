import { ArrowRight } from "lucide-react";
import { PILLARS } from "../../../data/pilar";
import type { NavTarget } from "../navigation";

const ZAKAT: NavTarget = { kind: "view", view: "zakat", hash: "zakat" };

export function PillarsSection({ onNavigate }: { onNavigate: (t: NavTarget) => void }) {
  return (
    <section id="pilar-section" aria-label="Tiga pilar masjid" className="calm-pillars">
      {PILLARS.map((pillar, i) => (
        <article key={pillar.id} id={`pilar-${i}`} className="calm-pillar" data-flip={i % 2 === 1 || undefined}>
          <div className="calm-teak calm-photo-frame calm-pillar-photo">
            <img
              data-reveal="curtain"
              src={pillar.image}
              alt={pillar.imageAlt}
              loading="lazy"
              className="calm-photo"
              style={{ objectPosition: pillar.imagePosition }}
            />
          </div>
          <div className="calm-pillar-text">
            <h2 data-reveal className="calm-pillar-name">
              {pillar.name}
            </h2>
            <p data-reveal className="calm-pillar-sub">
              {pillar.subtitle}
            </p>
            <p data-reveal className="calm-pillar-desc">
              {pillar.description}
            </p>
            <ul data-reveal className="calm-pillar-programs" aria-label={`Program ${pillar.name}`}>
              {pillar.programs.map(({ label, Icon, to }) => (
                <li key={label}>
                  {to === "zakat" ? (
                    <button type="button" onClick={() => onNavigate(ZAKAT)} className="calm-program calm-program-link">
                      <Icon aria-hidden className="calm-program-icon" />
                      <span>{label}</span>
                      <span className="calm-program-hint">
                        hitung zakat
                        <ArrowRight aria-hidden className="size-4" />
                      </span>
                    </button>
                  ) : (
                    <span className="calm-program">
                      <Icon aria-hidden className="calm-program-icon" />
                      <span>{label}</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </section>
  );
}
