import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DonationProvider } from "../../donasi/DonationContext";
import { ActivitiesSection } from "./ActivitiesSection";

function setup() {
  const onNavigate = vi.fn();
  const utils = render(
    <DonationProvider>
      <ActivitiesSection onNavigate={onNavigate} />
    </DonationProvider>
  );
  return { onNavigate, user: userEvent.setup(), ...utils };
}

const toggles = () => screen.getAllByRole("button", { expanded: undefined }).filter((b) => b.hasAttribute("aria-expanded"));

test("kegiatan bisa dibuka-tutup dengan aria-expanded, satu terbuka", async () => {
  const { user } = setup();
  const [first, second] = toggles();
  expect(first).toHaveAttribute("aria-expanded", "true");
  expect(second).toHaveAttribute("aria-expanded", "false");
  await user.click(second);
  expect(second).toHaveAttribute("aria-expanded", "true");
  expect(first).toHaveAttribute("aria-expanded", "false");
});

test("tanpa nomor urut, tanpa label aktif, dan tanpa klaim angka besar", () => {
  const { container } = setup();
  expect(container.textContent).not.toMatch(/\b0[1-9]\b|ribuan|1\.000|● Aktif/);
  expect(screen.getByRole("heading", { level: 2, name: "Kegiatan yang bisa Anda ikuti" })).toBeInTheDocument();
});

test("kegiatan terbuka punya ajakan donasi", async () => {
  const { user } = setup();
  await user.click(screen.getByRole("button", { name: "Ikut berkontribusi" }));
  expect(await screen.findByRole("dialog")).toBeInTheDocument();
});

test("kegiatan aula mengarah ke halaman sewa ruangan", async () => {
  const { user, onNavigate } = setup();
  await user.click(screen.getByRole("button", { name: /Aula Masjid/ }));
  await user.click(screen.getByRole("button", { name: "Lihat sewa ruangan" }));
  expect(onNavigate).toHaveBeenCalledWith({ kind: "view", view: "sewa-ruangan" });
});
