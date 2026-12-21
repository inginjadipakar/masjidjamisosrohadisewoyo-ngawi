import { readFileSync } from "node:fs";
import { useRef } from "react";
import { render } from "@testing-library/react";
import { prefersReducedMotion, useCalmReveal, useInlayDraw } from "./motion";

function mockMotion(reduce: boolean) {
  vi.spyOn(window, "matchMedia").mockImplementation((query: string) => ({
    matches: reduce ? query.includes(": reduce") : query.includes("no-preference"),
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }));
}

afterEach(() => vi.restoreAllMocks());

function Probe() {
  const scope = useRef<HTMLElement>(null);
  const line = useRef<HTMLDivElement>(null);
  useCalmReveal(scope);
  useInlayDraw(line, scope);
  return (
    <section ref={scope}>
      <div ref={line} data-testid="inlay" />
      <p data-reveal>Halo</p>
      <img data-reveal="curtain" src="/media/image/aula.jpg" alt="foto" />
    </section>
  );
}

test("prefersReducedMotion membaca media query", () => {
  mockMotion(true);
  expect(prefersReducedMotion()).toBe(true);
  mockMotion(false);
  expect(prefersReducedMotion()).toBe(false);
});

test("reduced motion: elemen [data-reveal] dan inlay tidak diberi style tersembunyi", () => {
  mockMotion(true);
  const { getByText, getByAltText, getByTestId } = render(<Probe />);
  for (const el of [getByText("Halo"), getByAltText("foto"), getByTestId("inlay")]) {
    expect(el.style.opacity).not.toBe("0");
    expect(el.style.transform).toBe("");
    expect(el.style.clipPath ?? "").toBe("");
  }
});

test("gerak normal: elemen diberi keadaan awal lewat JS, dan dibersihkan saat dilepas", () => {
  mockMotion(false);
  const { getByText, unmount } = render(<Probe />);
  const p = getByText("Halo");
  expect(p.style.opacity).toBe("0");
  unmount();
  expect(p.style.opacity).not.toBe("0");
});

test("tidak ada CSS yang menyembunyikan [data-reveal]", () => {
  const css = readFileSync("src/styles/calm.css", "utf8");
  expect(css).not.toMatch(/\[data-reveal[^\]]*\][^{]*\{[^}]*(opacity:\s*0|clip-path)/);
});

test("gerak normal: elemen yang menunggu tampil tetap terbaca pembaca layar", () => {
  mockMotion(false);
  const { getByText } = render(<Probe />);
  // visibility:hidden mengeluarkan elemen dari pohon aksesibilitas; opacity tidak.
  expect(getByText("Halo").style.visibility).not.toBe("hidden");
});
