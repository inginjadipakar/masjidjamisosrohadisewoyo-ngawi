import { hitungPenghasilan, hitungMaal, hitungFitrah, hitungPertanian, hitungPerdagangan } from "./zakat";

test("penghasilan di atas nisab", () =>
  expect(hitungPenghasilan({ penghasilanBulanan: 10_000_000, nisabBulanan: 7_640_144 })).toEqual({ wajib: true, nisab: 7_640_144, dasar: 10_000_000, zakat: 250_000 }));
test("penghasilan di bawah nisab", () =>
  expect(hitungPenghasilan({ penghasilanBulanan: 5_000_000, nisabBulanan: 7_640_144 }).wajib).toBe(false));
test("maal: emas dihitung dengan harga, utang mengurangi", () =>
  expect(hitungMaal({ tabungan: 100_000_000, emasGram: 10, perakRupiah: 0, utangJatuhTempo: 20_000_000, hargaEmasPerGram: 1_000_000 }))
    .toEqual({ wajib: true, nisab: 85_000_000, dasar: 90_000_000, zakat: 2_250_000 }));
test("maal: utang lebih besar dari aset → tidak wajib, tidak negatif", () => {
  const r = hitungMaal({ tabungan: 1_000_000, emasGram: 0, perakRupiah: 0, utangJatuhTempo: 5_000_000, hargaEmasPerGram: 1_000_000 });
  expect(r.wajib).toBe(false); expect(r.zakat).toBe(0); expect(r.dasar).toBeGreaterThanOrEqual(0);
});
test("fitrah", () => expect(hitungFitrah({ jiwa: 4, perJiwaRupiah: 45_000 }).zakat).toBe(180_000));
test("fitrah 0 jiwa", () => expect(hitungFitrah({ jiwa: 0, perJiwaRupiah: 45_000 }).wajib).toBe(false));
test("pertanian tadah hujan 10%", () =>
  expect(hitungPertanian({ panenKgGabah: 1000, hargaGabahPerKg: 6000, pengairan: "tadah-hujan" }).zakat).toBe(600_000));
test("pertanian berbiaya 5%", () =>
  expect(hitungPertanian({ panenKgGabah: 1000, hargaGabahPerKg: 6000, pengairan: "berbiaya" }).zakat).toBe(300_000));
test("pertanian di bawah 653 kg", () =>
  expect(hitungPertanian({ panenKgGabah: 600, hargaGabahPerKg: 6000, pengairan: "berbiaya" }).wajib).toBe(false));
test("perdagangan", () =>
  expect(hitungPerdagangan({ kas: 50_000_000, persediaan: 400_000_000, piutangLancar: 50_000_000, utangJatuhTempo: 50_000_000, hargaEmasPerGram: 1_000_000 }).zakat).toBe(11_250_000));
test("input NaN/negatif dianggap 0", () =>
  expect(hitungPenghasilan({ penghasilanBulanan: Number.NaN, nisabBulanan: 7_640_144 }).dasar).toBe(0));
test("pertanian: 653 kg tepat → wajib (batas nisab)", () =>
  expect(hitungPertanian({ panenKgGabah: 653, hargaGabahPerKg: 6000, pengairan: "tadah-hujan" }).wajib).toBe(true));

// Harga acuan kosong/0 → tidak boleh menyatakan wajib
test("maal: harga emas 0 → tidak wajib", () =>
  expect(hitungMaal({ tabungan: 1_000_000, emasGram: 0, perakRupiah: 0, utangJatuhTempo: 0, hargaEmasPerGram: 0 }).wajib).toBe(false));
test("perdagangan: harga emas 0 → tidak wajib", () =>
  expect(hitungPerdagangan({ kas: 1_000_000, persediaan: 0, piutangLancar: 0, utangJatuhTempo: 0, hargaEmasPerGram: 0 }).wajib).toBe(false));
test("pertanian: harga gabah 0 → tidak wajib", () =>
  expect(hitungPertanian({ panenKgGabah: 1000, hargaGabahPerKg: 0, pengairan: "berbiaya" }).wajib).toBe(false));
test("fitrah: nilai per jiwa 0 → tidak wajib", () =>
  expect(hitungFitrah({ jiwa: 4, perJiwaRupiah: 0 }).wajib).toBe(false));
