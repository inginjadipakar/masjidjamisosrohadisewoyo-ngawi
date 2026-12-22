import { fireEvent, render, screen } from "@testing-library/react";
import { PrayerSection } from "./PrayerSection";

afterEach(() => vi.useRealTimers());

test("menampilkan lima waktu dan menandai shalat berikutnya", () => {
  vi.useFakeTimers({ now: new Date("2026-12-22T13:00:00+07:00") });
  render(<PrayerSection />);
  const items = screen.getAllByRole("listitem");
  expect(items.map((i) => i.textContent?.replace(/[\d.]+/, ""))).toEqual(["Subuh", "Dzuhur", "Ashar", "Maghrib", "Isya"]);
  expect(items[2]).toHaveAttribute("aria-current", "time");
  expect(screen.getByText(/Ashar pukul 15\.0/)).toBeInTheDocument();
  expect(screen.getByText(/Selasa, 22 Desember 2026/)).toBeInTheDocument();
});

test("lokasi masjid ada bersama waktu shalat", () => {
  render(<PrayerSection />);
  expect(screen.getByText(/Jalan Monginsidi No\. 51/)).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Buka petunjuk jalan" })).toHaveAttribute(
    "href",
    expect.stringContaining("google.com/maps/dir")
  );
});

test("latar mengikuti jam sekarang; menyentuh waktu lain memperlihatkan suasananya", () => {
  vi.useFakeTimers({ now: new Date("2026-12-22T16:00:00+07:00") });
  const { container } = render(<PrayerSection />);
  const section = container.querySelector("section");
  expect(section).toHaveAttribute("data-suasana", "ashar");
  fireEvent.pointerEnter(screen.getAllByRole("listitem")[0]);
  expect(section).toHaveAttribute("data-suasana", "subuh");
  fireEvent.pointerLeave(screen.getByRole("list"));
  expect(section).toHaveAttribute("data-suasana", "ashar");
});
