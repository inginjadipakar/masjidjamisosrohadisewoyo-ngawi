import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { prefersReducedMotion } from "../motion";

export function StorySection({ onShowPillars }: { onShowPillars: () => void }) {
  // Video bergerak terus: bila pengunjung meminta gerak dikurangi, video menunggu diputar sendiri.
  const [reduce] = useState(prefersReducedMotion);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const stoppedByVisitor = useRef(false);

  // Di luar layar video berhenti, supaya suaranya tidak terus terdengar dan baterai HP hemat.
  useEffect(() => {
    const el = video.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const watch = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) el.pause();
      else if (!reduce && !stoppedByVisitor.current) void el.play()?.catch(() => {});
    });
    watch.observe(el);
    return () => watch.disconnect();
  }, [reduce]);

  const togglePlay = () => {
    stoppedByVisitor.current = playing;
    if (playing) video.current?.pause();
    else void video.current?.play()?.catch(() => {});
  };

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
      <div data-reveal="widen" className="calm-media calm-story-video">
        <video
          ref={video}
          src="/media/vidio/cerita-masjid.mp4"
          poster="/media/vidio/cerita-masjid.webp"
          width={848}
          height={478}
          autoPlay={!reduce}
          controls={reduce}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          loop
          muted={muted}
          playsInline
          preload="metadata"
          aria-label="Kegiatan jamaah di Masjid Jami Sosrohadisewoyo"
          className="calm-photo"
        />
        {!reduce && (
          <div className="calm-video-controls">
            <button type="button" onClick={togglePlay} aria-label={playing ? "Jeda video" : "Putar video"}>
              {playing ? <Pause aria-hidden /> : <Play aria-hidden />}
            </button>
            <button type="button" onClick={() => setMuted(!muted)} aria-label={muted ? "Nyalakan suara" : "Matikan suara"}>
              {muted ? <VolumeX aria-hidden /> : <Volume2 aria-hidden />}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
