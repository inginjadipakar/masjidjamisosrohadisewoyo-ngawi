import { useEffect, useState } from "react";
import {
  formatJam,
  formatSisa,
  hitungWaktuShalat,
  sekarangWib,
  shalatBerikutnya,
  suasanaSekarang,
  type NamaShalat,
} from "../../../lib/shalat";

const RUTE = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent("Masjid Jami Sosrohadisewoyo Ngawi")}`;
const GAMBAR = "/media/image/unsplash/suasana";
const WAKTU: NamaShalat[] = ["Subuh", "Dzuhur", "Ashar", "Maghrib", "Isya"];

const formatTanggal = (d: Date) =>
  new Intl.DateTimeFormat("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" }).format(d);

/**
 * Waktu shalat di atas langit yang mengikuti jam sekarang: fajar saat subuh, terik saat dzuhur, dan seterusnya.
 * Menyentuh salah satu waktu memperlihatkan suasananya sebentar.
 */
export function PrayerSection() {
  const [now, setNow] = useState(() => new Date());
  const [intip, setIntip] = useState<NamaShalat | null>(null);
  const suasana = intip ?? suasanaSekarang(now);
  // Foto hanya diunduh saat pertama kali dibutuhkan, lalu disimpan supaya pergantiannya halus.
  const [dimuat, setDimuat] = useState<NamaShalat[]>([suasana]);
  if (!dimuat.includes(suasana)) setDimuat([...dimuat, suasana]);

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 15000);
    return () => window.clearInterval(id);
  }, []);
  const next = shalatBerikutnya(now);

  return (
    <section
      id="shalat-section"
      aria-labelledby="shalat-judul"
      data-suasana={suasana.toLowerCase()}
      className="calm-night calm-prayer"
    >
      <div aria-hidden className="calm-latar calm-latar-suasana">
        {WAKTU.filter((w) => dimuat.includes(w)).map((w) => (
          <picture key={w} data-aktif={w === suasana || undefined}>
            <source media="(max-width: 767px)" srcSet={`${GAMBAR}/${w.toLowerCase()}-hp.webp`} />
            <img src={`${GAMBAR}/${w.toLowerCase()}-lebar.webp`} alt="" loading="lazy" />
          </picture>
        ))}
      </div>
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
        <ol data-reveal="windows" className="calm-prayer-list" onPointerLeave={() => setIntip(null)}>
          {hitungWaktuShalat(sekarangWib(now)).map((w) => {
            const isNext = w.nama === next.nama;
            return (
              <li
                key={w.nama}
                onPointerEnter={() => setIntip(w.nama)}
                aria-current={isNext && !next.besok ? "time" : undefined}
                data-next={isNext || undefined}
              >
                <img
                  src={`${GAMBAR}/ikon-${w.nama.toLowerCase()}.webp`}
                  alt=""
                  width={320}
                  height={320}
                  loading="lazy"
                  className="calm-prayer-icon"
                />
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
