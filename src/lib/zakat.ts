/* Rumus zakat (fungsi murni). Angka acuan ada di src/data/zakat.ts. */

export interface ZakatResult {
  wajib: boolean;
  /** Batas nisab dalam rupiah (fitrah: 0). */
  nisab: number;
  /** Harta yang dihitung (fitrah: jumlah jiwa). */
  dasar: number;
  /** Zakat yang dikeluarkan, dibulatkan ke rupiah. */
  zakat: number;
}

export const NISAB_EMAS_GRAM = 85;
export const NISAB_GABAH_KG = 653;
export const TARIF_UMUM = 0.025;

/** NaN, Infinity, dan nilai negatif dianggap 0. */
const n = (v: number) => (Number.isFinite(v) && v > 0 ? v : 0);

function hasil(dasar: number, nisab: number, tarif: number): ZakatResult {
  // Nisab 0 berarti harga acuan belum diisi: jangan menyatakan wajib.
  const wajib = nisab > 0 && dasar > 0 && dasar >= nisab;
  return { wajib, nisab, dasar, zakat: wajib ? Math.round(dasar * tarif) : 0 };
}

export function hitungPenghasilan(a: { penghasilanBulanan: number; nisabBulanan: number }): ZakatResult {
  return hasil(n(a.penghasilanBulanan), n(a.nisabBulanan), TARIF_UMUM);
}

export function hitungMaal(a: {
  tabungan: number;
  emasGram: number;
  perakRupiah: number;
  utangJatuhTempo: number;
  hargaEmasPerGram: number;
}): ZakatResult {
  const harga = n(a.hargaEmasPerGram);
  const dasar = Math.max(0, n(a.tabungan) + n(a.emasGram) * harga + n(a.perakRupiah) - n(a.utangJatuhTempo));
  return hasil(dasar, NISAB_EMAS_GRAM * harga, TARIF_UMUM);
}

export function hitungFitrah(a: { jiwa: number; perJiwaRupiah: number }): ZakatResult {
  const jiwa = Math.floor(n(a.jiwa));
  const per = n(a.perJiwaRupiah);
  const wajib = jiwa >= 1 && per > 0;
  return { wajib, nisab: 0, dasar: jiwa, zakat: wajib ? Math.round(jiwa * per) : 0 };
}

export function hitungPertanian(a: {
  panenKgGabah: number;
  hargaGabahPerKg: number;
  pengairan: "berbiaya" | "tadah-hujan";
}): ZakatResult {
  const kg = n(a.panenKgGabah);
  const harga = n(a.hargaGabahPerKg);
  const tarif = a.pengairan === "tadah-hujan" ? 0.1 : 0.05;
  const wajib = harga > 0 && kg > 0 && kg >= NISAB_GABAH_KG;
  const dasar = kg * harga;
  return { wajib, nisab: NISAB_GABAH_KG * harga, dasar, zakat: wajib ? Math.round(dasar * tarif) : 0 };
}

export function hitungPerdagangan(a: {
  kas: number;
  persediaan: number;
  piutangLancar: number;
  utangJatuhTempo: number;
  hargaEmasPerGram: number;
}): ZakatResult {
  const dasar = Math.max(0, n(a.kas) + n(a.persediaan) + n(a.piutangLancar) - n(a.utangJatuhTempo));
  return hasil(dasar, NISAB_EMAS_GRAM * n(a.hargaEmasPerGram), TARIF_UMUM);
}
