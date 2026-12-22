import { useEffect, useState } from "react";
import { formatJam, formatSisa, hitungWaktuShalat, sekarangWib, shalatBerikutnya } from "../../../lib/shalat";

const RUTE = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent("Masjid Jami Sosrohadisewoyo Ngawi")}`;

const formatTanggal = (d: Date) =>
  new Intl.DateTimeFormat("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" }).format(d);

/** Lima waktu shalat sebagai lima jendela lengkung; warna langitnya mengikuti jam masing-masing. */
export function PrayerSection() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 15000);
    return () => window.clearInterval(id);
  }, []);
  const next = shalatBerikutnya(now);

  return (
    <section id="shalat-section" aria-labelledby="shalat-judul" className="calm-night calm-prayer">
      <div className="calm-section">
        <div className="calm-head">
          <h2 id="shalat-judul" data-reveal="lines" className="calm-h2">
            Waktu shalat hari ini
          </h2>
          <p className="calm-prayer-next">
            <strong>
              {next.nama} {next.besok ? "besok " : ""}pukul {formatJam(next.menit)}
            </strong>
            <span>{formatSisa(next.sisa)} lagi</span>
          </p>
        </div>
        <ol data-reveal="windows" className="calm-prayer-list">
          {hitungWaktuShalat(sekarangWib(now)).map((w) => {
            const isNext = w.nama === next.nama;
            return (
              <li key={w.nama} data-sky={w.nama.toLowerCase()} aria-current={isNext && !next.besok ? "time" : undefined} data-next={isNext || undefined}>
                <span aria-hidden className="calm-arch calm-prayer-sky">
                  <span className="calm-prayer-sun" />
                </span>
                <span className="calm-prayer-name">{w.nama}</span>
                <span className="calm-prayer-time calm-num">{formatJam(w.menit)}</span>
              </li>
            );
          })}
        </ol>
        <p className="calm-prayer-note">
          {formatTanggal(now)}. Dihitung untuk Kabupaten Ngawi (WIB) dengan kriteria Kementerian Agama.
        </p>
        <div className="calm-visit">
          <h3 className="calm-visit-title">Mampir dan shalat bersama kami</h3>
          <address className="calm-visit-address">
            Jalan Monginsidi No. 51, RT 011/RW 002, Desa Pelem, Kecamatan Ngawi, Kabupaten Ngawi, Jawa Timur
          </address>
          <a href={RUTE} target="_blank" rel="noreferrer" className="calm-btn-secondary">
            Buka petunjuk jalan
          </a>
        </div>
      </div>
    </section>
  );
}
