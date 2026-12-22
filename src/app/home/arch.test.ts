import { archPath, coverArch, coverFit, growArch } from "./arch";

const door = { cx: 800, top: 400, width: 90, height: 80 };

test("lengkung mulai tepat di pintu dan berakhir menutup layar", () => {
  const full = coverArch(1440, 900);
  expect(growArch(door, full, 0)).toEqual(door);
  const end = growArch(door, full, 1);
  expect(end.width).toBeCloseTo(full.width);
  expect(end.top).toBeCloseTo(full.top);
  expect(end.top + end.height).toBeGreaterThan(900);
});

test("lebar selalu bertambah dan progress di luar 0–1 dijepit", () => {
  const full = coverArch(390, 844);
  const widths = [0, 0.25, 0.5, 0.75, 1].map((p) => growArch(door, full, p).width);
  expect([...widths].sort((a, b) => a - b)).toEqual(widths);
  expect(growArch(door, full, -1)).toEqual(growArch(door, full, 0));
  expect(growArch(door, full, 2)).toEqual(growArch(door, full, 1));
});

test("path berpuncak di sumbu tengah dan tertutup", () => {
  expect(archPath({ cx: 50, top: 0, width: 100, height: 100 })).toMatch(/^M50 0C.*Z$/);
});

test("coverFit memetakan titik foto seperti object-fit: cover", () => {
  expect(coverFit({ width: 200, height: 100 }, { width: 100, height: 100 }, 0.5, 0)).toEqual({ scale: 2, x: 0, y: 0 });
});

test("kaki lengkung turun lebih cepat daripada lebarnya bertambah", () => {
  const full = coverArch(1440, 900);
  const mid = growArch(door, full, 0.6);
  const t = (mid.width - door.width) / (full.width - door.width);
  const bottom = (a: typeof door) => a.top + a.height;
  expect((bottom(mid) - bottom(door)) / (bottom(full) - bottom(door))).toBeGreaterThan(t);
});
