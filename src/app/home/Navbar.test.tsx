import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DonationProvider } from "../donasi/DonationContext";
import { Navbar } from "./Navbar";

function setup() {
  const user = userEvent.setup();
  const onNavigate = vi.fn();
  const onHome = vi.fn();
  render(
    <DonationProvider>
      <Navbar onNavigate={onNavigate} onHome={onHome} />
    </DonationProvider>
  );
  return { user, onNavigate, onHome };
}

const desktop = () => screen.getByRole("navigation", { name: /utama/i });

test("Donasi membuka pop up", async () => {
  const { user } = setup();
  await user.click(within(desktop()).getByRole("button", { name: "Donasi" }));
  expect(await screen.findByRole("dialog")).toBeInTheDocument();
});

test("dropdown dibuka dengan papan ketik, Esc menutup dan mengembalikan fokus", async () => {
  const { user } = setup();
  const trigger = within(desktop()).getByRole("button", { name: "Baitul Mal" });
  trigger.focus();
  await user.keyboard("{Enter}");
  expect(trigger).toHaveAttribute("aria-expanded", "true");
  expect(within(desktop()).getByRole("button", { name: "Kalkulator Zakat" })).toBeVisible();
  await user.keyboard("{Escape}");
  expect(trigger).toHaveAttribute("aria-expanded", "false");
  expect(trigger).toHaveFocus();
});

test("memilih item memanggil onNavigate dengan target hasil resolveNavTarget", async () => {
  const { user, onNavigate } = setup();
  await user.click(within(desktop()).getByRole("button", { name: "Baitul Muamalah" }));
  await user.click(within(desktop()).getByRole("button", { name: "Sewa Ruangan" }));
  expect(onNavigate).toHaveBeenCalledWith({ kind: "view", view: "sewa-ruangan" });
});

test("item segera dibuka tidak memanggil onNavigate", async () => {
  const { user, onNavigate } = setup();
  await user.click(within(desktop()).getByRole("button", { name: "Baitul Mal" }));
  await user.click(within(desktop()).getByRole("button", { name: /BMT/ }));
  expect(onNavigate).not.toHaveBeenCalled();
});

test("tautan Zakat membuka halaman zakat", async () => {
  const { user, onNavigate } = setup();
  await user.click(within(desktop()).getByRole("button", { name: "Zakat" }));
  expect(onNavigate).toHaveBeenCalledWith({ kind: "view", view: "zakat", hash: "zakat" });
});

test("menu HP: Esc menutup panel", async () => {
  const { user } = setup();
  const menu = screen.getByRole("button", { name: "Menu" });
  await user.click(menu);
  expect(menu).toHaveAttribute("aria-expanded", "true");
  expect(screen.getByRole("navigation", { name: /menu ponsel/i })).toBeInTheDocument();
  await user.keyboard("{Escape}");
  expect(screen.queryByRole("navigation", { name: /menu ponsel/i })).toBeNull();
  expect(menu).toHaveFocus();
});

test("menu HP dibuka lagi dalam keadaan semua grup tertutup", async () => {
  const { user } = setup();
  const menu = screen.getByRole("button", { name: "Menu" });
  await user.click(menu);
  const mobile = () => screen.getByRole("navigation", { name: /menu ponsel/i });
  await user.click(within(mobile()).getByRole("button", { name: "Baitul Muamalah" }));
  expect(within(mobile()).getByRole("button", { name: "Baitul Muamalah" })).toHaveAttribute("aria-expanded", "true");
  await user.keyboard("{Escape}");
  await user.click(menu);
  expect(within(mobile()).getByRole("button", { name: "Baitul Muamalah" })).toHaveAttribute("aria-expanded", "false");
});

test("diarahkan dengan tetikus: panel terbuka, klik membiarkannya terbuka, klik lagi menutup", async () => {
  const { user } = setup();
  const trigger = within(desktop()).getByRole("button", { name: "Baitullah" });
  await user.hover(trigger);
  await waitFor(() => expect(trigger).toHaveAttribute("aria-expanded", "true"));
  await user.click(trigger);
  expect(trigger).toHaveAttribute("aria-expanded", "true");
  await user.click(trigger);
  expect(trigger).toHaveAttribute("aria-expanded", "false");
});

test("menu HP mengunci gulir halaman dan melepasnya saat ditutup", async () => {
  const { user } = setup();
  const menu = screen.getByRole("button", { name: "Menu" });
  await user.click(menu);
  expect(document.documentElement.style.overflow).toBe("hidden");
  await user.click(menu);
  expect(document.documentElement.style.overflow).toBe("");
});
