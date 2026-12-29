import { playIntro, shouldPlayIntro } from "./intro";

afterEach(() => {
  sessionStorage.clear();
  document.body.innerHTML = "";
});

function brandAt(left: number, top: number) {
  document.body.innerHTML = '<div class="calm-nav-brand"><img alt="" /></div>';
  const rect = { left, top, width: 95, height: 44 } as DOMRect;
  vi.spyOn(document.querySelector("img")!, "getBoundingClientRect").mockReturnValue(rect);
}

test("logo mendarat tepat di atas logo navbar", () => {
  brandAt(20, 10);
  const { timeline, remove } = playIntro();
  const logo = document.querySelector(".calm-intro > g")!;
  expect(logo.getAttribute("transform")).not.toContain("translate(20 10)");
  timeline.pause().time(3.1);
  expect(logo.getAttribute("transform")).toMatch(/^translate\(20 10\) scale\(0\.18333/);
  remove();
});

test("setelah selesai tirai dilepas dan tidak diputar lagi", () => {
  brandAt(20, 10);
  expect(shouldPlayIntro()).toBe(true);
  playIntro().timeline.progress(1);
  expect(document.querySelector(".calm-intro")).toBeNull();
  expect(shouldPlayIntro()).toBe(false);
});

test("ukuran layar berubah: pembuka langsung selesai", () => {
  brandAt(20, 10);
  playIntro();
  window.dispatchEvent(new Event("resize"));
  expect(document.querySelector(".calm-intro")).toBeNull();
});

test("cahaya berjalan bertahap, tidak melompat", () => {
  brandAt(20, 10);
  const { timeline, remove } = playIntro();
  const light = document.querySelector<SVGPathElement>(".calm-intro-inti")!;
  timeline.pause();
  const offsets = [0.2, 0.4, 0.6].map((t) => (timeline.time(t), parseFloat(light.style.strokeDashoffset)));
  expect(new Set(offsets).size).toBe(3);
  expect(offsets[0]).toBeGreaterThan(offsets[2]);
  remove();
});
