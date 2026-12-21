import { useState } from "react";
import { prefersReducedMotion } from "../motion";

export function StorySection({ onShowPillars }: { onShowPillars: () => void }) {
  // Video bergerak terus: bila pengunjung meminta gerak dikurangi, video menunggu diputar sendiri.
  const [reduce] = useState(prefersReducedMotion);
  return (
    <section id="story-section" aria-labelledby="story-heading" className="calm-story">
      <div className="calm-story-text">
        <h2 id="story-heading" data-reveal className="calm-h2">
          Dari sebuah masjid, lahir sebuah peradaban.
        </h2>
        <p data-reveal className="calm-prose">
          Masjid Jami Sosrohadisewoyo berdiri bukan sekadar sebagai tempat shalat. Ia adalah jantung komunitas:
          tempat anak-anak belajar mengeja Al-Qur'an, keluarga mendapat santunan di saat sulit, dan pasangan baru
          memulai hidup bersama dalam keberkahan.
        </p>
        <p data-reveal className="calm-prose">
          Selama bertahun-tahun, kami merawat tiga pilar: Baitullah untuk kemakmuran ibadah, Baitul Mal untuk
          keadilan sosial, dan Baitul Muamalah untuk keberkahan muamalah. Ketiganya bergerak bersama membentuk
          ekosistem Islam yang utuh.
        </p>
        <button type="button" data-reveal onClick={onShowPillars} className="calm-link mt-4">
          Lihat tiga pilar
        </button>
      </div>
      <div className="calm-teak calm-photo-frame calm-story-video">
        <video
          data-reveal="curtain"
          src="/media/vidio/story.mp4"
          autoPlay={!reduce}
          controls={reduce}
          loop
          muted
          playsInline
          preload="metadata"
          aria-label="Suasana kegiatan di Masjid Jami Sosrohadisewoyo"
          className="calm-photo"
        />
      </div>
    </section>
  );
}
