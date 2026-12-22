import { useState } from "react";
import { prefersReducedMotion } from "../motion";

/** Lima detik pertama video berisi judul "Yasin & Tahlilan" yang terpotong oleh lengkung. */
const VIDEO_START = 5.6;
const skipTitle = (v: HTMLVideoElement) => {
  v.currentTime = VIDEO_START;
};

export function StorySection({ onShowPillars }: { onShowPillars: () => void }) {
  // Video bergerak terus: bila pengunjung meminta gerak dikurangi, video menunggu diputar sendiri.
  const [reduce] = useState(prefersReducedMotion);
  return (
    <section id="story-section" aria-labelledby="story-heading" className="calm-section calm-story">
      <h2 id="story-heading" data-reveal="lines" className="calm-h2 calm-story-title">
        Dari sebuah masjid, lahir sebuah peradaban.
      </h2>
      <div className="calm-story-text">
        <p data-reveal="ink" className="calm-lead">
          Masjid Jami Sosrohadisewoyo berdiri bukan sekadar sebagai tempat shalat. Ia adalah jantung komunitas:
          tempat anak-anak belajar mengeja Al-Qur'an, keluarga mendapat santunan di saat sulit, dan pasangan baru
          memulai hidup bersama dalam keberkahan.
        </p>
        <p className="calm-prose">
          Selama bertahun-tahun, kami merawat tiga pilar: Baitullah untuk kemakmuran ibadah, Baitul Mal untuk
          keadilan sosial, dan Baitul Muamalah untuk keberkahan muamalah. Ketiganya bergerak bersama membentuk
          ekosistem Islam yang utuh.
        </p>
        <button type="button" onClick={onShowPillars} className="calm-link mt-4">
          Lihat tiga pilar
        </button>
      </div>
      <div className="calm-arch calm-story-video">
        <video
          data-reveal="arch"
          src="/media/vidio/story.mp4"
          autoPlay={!reduce}
          controls={reduce}
          onLoadedMetadata={(e) => skipTitle(e.currentTarget)}
          onEnded={(e) => {
            skipTitle(e.currentTarget);
            if (!reduce) void e.currentTarget.play()?.catch(() => {});
          }}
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
