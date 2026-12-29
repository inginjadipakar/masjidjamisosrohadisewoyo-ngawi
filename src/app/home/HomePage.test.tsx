import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { act, render } from "@testing-library/react";
import { DonationProvider } from "../donasi/DonationContext";
import { HomePage } from "./HomePage";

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

const renderHome = () =>
  render(
    <DonationProvider>
      <HomePage onNavigate={() => {}} />
    </DonationProvider>
  );

test("beranda bebas klaim angka; foto stok hanya untuk suasana, bukan masjid atau jamaah", () => {
  const { container } = renderHome();
  expect(container.textContent).not.toMatch(/1\.000|seribu|ribuan/i);
  const srcs = [...container.querySelectorAll("img")].map((img) => img.getAttribute("src") ?? "");
  for (const src of srcs) expect(src).not.toMatch(/^https?:/);
  // Diizinkan pemilik 2026-12-22: langit, daun, tangkai padi, dan beras.
  for (const src of srcs.filter((src) => src.includes("unsplash")))
    expect(src).toMatch(/unsplash\/(awan-lebar|daun-lebar|padi-1280|beras-480|suasana\/(ikon-)?[a-z]+(-lebar)?)\.webp$/);
});

test("tidak ada foto yang dipakai dua kali di beranda", () => {
  const { container } = renderHome();
  // Jendela pilar (aria-hidden) mengulang foto tiap pilar; hanya salah satunya yang tampil per ukuran layar.
  const srcs = [...container.querySelectorAll("img")]
    .filter((i) => !i.closest("[aria-hidden]"))
    .map((i) => i.getAttribute("src"));
  expect(new Set(srcs).size).toBe(srcs.length);
  // Isi berkas dibandingkan juga: beberapa foto tersimpan dua kali dengan nama berbeda.
  const isi = srcs.map((src) => createHash("md5").update(readFileSync(`public${decodeURI(src!)}`)).digest("hex"));
  expect(new Set(isi).size).toBe(isi.length);
});

test("reduced motion: tidak ada elemen yang tertinggal tersembunyi", async () => {
  mockMotion(true);
  const { container } = renderHome();
  await act(async () => {});
  const hidden = [...container.querySelectorAll<HTMLElement>("*")].filter(
    (el) => el.style.opacity === "0" || el.style.clipPath.includes("100%") || el.style.visibility === "hidden"
  );
  expect(hidden).toEqual([]);
});

test("foto dan video tampil utuh, tanpa potongan lengkung", () => {
  mockMotion(true);
  const { container } = renderHome();
  expect(container.querySelector("#calm-lengkung, .calm-arch")).toBeNull();
  const css = readFileSync("src/styles/calm.css", "utf8");
  expect(css).not.toMatch(/calm-lengkung|calm-arch/);
});

test("urutan section sesuai cerita", () => {
  const { container } = renderHome();
  const ids = [...container.querySelectorAll("section[id]")].map((s) => s.id);
  expect(ids).toEqual(["shalat-section", "story-section", "pilar-section", "program-section", "cta-section", "donasi-section", "berita-section"]);
  expect(container.querySelector("h1")).not.toBeNull();
  expect(container.querySelectorAll("h1")).toHaveLength(1);
});
