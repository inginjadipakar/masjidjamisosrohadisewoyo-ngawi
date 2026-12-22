import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DonationProvider, useDonation } from "./DonationContext";
import type { DonationPurposeId } from "../../data/donasi";

function Opener({ init }: { init?: { purposeId?: DonationPurposeId; amount?: number } }) {
  const { openDonation } = useDonation();
  return <button onClick={() => openDonation(init)}>Buka donasi</button>;
}

function setup(init?: { purposeId?: DonationPurposeId; amount?: number }) {
  const user = userEvent.setup();
  render(
    <DonationProvider>
      <Opener init={init} />
    </DonationProvider>
  );
  return user;
}

async function openAndGoTo(user: ReturnType<typeof userEvent.setup>, purposeLabel: string) {
  await user.click(screen.getByRole("button", { name: "Buka donasi" }));
  await user.click(screen.getByRole("radio", { name: new RegExp(purposeLabel, "i") }));
  await user.click(screen.getByRole("button", { name: "Lanjut" }));
}

test("langkah 1 → 2 menampilkan rekening sesuai tujuan", async () => {
  const user = setup();
  await openAndGoTo(user, "Wakaf & pembangunan");
  expect(screen.getByRole("heading", { name: "Transfer ke rekening ini" })).toBeInTheDocument();
  expect(screen.getByText("7271 6139 83")).toBeInTheDocument();
});

test("isian awal dari kalkulator: langsung ke langkah 2, Kembali menunjukkan pilihan terisi", async () => {
  const user = setup({ purposeId: "zakat", amount: 2500000 });
  await user.click(screen.getByRole("button", { name: "Buka donasi" }));
  expect(screen.getByRole("heading", { name: "Transfer ke rekening ini" })).toBeInTheDocument();
  expect(screen.getByText("Rp 2.500.000")).toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: "Kembali" }));
  expect(screen.getByRole("radio", { name: /^Zakat/ })).toBeChecked();
  expect(screen.getByRole("textbox", { name: /nominal lainnya/i })).toHaveValue("2.500.000");
});

test("nominal preset dari isian awal memilih chip-nya", async () => {
  const user = setup({ purposeId: "zakat", amount: 250000 });
  await user.click(screen.getByRole("button", { name: "Buka donasi" }));
  await user.click(screen.getByRole("button", { name: "Kembali" }));
  expect(screen.getByRole("radio", { name: "250rb" })).toBeChecked();
});

test("pindah langkah memindahkan fokus ke judul langkah", async () => {
  const user = setup();
  await openAndGoTo(user, "Infak & sedekah masjid");
  expect(screen.getByRole("heading", { name: "Transfer ke rekening ini" })).toHaveFocus();
  await user.click(screen.getByRole("button", { name: "Kembali" }));
  expect(screen.getByRole("heading", { name: "Mau berdonasi untuk apa?" })).toHaveFocus();
});

test("zakat: tanpa nomor dan tanpa tombol Salin, WA tetap ada", async () => {
  const user = setup();
  await openAndGoTo(user, "^Zakat");
  expect(screen.queryByRole("button", { name: /salin/i })).toBeNull();
  expect(screen.getByText(/sedang disiapkan pengurus/i)).toBeInTheDocument();
  // Belum ada yang ditransfer: tombol menyebut aksi sebenarnya
  expect(screen.queryByRole("button", { name: /konfirmasi lewat whatsapp/i })).toBeNull();
  expect(screen.getByRole("button", { name: "Minta nomor rekening lewat WhatsApp" })).toBeInTheDocument();
});

test("lanjut tanpa nominal diperbolehkan", async () => {
  const user = setup();
  await openAndGoTo(user, "Infak & sedekah masjid");
  expect(screen.getByRole("heading", { name: "Transfer ke rekening ini" })).toBeInTheDocument();
});

test("lanjut tanpa memilih tujuan memberi petunjuk, tidak pindah langkah", async () => {
  const user = setup();
  await user.click(screen.getByRole("button", { name: "Buka donasi" }));
  await user.click(screen.getByRole("button", { name: "Lanjut" }));
  expect(screen.getByText(/pilih salah satu tujuan/i)).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Mau berdonasi untuk apa?" })).toBeInTheDocument();
});

test("Salin menulis nomor ke clipboard", async () => {
  const user = setup();
  const writeText = vi.spyOn(navigator.clipboard, "writeText");
  await openAndGoTo(user, "Infak & sedekah masjid");
  await user.click(screen.getByRole("button", { name: /salin/i }));
  expect(writeText).toHaveBeenCalledWith("7271613638");
  expect(await screen.findByText(/tersalin/i)).toBeInTheDocument();
});

test("clipboard tidak tersedia → teks salin manual", async () => {
  const user = setup();
  const original = Object.getOwnPropertyDescriptor(navigator, "clipboard");
  Object.defineProperty(navigator, "clipboard", { value: undefined, configurable: true });
  try {
    await openAndGoTo(user, "Infak & sedekah masjid");
    await user.click(screen.getByRole("button", { name: /salin/i }));
    expect(await screen.findByText("Salin manual: 7271 6136 38")).toBeInTheDocument();
  } finally {
    if (original) Object.defineProperty(navigator, "clipboard", original);
  }
});

test("Konfirmasi membuka WA dengan tujuan & nominal", async () => {
  const open = vi.spyOn(window, "open").mockImplementation(() => null);
  const user = setup();
  await user.click(screen.getByRole("button", { name: "Buka donasi" }));
  await user.click(screen.getByRole("radio", { name: /Santunan yatim & qurban/i }));
  await user.click(screen.getByRole("radio", { name: "100rb" }));
  await user.click(screen.getByRole("button", { name: "Lanjut" }));
  await user.click(screen.getByRole("button", { name: /konfirmasi lewat whatsapp/i }));
  const url = String(open.mock.calls[0][0]);
  expect(url).toContain("6287894416915");
  expect(url).toContain(encodeURIComponent("Santunan yatim & qurban"));
  expect(decodeURIComponent(url)).toContain("Rp 100.000");
  open.mockRestore();
});

test("Esc menutup dialog", async () => {
  const user = setup();
  await user.click(screen.getByRole("button", { name: "Buka donasi" }));
  expect(screen.getByRole("dialog")).toBeInTheDocument();
  await user.keyboard("{Escape}");
  expect(screen.queryByRole("dialog")).toBeNull();
});
