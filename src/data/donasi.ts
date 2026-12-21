/* ──────────────────────────────────────────────────────────
   Data donasi Masjid Jami Sosrohadisewoyo.
   Nomor rekening dan nomor WhatsApp di sini TIDAK BOLEH diubah
   tanpa keputusan pengurus.
   ────────────────────────────────────────────────────────── */

export type DonationPurposeId = "infak" | "wakaf" | "santunan" | "zakat";

export interface BankAccount {
  id: "operasional" | "investasi" | "event" | "bumm" | "zakat";
  title: string;
  bank: string;
  /** null = rekening belum tersedia; jangan pernah isi nomor palsu. */
  accountNo: string | null;
  holder: string;
}

const BSI = "Bank Syariah Indonesia (BSI)";
const HOLDER = "Masjid Jami Sosrohadisewoyo";

export const BANK_ACCOUNTS: Record<BankAccount["id"], BankAccount> = {
  operasional: { id: "operasional", title: "Rekening Operasional", bank: BSI, accountNo: "7271613638", holder: HOLDER },
  investasi: { id: "investasi", title: "Rekening Investasi & Wakaf", bank: BSI, accountNo: "7271613983", holder: HOLDER },
  event: { id: "event", title: "Rekening Santunan & Event", bank: BSI, accountNo: "7271613851", holder: HOLDER },
  bumm: { id: "bumm", title: "Rekening BUMM (pembayaran layanan)", bank: BSI, accountNo: "7271614122", holder: HOLDER },
  // Rekening zakat sedang disiapkan pengurus. Isi nomornya di sini bila sudah ada.
  zakat: { id: "zakat", title: "Rekening Zakat", bank: BSI, accountNo: null, holder: HOLDER },
};

export interface DonationPurpose {
  id: DonationPurposeId;
  label: string;
  accountId: BankAccount["id"];
  impact: string;
}

export const DONATION_PURPOSES: DonationPurpose[] = [
  {
    id: "infak",
    label: "Infak & sedekah masjid",
    accountId: "operasional",
    impact: "Menjaga ibadah harian: bisyaroh ustadz dan marbot, listrik, wifi dakwah, dan perbaikan kecil.",
  },
  {
    id: "wakaf",
    label: "Wakaf & pembangunan",
    accountId: "investasi",
    impact: "Membangun dan memperbaiki sarana masjid, wakaf Al-Qur'an, dan ATM Beras.",
  },
  {
    id: "santunan",
    label: "Santunan yatim & qurban",
    accountId: "event",
    impact: "Santunan anak yatim dan dhuafa, Idul Qurban, dan peringatan hari besar Islam.",
  },
  {
    id: "zakat",
    label: "Zakat",
    accountId: "zakat",
    impact: "Disalurkan kepada yang berhak menerima zakat.",
  },
];

export const NOMINAL_PRESETS = [50000, 100000, 250000];

export const DONATION_WHATSAPP = "6287894416915";

/** "7271613638" → "7271 6136 38" */
export function formatAccountNo(no: string): string {
  return no.replace(/\D/g, "").replace(/(\d{4})(?=\d)/g, "$1 ");
}

/** 250000 → "Rp 250.000" */
export function formatRupiah(n: number): string {
  return `Rp ${Math.round(n).toLocaleString("id-ID")}`;
}

/** Ambil digit saja: "1.500.000" → 1500000, "" → 0 */
export function parseNominal(input: string): number {
  const digits = (input || "").replace(/\D/g, "");
  return digits ? Number(digits) : 0;
}

export function getPurpose(id: DonationPurposeId): DonationPurpose {
  return DONATION_PURPOSES.find((p) => p.id === id) ?? DONATION_PURPOSES[0];
}

export function buildDonationWhatsAppUrl(args: { purposeId: DonationPurposeId; amount?: number }): string {
  const purpose = getPurpose(args.purposeId);
  const account = BANK_ACCOUNTS[purpose.accountId];
  const amount = args.amount && args.amount > 0 ? args.amount : 0;
  const nominal = amount ? ` sebesar ${formatRupiah(amount)}` : "";

  const lines = [
    "Assalamualaikum Warahmatullahi Wabarakatuh.",
    "",
    `Saya ingin menyampaikan ${purpose.id === "zakat" ? "zakat" : "donasi"} untuk Masjid Jami Sosrohadisewoyo${nominal}.`,
    `Tujuan: ${purpose.label}`,
  ];

  if (account.accountNo) {
    lines.push(`Rekening: ${account.bank} ${account.accountNo} a.n. ${account.holder}`);
    lines.push("", "Berikut saya lampirkan bukti transfernya.");
  } else {
    lines.push("", "Mohon dikirimkan nomor rekening zakat masjid. Jazakumullah khairan.");
  }

  return `https://wa.me/${DONATION_WHATSAPP}?text=${encodeURIComponent(lines.join("\n"))}`;
}
