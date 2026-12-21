export type AppView =
  | "home"
  | "sewa-ruangan"
  | "mjs-edukasi"
  | "wedding-organizer"
  | "tpa-mjs"
  | "admin-tpa"
  | "zakat";

export type NavTarget =
  | { kind: "view"; view: AppView; hash?: string }
  | { kind: "pillar"; index: number }
  | { kind: "none" };

const EDUKASI = new Set([
  "MJS Edukasi — Overview",
  "Sains (Fisika & Matematika)",
  "Digital & AI",
  "Kesehatan (Health Talk)",
  "Bisnis & Sales",
]);

/** Ke mana sebuah item menu membawa pengunjung. Menyalin perilaku menu lama. */
export function resolveNavTarget(item: { title: string; badge?: string }, groupIndex: number): NavTarget {
  if (item.badge === "Segera Dibuka") return { kind: "none" };
  switch (item.title) {
    case "Kalkulator Zakat":
      return { kind: "view", view: "zakat", hash: "zakat" };
    case "Sewa Ruangan":
      return { kind: "view", view: "sewa-ruangan" };
    case "Wedding Organizer":
      return { kind: "view", view: "wedding-organizer" };
    case "TPA MJS QUR'ANIC TECH":
      return { kind: "view", view: "tpa-mjs", hash: "tpa-mjs" };
  }
  if (EDUKASI.has(item.title)) return { kind: "view", view: "mjs-edukasi" };
  return { kind: "pillar", index: groupIndex };
}
