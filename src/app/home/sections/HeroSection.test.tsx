import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DonationProvider } from "../../donasi/DonationContext";
import { HeroSection } from "./HeroSection";

function setup() {
  const onExplore = vi.fn();
  const utils = render(
    <DonationProvider>
      <HeroSection onExplore={onExplore} />
    </DonationProvider>
  );
  return { onExplore, user: userEvent.setup(), ...utils };
}

test("hero: judul, Donasi membuka pop up, tanpa klaim angka", async () => {
  const { user, container } = setup();
  expect(screen.getByRole("heading", { level: 1, name: "Rumah Allah yang terbuka untuk semua." })).toBeInTheDocument();
  expect(container.textContent).not.toMatch(/1\.000|seribu|ribuan/i);
  await user.click(screen.getByRole("button", { name: "Donasi" }));
  expect(await screen.findByRole("dialog")).toBeInTheDocument();
});

test("Kenali kegiatan masjid memanggil onExplore", async () => {
  const { user, onExplore } = setup();
  await user.click(screen.getByRole("button", { name: "Kenali kegiatan masjid" }));
  expect(onExplore).toHaveBeenCalledTimes(1);
});

test("foto hero adalah foto jamaah asli dengan teks alternatif yang menjelaskan", () => {
  setup();
  const img = screen.getByRole("img", { name: /jamaah/i });
  expect(img.getAttribute("src")).toMatch(/^\/media\/image\//);
  expect(img.closest("figure")?.textContent).toMatch(/ruang utama masjid/i);
});

test("tanpa label kecil di atas judul", () => {
  setup();
  const h1 = screen.getByRole("heading", { level: 1 });
  expect(h1.previousElementSibling).toBeNull();
});
