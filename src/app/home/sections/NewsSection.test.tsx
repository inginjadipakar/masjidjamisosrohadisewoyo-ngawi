import { render, screen } from "@testing-library/react";
import { NewsSection } from "./NewsSection";

test("berita tampil sebagai daftar dengan judul, tanggal, dan pilar; tanpa klaim angka", () => {
  const { container } = render(<NewsSection />);
  expect(screen.getByRole("heading", { level: 2, name: "Berita & aktivitas" })).toBeInTheDocument();
  const items = screen.getAllByRole("article");
  expect(items.length).toBeGreaterThanOrEqual(4);
  expect(screen.getByRole("heading", { level: 3, name: /Kelas Tahsin Batch 12/ })).toBeInTheDocument();
  expect(screen.getByText("10 Juli 2026")).toBeInTheDocument();
  expect(container.querySelector("time[datetime='2026-07-10']")).not.toBeNull();
  expect(container.textContent).not.toMatch(/1\.000|seribu|ribuan/);
  expect(container.querySelector("#berita-section")).not.toBeNull();
});

test("tanpa tombol 'Lihat Semua' yang tidak menuju ke mana-mana", () => {
  render(<NewsSection />);
  expect(screen.queryByRole("button", { name: /lihat semua/i })).toBeNull();
});
