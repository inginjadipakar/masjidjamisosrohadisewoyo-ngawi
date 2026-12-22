import { resolveNavTarget } from "./navigation";

test("item segera dibuka tidak ke mana-mana", () =>
  expect(resolveNavTarget({ title: "BMT", badge: "Segera Dibuka" }, 1)).toEqual({ kind: "none" }));
test("kalkulator zakat", () =>
  expect(resolveNavTarget({ title: "Kalkulator Zakat" }, 1)).toEqual({ kind: "view", view: "zakat", hash: "zakat" }));
test("TPA membawa hash", () =>
  expect(resolveNavTarget({ title: "TPA MJS QUR'ANIC TECH", badge: "Pendaftaran Dibuka" }, 3)).toEqual({ kind: "view", view: "tpa-mjs", hash: "tpa-mjs" }));
test("edukasi", () => expect(resolveNavTarget({ title: "Digital & AI" }, 3)).toEqual({ kind: "view", view: "mjs-edukasi" }));
test("wedding dan sewa", () => {
  expect(resolveNavTarget({ title: "Wedding Organizer" }, 2)).toEqual({ kind: "view", view: "wedding-organizer" });
  expect(resolveNavTarget({ title: "Sewa Ruangan" }, 2)).toEqual({ kind: "view", view: "sewa-ruangan" });
});
test("program biasa menuju pilar grupnya", () =>
  expect(resolveNavTarget({ title: "ATM Beras" }, 0)).toEqual({ kind: "pillar", index: 0 }));
