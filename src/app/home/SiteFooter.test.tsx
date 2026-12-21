import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DonationProvider } from "../donasi/DonationContext";
import { SiteFooter } from "./SiteFooter";

function setup() {
  const onNavigate = vi.fn();
  const utils = render(
    <DonationProvider>
      <SiteFooter onNavigate={onNavigate} />
    </DonationProvider>
  );
  return { onNavigate, user: userEvent.setup(), ...utils };
}
afterEach(() => Object.defineProperty(navigator, "clipboard", { configurable: true, value: undefined }));

test("BUMM tampil di footer sebagai pembayaran layanan dengan tombol salin", () => {
  setup();
  const bumm = screen.getByRole("region", { name: "Pembayaran layanan masjid" });
  expect(within(bumm).getByText("7271 6141 22")).toBeInTheDocument();
  expect(within(bumm).getByRole("button", { name: /salin/i })).toBeInTheDocument();
});

test("salin BUMM gagal → salin manual", async () => {
  const { user } = setup();
  Object.defineProperty(navigator, "clipboard", { configurable: true, value: undefined });
  const bumm = screen.getByRole("region", { name: "Pembayaran layanan masjid" });
  await user.click(within(bumm).getByRole("button", { name: /salin/i }));
  expect(await within(bumm).findByText("Salin manual: 7271 6141 22")).toBeInTheDocument();
});

test("Donasi Sekarang membuka pop up", async () => {
  const { user } = setup();
  await user.click(screen.getByRole("button", { name: "Donasi sekarang" }));
  expect(await screen.findByRole("dialog")).toBeInTheDocument();
});

test("alamat, email, dan WhatsApp tetap", () => {
  setup();
  expect(screen.getByText(/Jalan Monginsidi No\. 51/)).toBeInTheDocument();
  const mail = screen.getAllByRole("link").find((l) => l.getAttribute("href") === "mailto:masjidjamisosrohadisewoyo@gmail.com");
  expect(mail?.textContent).toBe("masjidjamisosrohadisewoyo@gmail.com");
  expect(screen.getByRole("link", { name: /0878 9441 6915/ })).toHaveAttribute("href", "https://wa.me/6287894416915");
});

test("tautan program memanggil onNavigate; tanpa tautan mati", async () => {
  const { user, onNavigate, container } = setup();
  await user.click(screen.getByRole("button", { name: "Baitul Mal" }));
  expect(onNavigate).toHaveBeenCalledWith({ kind: "pillar", index: 1 });
  await user.click(screen.getByRole("button", { name: "Kalkulator Zakat" }));
  expect(onNavigate).toHaveBeenCalledWith({ kind: "view", view: "zakat", hash: "zakat" });
  expect(container.querySelector('a[href="#"]')).toBeNull();
});

test("kredit pembuat tetap", () => {
  setup();
  expect(screen.getByRole("link", { name: "Dadan Satria" })).toHaveAttribute("href", "https://wa.me/628813224569");
});
