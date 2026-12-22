import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DonationProvider } from "../../donasi/DonationContext";
import { GivingSection } from "./GivingSection";

function setup() {
  const onNavigate = vi.fn();
  const utils = render(
    <DonationProvider>
      <GivingSection onNavigate={onNavigate} />
    </DonationProvider>
  );
  return { onNavigate, user: userEvent.setup(), ...utils };
}
const accounts = () => screen.getByRole("region", { name: "Daftar rekening resmi" });

afterEach(() => Object.defineProperty(navigator, "clipboard", { configurable: true, value: undefined }));

test("setiap tujuan membuka pop up langsung ke rekeningnya", async () => {
  const { user } = setup();
  await user.click(screen.getByRole("button", { name: "Donasi untuk Wakaf & pembangunan" }));
  const dialog = await screen.findByRole("dialog");
  expect(within(dialog).getByRole("heading", { name: "Transfer ke rekening ini" })).toBeInTheDocument();
  expect(within(dialog).getByText("7271 6139 83")).toBeInTheDocument();
});

test("empat tujuan tampil dengan kalimat dampaknya", () => {
  setup();
  for (const name of ["Infak & sedekah masjid", "Wakaf & pembangunan", "Santunan yatim & qurban", "Zakat"]) {
    expect(screen.getByRole("heading", { level: 3, name })).toBeInTheDocument();
  }
  expect(screen.getByText(/bisyaroh ustadz dan marbot/)).toBeInTheDocument();
});

test("daftar rekening: tiga nomor, zakat placeholder tanpa salin, tanpa BUMM", () => {
  setup();
  const list = accounts();
  for (const no of ["7271 6136 38", "7271 6139 83", "7271 6138 51"]) expect(within(list).getByText(no)).toBeInTheDocument();
  expect(within(list).queryByText(/7271 6141 22/)).toBeNull();
  expect(within(list).getByText(/sedang disiapkan pengurus/i)).toBeInTheDocument();
  expect(within(list).getAllByRole("button", { name: /^Salin/ })).toHaveLength(3);
});

test("Salin berhasil → tersalin", async () => {
  const { user } = setup();
  const writeText = vi.fn().mockResolvedValue(undefined);
  Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
  await user.click(within(accounts()).getAllByRole("button", { name: /^Salin/ })[0]);
  expect(writeText).toHaveBeenCalledWith("7271613638");
  expect(await within(accounts()).findByText("Nomor rekening tersalin.")).toBeInTheDocument();
});

test("Salin gagal → teks salin manual", async () => {
  const { user } = setup();
  Object.defineProperty(navigator, "clipboard", { configurable: true, value: undefined });
  await user.click(within(accounts()).getAllByRole("button", { name: /^Salin/ })[0]);
  expect(await within(accounts()).findByText("Salin manual: 7271 6136 38")).toBeInTheDocument();
});

test("tanpa pilihan bulanan dan tanpa klaim angka", () => {
  const { container } = setup();
  expect(screen.queryByText(/bulanan/i)).toBeNull();
  expect(container.textContent).not.toMatch(/1\.000|ribuan/);
});

test("tautan hitung zakat", async () => {
  const { user, onNavigate } = setup();
  await user.click(screen.getByRole("button", { name: "Hitung zakat Anda dulu" }));
  expect(onNavigate).toHaveBeenCalledWith({ kind: "view", view: "zakat", hash: "zakat" });
});
