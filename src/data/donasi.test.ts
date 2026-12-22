import {
  BANK_ACCOUNTS,
  DONATION_PURPOSES,
  buildDonationWhatsAppUrl,
  formatAccountNo,
  formatRupiah,
  parseNominal,
} from "./donasi";

const decode = (url: string) => decodeURIComponent(url.split("?text=")[1]);

test("nomor rekening tidak berubah", () => {
  expect(BANK_ACCOUNTS.operasional.accountNo).toBe("7271613638");
  expect(BANK_ACCOUNTS.bumm.accountNo).toBe("7271614122");
  expect(BANK_ACCOUNTS.investasi.accountNo).toBe("7271613983");
  expect(BANK_ACCOUNTS.event.accountNo).toBe("7271613851");
  expect(BANK_ACCOUNTS.zakat.accountNo).toBeNull();
});

test("tujuan memetakan ke rekening yang disepakati dan BUMM tidak ada", () => {
  expect(DONATION_PURPOSES.map((p) => [p.id, p.accountId])).toEqual([
    ["infak", "operasional"],
    ["wakaf", "investasi"],
    ["santunan", "event"],
    ["zakat", "zakat"],
  ]);
});

test("parseNominal membaca format Indonesia", () => {
  expect(parseNominal("1.500.000")).toBe(1500000);
  expect(parseNominal("Rp 250,000")).toBe(250000);
  expect(parseNominal("")).toBe(0);
});

test("format nomor rekening dan rupiah", () => {
  expect(formatAccountNo("7271613638")).toBe("7271 6136 38");
  expect(formatRupiah(250000)).toBe("Rp 250.000");
});

test("pesan WA berisi tujuan, nominal, dan rekening", () => {
  const url = buildDonationWhatsAppUrl({ purposeId: "wakaf", amount: 100000 });
  expect(url.startsWith("https://wa.me/6287894416915?text=")).toBe(true);
  const text = decode(url);
  expect(text).toContain("Wakaf & pembangunan");
  expect(text).toContain("Rp 100.000");
  expect(text).toContain("7271613983");
});

test("tanpa nominal, pesan tidak menyebut Rp", () => {
  expect(decode(buildDonationWhatsAppUrl({ purposeId: "infak" }))).not.toContain("Rp");
  expect(decode(buildDonationWhatsAppUrl({ purposeId: "infak", amount: 0 }))).not.toContain("Rp");
});

test("zakat tanpa rekening meminta arahan pengurus", () => {
  const text = decode(buildDonationWhatsAppUrl({ purposeId: "zakat", amount: 2500000 }));
  expect(text).toContain("zakat");
  expect(text).toContain("Rp 2.500.000");
  expect(text).toMatch(/rekening zakat/i);
});
