import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DonationProvider } from "../donasi/DonationContext";
import { ZakatPage } from "./ZakatPage";
import { ZAKAT_ACUAN } from "../../data/zakat";
import { formatRupiah } from "../../data/donasi";

function setup() {
  const user = userEvent.setup();
  const onBack = vi.fn();
  render(
    <DonationProvider>
      <ZakatPage onBack={onBack} />
    </DonationProvider>
  );
  return { user, onBack };
}

const main = () => screen.getByRole("region", { name: /hitung zakat/i });

test("penghasilan 10jt → zakat Rp 250.000 dan tombol bayar membuka pop up zakat", async () => {
  const { user } = setup();
  await user.type(within(main()).getByLabelText(/penghasilan bruto per bulan/i), "10000000");
  expect(within(main()).getByLabelText(/penghasilan bruto per bulan/i)).toHaveValue("10.000.000");
  expect(within(main()).getByText("Rp 250.000")).toBeInTheDocument();
  await user.click(within(main()).getByRole("button", { name: "Bayar zakat ini" }));
  const dialog = await screen.findByRole("dialog");
  expect(within(dialog).getByRole("radio", { name: /^Zakat/ })).toBeChecked();
  expect(within(dialog).getByRole("radio", { name: "250rb" })).toBeChecked();
});

test("di bawah nisab → pesan belum wajib dan tombol Bersedekah", async () => {
  const { user } = setup();
  await user.type(within(main()).getByLabelText(/penghasilan bruto per bulan/i), "3000000");
  expect(within(main()).getByText(/belum mencapai nisab/i)).toBeInTheDocument();
  expect(within(main()).queryByRole("button", { name: "Bayar zakat ini" })).toBeNull();
  await user.click(within(main()).getByRole("button", { name: "Bersedekah" }));
  const dialog = await screen.findByRole("dialog");
  expect(within(dialog).getByRole("radio", { name: /Infak & sedekah masjid/ })).toBeChecked();
});

test("belum ada isian → belum menampilkan hasil", () => {
  setup();
  expect(within(main()).queryByText(/belum mencapai nisab/i)).toBeNull();
  expect(within(main()).queryByRole("button", { name: "Bayar zakat ini" })).toBeNull();
});

test("harga emas bisa diubah dan mengubah nisab maal", async () => {
  const { user } = setup();
  await user.click(within(main()).getByRole("radio", { name: "Maal" }));
  expect(within(main()).getByText(formatRupiah(85 * ZAKAT_ACUAN.hargaEmasPerGram))).toBeInTheDocument();
  const harga = within(main()).getByLabelText(/harga emas per gram \(bisa anda ubah\)/i);
  await user.clear(harga);
  await user.type(harga, "1000000");
  expect(within(main()).getByText("Rp 85.000.000")).toBeInTheDocument();
  expect(within(main()).getByText(/dimiliki selama satu tahun/i)).toBeInTheDocument();
});

test("pertanian tadah hujan memakai 10%", async () => {
  const { user } = setup();
  await user.click(within(main()).getByRole("radio", { name: "Pertanian" }));
  await user.type(within(main()).getByLabelText(/hasil panen/i), "1000");
  await user.click(within(main()).getByRole("radio", { name: /tadah hujan/i }));
  expect(within(main()).getByText(formatRupiah(0.1 * 1000 * ZAKAT_ACUAN.hargaGabahPerKg))).toBeInTheDocument();
});

test("fitrah: jumlah jiwa × nilai per jiwa", async () => {
  const { user } = setup();
  await user.click(within(main()).getByRole("radio", { name: "Fitrah" }));
  await user.type(within(main()).getByLabelText(/jumlah jiwa/i), "4");
  expect(within(main()).getByText(formatRupiah(4 * ZAKAT_ACUAN.fitrahPerJiwaRupiah))).toBeInTheDocument();
});

test("perdagangan tampil sebagai kalkulator terpisah", async () => {
  const { user } = setup();
  const dagang = screen.getByRole("region", { name: /zakat perdagangan/i });
  await user.type(within(dagang).getByLabelText(/persediaan barang/i), "500000000");
  expect(within(dagang).getByText(formatRupiah(0.025 * 500_000_000))).toBeInTheDocument();
  expect(within(dagang).getByText(/dimiliki selama satu tahun/i)).toBeInTheDocument();
});

test("tanggal berlaku acuan tampil, tombol Kembali memanggil onBack", async () => {
  const { user, onBack } = setup();
  expect(screen.getByText(/berlaku per 21 Desember 2026/i)).toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: /kembali ke beranda/i }));
  expect(onBack).toHaveBeenCalled();
});
