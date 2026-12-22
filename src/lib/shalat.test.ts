import { formatJam, formatSisa, hitungWaktuShalat, sekarangWib, shalatBerikutnya, suasanaSekarang } from "./shalat";

// Acuan: jadwal Kemenag Kab. Ngawi (lewat api.myquran.com, diambil 2026-12-22).
test.each([
  [2026, 3, 15, ["04.24", "11.47", "14.55", "17.51", "18.59"]],
  [2026, 6, 21, ["04.24", "11.39", "14.59", "17.30", "18.44"]],
  [2026, 12, 22, ["03.53", "11.36", "15.03", "17.53", "19.09"]],
])("jadwal %i-%i-%i cocok dengan Kemenag (selisih paling banyak 1 menit)", (tahun, bulan, hari, acuan) => {
  const menit = (s: string) => Number(s.slice(0, 2)) * 60 + Number(s.slice(3));
  hitungWaktuShalat({ tahun, bulan, hari }).forEach((w, i) =>
    expect(Math.abs(w.menit - menit(acuan[i])), `${w.nama} ${formatJam(w.menit)}`).toBeLessThanOrEqual(1)
  );
});

test("waktu selalu WIB, bukan zona perangkat", () => {
  expect(sekarangWib(new Date("2026-12-31T17:30:00Z"))).toEqual({ tahun: 2027, bulan: 1, hari: 1, menit: 30 });
});

test("setelah isya, berikutnya subuh esok", () => {
  const n = shalatBerikutnya(new Date("2026-12-22T21:00:00+07:00"));
  expect(n.nama).toBe("Subuh");
  expect(n.besok).toBe(true);
  expect(n.sisa).toBeGreaterThan(400);
  expect(n.sisa).toBeLessThan(425);
});

test("siang hari, berikutnya ashar", () => {
  expect(shalatBerikutnya(new Date("2026-12-22T13:00:00+07:00")).nama).toBe("Ashar");
});

test("format sisa waktu", () => {
  expect(formatSisa(125)).toBe("2 jam 5 menit");
  expect(formatSisa(60)).toBe("1 jam");
  expect(formatSisa(7)).toBe("7 menit");
});

// 22 Desember 2026: subuh 03.53, terbit 05.13, dzuhur 11.36, ashar 15.02, maghrib 17.53, isya 19.08.
test.each([
  ["02:00", "Isya"],
  ["04:30", "Subuh"],
  ["05:30", "Dzuhur"],
  ["12:30", "Dzuhur"],
  ["16:00", "Ashar"],
  ["18:15", "Maghrib"],
  ["21:00", "Isya"],
])("suasana langit pukul %s adalah %s", (jam, suasana) => {
  expect(suasanaSekarang(new Date(`2026-12-22T${jam}:00+07:00`))).toBe(suasana);
});
