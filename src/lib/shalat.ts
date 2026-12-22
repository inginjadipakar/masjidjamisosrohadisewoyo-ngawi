/*
 * Waktu shalat Kabupaten Ngawi, dihitung di perangkat pengunjung (tanpa layanan luar).
 * Kriteria Kemenag: subuh -20°, isya -18°, ashar bayangan satu kali, ihtiyat 2 menit.
 */
const LINTANG = -7.4;
const BUJUR = 111.45;
const ZONA = 7; // WIB
const IHTIYAT = 2;

export type NamaShalat = "Subuh" | "Dzuhur" | "Ashar" | "Maghrib" | "Isya";
export interface WaktuShalat {
  nama: NamaShalat;
  /** Menit sejak tengah malam WIB. */
  menit: number;
}
export interface TanggalWib {
  tahun: number;
  bulan: number;
  hari: number;
}

const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;

/** Deklinasi matahari (derajat) dan perata waktu (jam) pada satu hari Julian. */
function matahari(jd: number) {
  const d = jd - 2451545;
  const g = rad(357.529 + 0.98560028 * d);
  const q = 280.459 + 0.98564736 * d;
  const l = rad(q + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g));
  const e = rad(23.439 - 0.00000036 * d);
  const ra = deg(Math.atan2(Math.cos(e) * Math.sin(l), Math.cos(l))) / 15;
  let eq = (q / 15 - ra) % 24;
  if (eq > 12) eq -= 24;
  if (eq < -12) eq += 24;
  return { dek: deg(Math.asin(Math.sin(e) * Math.sin(l))), eq };
}

function hitungHari({ tahun, bulan, hari }: TanggalWib): { terbit: number; waktu: WaktuShalat[] } {
  // Hari Julian pada tengah hari WIB
  const jd = Date.UTC(tahun, bulan - 1, hari, 12 - ZONA) / 86400000 + 2440587.5;
  const { dek, eq } = matahari(jd);
  const tengah = 12 + ZONA - BUJUR / 15 - eq;
  /** Selisih jam dari tengah hari saat matahari berada pada ketinggian tertentu. */
  const selisih = (tinggi: number) =>
    deg(
      Math.acos(
        (Math.sin(rad(tinggi)) - Math.sin(rad(LINTANG)) * Math.sin(rad(dek))) /
          (Math.cos(rad(LINTANG)) * Math.cos(rad(dek)))
      )
    ) / 15;
  const tinggiAshar = deg(Math.atan(1 / (1 + Math.tan(rad(Math.abs(LINTANG - dek))))));
  const keMenit = (jam: number) => Math.ceil(jam * 60) + IHTIYAT;
  // Dzuhur dan maghrib ditambah semenit: dibandingkan jadwal resmi 2026, tanpa itu keduanya cenderung mendahului.
  const waktu: WaktuShalat[] = [
    { nama: "Subuh", menit: keMenit(tengah - selisih(-20)) },
    { nama: "Dzuhur", menit: keMenit(tengah) + 1 },
    { nama: "Ashar", menit: keMenit(tengah + selisih(tinggiAshar)) },
    { nama: "Maghrib", menit: keMenit(tengah + selisih(-0.8333)) + 1 },
    { nama: "Isya", menit: keMenit(tengah + selisih(-18)) },
  ];
  return { waktu, terbit: Math.floor((tengah - selisih(-0.8333)) * 60) - IHTIYAT };
}

export const hitungWaktuShalat = (tanggal: TanggalWib): WaktuShalat[] => hitungHari(tanggal).waktu;

/** Tanggal dan menit berjalan menurut WIB, apa pun zona waktu perangkatnya. */
export function sekarangWib(now: Date): TanggalWib & { menit: number } {
  const w = new Date(now.getTime() + ZONA * 3600000);
  return {
    tahun: w.getUTCFullYear(),
    bulan: w.getUTCMonth() + 1,
    hari: w.getUTCDate(),
    menit: w.getUTCHours() * 60 + w.getUTCMinutes(),
  };
}

/** Suasana langit saat ini. Setelah matahari terbit langit sudah terang, jadi memakai suasana dzuhur. */
export function suasanaSekarang(now: Date): NamaShalat {
  const kini = sekarangWib(now);
  const { terbit, waktu } = hitungHari(kini);
  const terakhir = [...waktu].reverse().find((w) => w.menit <= kini.menit)?.nama ?? "Isya";
  return terakhir === "Subuh" && kini.menit >= terbit ? "Dzuhur" : terakhir;
}

/** Shalat berikutnya; setelah isya, subuh esok hari. */
export function shalatBerikutnya(now: Date): WaktuShalat & { sisa: number; besok: boolean } {
  const kini = sekarangWib(now);
  const nanti = hitungWaktuShalat(kini).find((w) => w.menit > kini.menit);
  if (nanti) return { ...nanti, sisa: nanti.menit - kini.menit, besok: false };
  const subuh = hitungWaktuShalat(sekarangWib(new Date(now.getTime() + 86400000)))[0];
  return { ...subuh, sisa: subuh.menit + 1440 - kini.menit, besok: true };
}

export const formatJam = (menit: number) =>
  `${String(Math.floor(menit / 60)).padStart(2, "0")}.${String(menit % 60).padStart(2, "0")}`;

export const formatSisa = (menit: number) => {
  const jam = Math.floor(menit / 60);
  const sisa = menit % 60;
  return [jam && `${jam} jam`, sisa && `${sisa} menit`].filter(Boolean).join(" ");
};
