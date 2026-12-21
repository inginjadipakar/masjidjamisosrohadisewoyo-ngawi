# Fondasi Visual, Pop Up Donasi, dan Kalkulator Zakat: Rencana Implementasi

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Menetapkan arah visual baru yang teduh, membangun pop up donasi dua langkah yang hanya terbuka lewat tombol, dan menambah halaman kalkulator zakat `#zakat` yang terhubung ke pop up.

**Architecture:** Logika murni (data rekening, pesan WhatsApp, rumus zakat) ditaruh di modul tanpa UI dan diuji unit. UI baru (`DonationDialog`, `ZakatPage`) adalah komponen terpisah dari `App.tsx` yang memakai token visual berskala `.mjs-calm`, sehingga view lain tidak berubah. State pop up disediakan lewat context di `App`, supaya tombol Donasi di mana pun bisa membukanya dengan isian awal.

**Tech Stack:** Vite 6, React, TypeScript (`strict: false`), Tailwind v4, Radix Dialog (`src/app/components/ui/dialog.tsx`), `motion`, Vitest + Testing Library (baru, dev saja), pnpm.

**Spec:** `docs/superpowers/specs/2026-12-21-beranda-tenang-donasi-zakat-design.md`, dengan konteks produk di `PRODUCT.md`.

**Cakupan rencana ini:** Fase 1–3 dari spec. **Fase 4 (redesign dan animasi beranda per section, navbar, footer) mendapat rencana sendiri** yang ditulis setelah Task 1 mengunci arah visual. Detail tiap section bergantung pada dunia visual yang dipilih pemilik, jadi belum bisa diputuskan sekarang.

## Global Constraints

- Nomor rekening tidak boleh berubah: Operasional `7271613638`, BUMM `7271614122`, Investasi/Wakaf `7271613983`, Event `7271613851`. Atas nama "Masjid Jami Sosrohadisewoyo", Bank Syariah Indonesia (BSI).
- WhatsApp donasi: `6287894416915`.
- Rekening Zakat: `accountNo: null`. Jangan pernah menampilkan nomor palsu.
- Teks UI baru minimal 16px (`1rem`). Target sentuh minimal 44×44px.
- Semua gerak harus menghormati `prefers-reduced-motion: reduce`. Tanpa pantulan (`back.*`), `animate-pulse`, gradasi, glow, atau backdrop-blur.
- Gaya baru hanya berlaku di dalam kelas `.mjs-calm`. View wedding, sewa ruangan, edukasi, TPA, dan admin tidak boleh berubah tampilan pada fase ini.
- Tidak menambah angka, testimoni, atau klaim baru.
- Bahasa UI: Indonesia yang tenang dan sopan, tanpa bahasa jualan.
- Paket dikelola dengan **pnpm** (`pnpm-lock.yaml`). Jangan membuat `package-lock.json`.
- **Commit hanya setelah pemilik mengizinkan. Jangan pernah push**, karena push langsung men-deploy ke Vercel.

## Review Focus

1. Nominal "Lainnya" diketik dengan titik atau koma (misalnya "1.500.000") harus terbaca 1500000, bukan 1,5. Diuji di Task 2 (`parseNominal`).
2. Nominal dikosongkan atau 0 tetap boleh lanjut, dan pesan WhatsApp tidak menyebut nominal. Diuji di Task 2 dan Task 3.
3. Tujuan Zakat tidak pernah menampilkan nomor atau tombol Salin, tapi konfirmasi WhatsApp tetap jalan. Diuji di Task 3.
4. `navigator.clipboard` tidak tersedia (HP lama, http) maka tombol Salin tidak boleh error diam-diam, harus tampil teks "Salin manual: <nomor>". Diuji di Task 3.
5. Input zakat negatif, kosong, atau utang lebih besar dari aset maka hasilnya "belum wajib" dan bukan angka negatif. Diuji di Task 5.

---

### Task 1: Arah visual dan token `.mjs-calm`

Task ini interaktif bersama pemilik. Jalankan di sesi utama, jangan di subagent.

**Files:**
- Create: `src/styles/calm.css` (token yang di-scope ke `.mjs-calm`)
- Modify: `src/styles/index.css` (import `calm.css`)
- Modify: `src/styles/fonts.css` (tambah font arah baru; font lama tetap dimuat)
- Create via script: surface brief Impeccable untuk target `src/app/home` (berisi direction contract)

**Interfaces:**
- Produces:
  - Kelas `.mjs-calm` dengan custom property `--calm-bg`, `--calm-surface`, `--calm-ink`, `--calm-ink-muted`, `--calm-accent`, `--calm-accent-ink`, `--calm-line`, `--calm-font-display`, `--calm-font-body`, `--calm-step--1` sampai `--calm-step-5` (skala huruf dengan `--calm-step-0` = `1.0625rem` atau lebih), `--calm-radius`, `--calm-ease` (kurva tanpa overshoot), `--calm-dur` (≥ 400ms).
  - Utilitas Tailwind v4 `@theme inline` yang memetakan token itu (misalnya `bg-calm-bg`, `text-calm-ink`, `font-calm-display`), dipakai oleh Task 3, 6, dan rencana fase 4.

- [ ] **Step 1: Muat konteks Impeccable dan jalankan ronde arah**

Ikuti `.claude/skills/impeccable/reference/new-work.md` dan `new-work-world.md` sampai selesai. Jalankan `.claude/skills/impeccable/scripts/impeccable concept-seed --scope direction --mode persuade`, sajikan halaman pilihan (`serve-question`), lalu tunggu pilihan pemilik.

Masukan wajib untuk ronde ini: PRODUCT.md, rasa "teduh dan tenang, seperti masuk masjid, bukan startup", jangkar fasad mashrabiya putih (sebagai kandidat, bukan pin), font Playfair, Plus Jakarta, DM Serif, dan DM Sans dilarang, serta jamaah sepuh di HP.

- [ ] **Step 2: Tulis direction contract**

Gunakan `impeccable surface-brief write src/app/home <file>` dengan enam blok: THESIS, OWN-WORLD, STORY, FIRST VIEWPORT, FORM dengan referensi seed, dan FINISH secara verbatim. Baca ulang dengan `surface-brief read` dan pastikan keenam blok ada.

- [ ] **Step 3: Tulis `calm.css` dan muat fontnya**

Isi token dari arah yang dipilih. Semua selector berada di bawah `.mjs-calm`. Tidak ada aturan global, kecuali `@font-face`/import font dan `@theme inline`.

- [ ] **Step 4: Verifikasi view lain tidak berubah**

Run: `pnpm build` → Expected: `✓ built`.
Lalu ambil tangkapan layar view `tpa-mjs` dan `wedding-organizer` sebelum dan sesudah perubahan dengan `.claude/skills/impeccable/scripts/impeccable shot` (atau `first-viewport`) di desktop dan mobile. Expected: kedua tangkapan identik secara visual.

- [ ] **Step 5: Commit (setelah izin pemilik)**

```bash
git add src/styles/calm.css src/styles/index.css src/styles/fonts.css .impeccable/surfaces PRODUCT.md
git commit -m "feat(desain): arah visual teduh dan token .mjs-calm"
```

---

### Task 2: Data donasi dan pesan WhatsApp

**Files:**
- Create: `src/data/donasi.ts`
- Create: `src/data/donasi.test.ts`
- Modify: `package.json` (devDependencies dan script `"test": "vitest run"`)
- Create: `vitest.config.ts` (extend `vite.config.ts`, `environment: "jsdom"`, `setupFiles: ["./src/test/setup.ts"]`)
- Create: `src/test/setup.ts` (`import "@testing-library/jest-dom/vitest"`)

**Interfaces:**
- Produces (dari `src/data/donasi.ts`):
  - `type DonationPurposeId = "infak" | "wakaf" | "santunan" | "zakat"`
  - `interface BankAccount { id: "operasional" | "investasi" | "event" | "bumm" | "zakat"; title: string; bank: string; accountNo: string | null; holder: string }`
  - `const BANK_ACCOUNTS: Record<BankAccount["id"], BankAccount>`
  - `interface DonationPurpose { id: DonationPurposeId; label: string; accountId: BankAccount["id"]; impact: string }`
  - `const DONATION_PURPOSES: DonationPurpose[]`, berurutan infak, wakaf, santunan, zakat.
  - `const NOMINAL_PRESETS = [50000, 100000, 250000]`
  - `const DONATION_WHATSAPP = "6287894416915"`
  - `function formatAccountNo(no: string): string`, contoh `"7271613638"` → `"7271 6136 38"` (kelompok 4-4-sisa)
  - `function formatRupiah(n: number): string`, contoh `250000` → `"Rp 250.000"`
  - `function parseNominal(input: string): number`, hanya mengambil digit; `""` → `0`
  - `function buildDonationWhatsAppUrl(args: { purposeId: DonationPurposeId; amount?: number }): string`

Label tujuan (copy yang dikunci spec): `"Infak & sedekah masjid"`, `"Wakaf & pembangunan"`, `"Santunan yatim & qurban"`, `"Zakat"`. Pemetaan rekening: infak→operasional, wakaf→investasi, santunan→event, zakat→zakat. Kalimat `impact` boleh diturunkan dari `description` di `bankAccounts` lama (`App.tsx:290-355`), tanpa angka.

- [ ] **Step 1: Pasang alat uji**

Run: `pnpm add -D vitest jsdom @testing-library/react @testing-library/user-event @testing-library/jest-dom`
Expected: `pnpm-lock.yaml` berubah dan tidak ada `package-lock.json`.

- [ ] **Step 2: Tulis tes yang gagal**

```ts
// src/data/donasi.test.ts
import { BANK_ACCOUNTS, DONATION_PURPOSES, buildDonationWhatsAppUrl, formatAccountNo, formatRupiah, parseNominal } from "./donasi";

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
    ["infak", "operasional"], ["wakaf", "investasi"], ["santunan", "event"], ["zakat", "zakat"],
  ]);
});
test("parseNominal membaca format Indonesia", () => {
  expect(parseNominal("1.500.000")).toBe(1500000);
  expect(parseNominal("Rp 250,000")).toBe(250000);
  expect(parseNominal("")).toBe(0);
});
test("format", () => {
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
```

- [ ] **Step 3: Jalankan dan pastikan gagal**

Run: `pnpm test src/data/donasi.test.ts` → Expected: FAIL (modul `./donasi` tidak ditemukan).

- [ ] **Step 4: Implementasi `src/data/donasi.ts`**

Pesan WA dibuka dengan salam yang sama seperti `handleWhatsAppDonation` lama (`App.tsx:892-899`). Untuk zakat dengan `accountNo === null`, pesan meminta pengurus mengirimkan rekening zakat.

- [ ] **Step 5: Jalankan tes** → Expected: PASS (7 tes).

- [ ] **Step 6: Commit (setelah izin pemilik)**

```bash
git add package.json pnpm-lock.yaml vitest.config.ts src/test/setup.ts src/data/donasi.ts src/data/donasi.test.ts
git commit -m "feat(donasi): data rekening, tujuan, dan pesan WhatsApp teruji"
```

---

### Task 3: `DonationDialog` dan context pembukanya

**Files:**
- Create: `src/app/donasi/DonationContext.tsx`
- Create: `src/app/donasi/DonationDialog.tsx`
- Create: `src/app/donasi/DonationDialog.test.tsx`

**Interfaces:**
- Consumes: semua ekspor `src/data/donasi.ts` (Task 2), token `.mjs-calm` (Task 1), dan `Dialog`/`DialogContent`/`DialogTitle` dari `src/app/components/ui/dialog.tsx`.
- Produces:
  - `function DonationProvider({ children }: { children: React.ReactNode }): JSX.Element`, yang me-render children plus satu `DonationDialog`.
  - `function useDonation(): { openDonation: (init?: { purposeId?: DonationPurposeId; amount?: number }) => void }`
  - `function DonationDialog(props: { open: boolean; onOpenChange: (o: boolean) => void; initialPurposeId?: DonationPurposeId; initialAmount?: number }): JSX.Element`

Perilaku yang dikunci spec:
- **Langkah 1:** judul "Mau berdonasi untuk apa?", empat tujuan sebagai radio group, chip nominal dari `NOMINAL_PRESETS` plus "Lainnya" (input teks yang dibaca dengan `parseNominal`), dan tombol "Lanjut". Lanjut aktif begitu ada tujuan terpilih, karena nominal boleh kosong.
- **Langkah 2:** judul "Transfer ke rekening ini", nama bank, nomor rekening dari `formatAccountNo`, pemilik rekening, tombol "Salin", teks "Sudah transfer? Kabari pengurus:", tombol "Konfirmasi lewat WhatsApp" (`window.open(url, "_blank", "noopener,noreferrer")`), dan tombol "Kembali".
- **Zakat (`accountNo === null`):** tampilkan "Rekening zakat sedang disiapkan pengurus." tanpa nomor dan tanpa tombol Salin.
- **Isian awal:** `initialPurposeId` + `initialAmount` memilih tujuan dan mengisi nominal (nominal di luar preset masuk ke "Lainnya"). Dialog tetap terbuka di langkah 1 supaya jamaah bisa memeriksa.
- `DialogContent` diberi kelas `mjs-calm`, karena portal berada di luar pembungkus halaman. Animasi masuk dan keluar memakai `motion` dengan fade dan geser ≤ 12px, durasi `--calm-dur`. Kalau reduced motion aktif, hanya fade 0–150ms.

- [ ] **Step 1: Tulis tes yang gagal**

```tsx
// src/app/donasi/DonationDialog.test.tsx — kerangka; satu test() per butir
// render(<DonationProvider><Opener init={...}/></DonationProvider>), userEvent untuk klik/ketik
test("langkah 1 → 2 menampilkan rekening sesuai tujuan", /* pilih "Wakaf & pembangunan", Lanjut → teks "7271 6139 83" tampil */);
test("isian awal dari kalkulator: zakat + 2.500.000 terpilih", /* openDonation({purposeId:"zakat", amount:2500000}) → radio Zakat checked, input Lainnya bernilai "2.500.000" */);
test("zakat: tanpa nomor dan tanpa tombol Salin, WA tetap ada", /* queryByRole("button",{name:/salin/i}) null; getByText(/sedang disiapkan pengurus/) ; getByRole("button",{name:/konfirmasi lewat whatsapp/i}) */);
test("lanjut tanpa nominal diperbolehkan", /* pilih Infak, Lanjut → langkah 2 tampil */);
test("Salin menulis nomor ke clipboard", /* stub navigator.clipboard.writeText → dipanggil "7271613638" */);
test("clipboard tidak tersedia → teks salin manual", /* hapus navigator.clipboard → klik Salin → getByText("Salin manual: 7271 6136 38") */);
test("Konfirmasi membuka WA dengan tujuan & nominal", /* spy window.open → argumen pertama mengandung encodeURIComponent("Santunan yatim & qurban") dan "6287894416915" */);
test("Esc menutup dialog", /* keyboard("{Escape}") → dialog tidak ada */);
```

- [ ] **Step 2: Jalankan dan pastikan gagal**

Run: `pnpm test src/app/donasi` → Expected: FAIL (modul tidak ditemukan).

- [ ] **Step 3: Implementasi `DonationContext.tsx` dan `DonationDialog.tsx`**

Baca `.claude/skills/impeccable/reference/craft-floor.md` sebelum menulis UI. Ikuti direction contract dari Task 1.

- [ ] **Step 4: Jalankan tes** → Expected: PASS (8 tes).

- [ ] **Step 5: Commit (setelah izin pemilik)**

```bash
git add src/app/donasi
git commit -m "feat(donasi): pop up dua langkah dengan isian awal dan placeholder zakat"
```

---

### Task 4: Sambungkan pop up ke `App` dan bersihkan perilaku lama

**Files:**
- Modify: `src/app/App.tsx`:
  - state pop up dan rekening: sekitar baris 692–722
  - efek GSAP pop up dan `closePopup`: sekitar baris 716–747
  - intro layar terbelah: sekitar baris 828–848
  - `handleWhatsAppDonation`: sekitar baris 892–899
  - `triggerPageTransition`: sekitar baris 903 dst.
  - JSX pop up lama: sekitar baris 994–1205
  - tombol Donasi navbar: 1347–1352 dan 1434–1444
  - pemanggilan di 3802, 4032, 4155
  - markup overlay intro (`transition-overlay`, `split-top`, `split-bottom`, `overlay-brand`)

**Interfaces:**
- Consumes: `DonationProvider`, `useDonation` (Task 3).

Keputusan:
- Bungkus isi render `App` dengan `<DonationProvider>`. Komponen yang memanggil `useDonation` harus berada di dalam provider. Untuk tombol yang ada langsung di body `App`, ekstrak komponen kecil `DonasiButton`, atau pindahkan provider ke `src/main.tsx` di sekitar `<App />`. **Pilih yang kedua:** provider di `main.tsx`.
- Hapus: state `showDonationPopup`, `popupNominal`, `popupCustom`, `activePopupBank`, efek auto-open (`setTimeout` 1500ms), efek GSAP pop up, `closePopup`, JSX pop up lama, `handleWhatsAppDonation`, `triggerPageTransition`, efek intro layar terbelah beserta markup overlay-nya.
- Setiap tombol yang tadinya memanggil `handleWhatsAppDonation(...)` sekarang memanggil `openDonation()`. Tombol di section donasi (3802) memanggil `openDonation({ purposeId: <pemetaan tab aktif>, amount })`, sampai section itu didesain ulang di fase 4. Tab BUMM di section lama memanggil `openDonation()` tanpa tujuan.
- Data `bankAccounts` di `App.tsx` tetap dipakai sementara oleh section donasi lama, sampai fase 4. Jangan ubah nilainya.

- [ ] **Step 1: Pastikan tidak ada pemanggil tersisa**

Run: `grep -n "handleWhatsAppDonation\|showDonationPopup\|triggerPageTransition\|transition-overlay\|split-top" src/app/App.tsx`
Expected setelah perubahan: tidak ada keluaran.

- [ ] **Step 2: Type-check dan build**

Run: `pnpm exec tsc --noEmit -p . 2>&1 | grep -E "App.tsx|donasi|main.tsx"` → Expected: kosong.
Run: `pnpm build` → Expected: `✓ built`.

- [ ] **Step 3: Verifikasi di browser** (`pnpm dev`, lalu tangkapan layar Impeccable di desktop dan 390px)

- Buka `/`, tunggu 3 detik → tidak ada pop up dan tidak ada intro layar terbelah.
- Klik "DONASI" di navbar desktop, lalu "DONASI SEKARANG" di menu HP → pop up terbuka di langkah 1.
- Buka `/#tpa-daftar` → formulir TPA langsung tampil tanpa intro. Buka `/#admin-tpa` → layar login tampil.
- Buka view wedding dan sewa dari menu → tampil seperti sebelumnya (hanya intro yang hilang).

- [ ] **Step 4: Jalankan seluruh tes** → `pnpm test` → Expected: PASS semua.

- [ ] **Step 5: Commit (setelah izin pemilik)**

```bash
git add src/app/App.tsx src/main.tsx
git commit -m "feat(donasi): pop up hanya lewat tombol; hapus auto-popup dan intro layar terbelah"
```

---

### Task 5: Rumus dan data acuan zakat

**Files:**
- Create: `src/data/zakat.ts` (angka acuan)
- Create: `src/lib/zakat.ts` (rumus murni)
- Create: `src/lib/zakat.test.ts`

**Interfaces:**
- Produces (`src/data/zakat.ts`):
  ```ts
  export const ZAKAT_ACUAN = {
    berlakuPer: string,              // "YYYY-MM-DD", ditampilkan di halaman
    hargaEmasPerGram: number,        // default isian, bisa diubah pengunjung
    nisabPenghasilanBulanan: number, // 7640144 — SK Ketua BAZNAS No. 15/2026
    fitrahPerJiwaRupiah: number,
    fitrahBerasKgPerJiwa: number,    // 2.5
    hargaGabahPerKg: number,
    sumber: { label: string; url: string }[],
  };
  ```
- Produces (`src/lib/zakat.ts`). Semua fungsi mengembalikan `ZakatResult = { wajib: boolean; nisab: number; dasar: number; zakat: number }`, dengan `zakat` dibulatkan ke rupiah terdekat. Kalau `wajib === false`, maka `zakat === 0`. Input negatif atau NaN diperlakukan sebagai 0.
  - `hitungPenghasilan({ penghasilanBulanan, nisabBulanan }): ZakatResult`: wajib jika `dasar ≥ nisabBulanan`, tarif 2,5% dari penghasilan bruto bulanan (metode BAZNAS).
  - `hitungMaal({ tabungan, emasGram, perakRupiah, utangJatuhTempo, hargaEmasPerGram }): ZakatResult`: `dasar = tabungan + emasGram×harga + perakRupiah − utang`, nisab `85 × hargaEmasPerGram`, tarif 2,5%. Haul satu tahun dijelaskan lewat teks di UI dan tidak dihitung.
  - `hitungFitrah({ jiwa, perJiwaRupiah }): ZakatResult`: selalu `wajib: true` kalau `jiwa ≥ 1`, dengan `nisab = 0`, `dasar = jiwa`, `zakat = jiwa × perJiwaRupiah`.
  - `hitungPertanian({ panenKgGabah, hargaGabahPerKg, pengairan: "berbiaya" | "tadah-hujan" }): ZakatResult`: nisab 653 kg gabah (`nisab` dikembalikan dalam rupiah = `653 × harga`), tarif 5% untuk berbiaya dan 10% untuk tadah hujan, dikenakan pada nilai seluruh panen.
  - `hitungPerdagangan({ kas, persediaan, piutangLancar, utangJatuhTempo, hargaEmasPerGram }): ZakatResult`: `dasar = kas + persediaan + piutangLancar − utang`, nisab 85 gram emas, tarif 2,5%.

- [ ] **Step 1: Tulis tes yang gagal**

```ts
// src/lib/zakat.test.ts
import { hitungPenghasilan, hitungMaal, hitungFitrah, hitungPertanian, hitungPerdagangan } from "./zakat";

test("penghasilan di atas nisab", () =>
  expect(hitungPenghasilan({ penghasilanBulanan: 10_000_000, nisabBulanan: 7_640_144 })).toEqual({ wajib: true, nisab: 7_640_144, dasar: 10_000_000, zakat: 250_000 }));
test("penghasilan di bawah nisab", () =>
  expect(hitungPenghasilan({ penghasilanBulanan: 5_000_000, nisabBulanan: 7_640_144 }).wajib).toBe(false));
test("maal: emas dihitung dengan harga, utang mengurangi", () =>
  expect(hitungMaal({ tabungan: 100_000_000, emasGram: 10, perakRupiah: 0, utangJatuhTempo: 20_000_000, hargaEmasPerGram: 1_000_000 }))
    .toEqual({ wajib: true, nisab: 85_000_000, dasar: 90_000_000, zakat: 2_250_000 }));
test("maal: utang lebih besar dari aset → tidak wajib, tidak negatif", () => {
  const r = hitungMaal({ tabungan: 1_000_000, emasGram: 0, perakRupiah: 0, utangJatuhTempo: 5_000_000, hargaEmasPerGram: 1_000_000 });
  expect(r.wajib).toBe(false); expect(r.zakat).toBe(0); expect(r.dasar).toBeGreaterThanOrEqual(0);
});
test("fitrah", () => expect(hitungFitrah({ jiwa: 4, perJiwaRupiah: 45_000 }).zakat).toBe(180_000));
test("fitrah 0 jiwa", () => expect(hitungFitrah({ jiwa: 0, perJiwaRupiah: 45_000 }).wajib).toBe(false));
test("pertanian tadah hujan 10%", () =>
  expect(hitungPertanian({ panenKgGabah: 1000, hargaGabahPerKg: 6000, pengairan: "tadah-hujan" }).zakat).toBe(600_000));
test("pertanian berbiaya 5%", () =>
  expect(hitungPertanian({ panenKgGabah: 1000, hargaGabahPerKg: 6000, pengairan: "berbiaya" }).zakat).toBe(300_000));
test("pertanian di bawah 653 kg", () =>
  expect(hitungPertanian({ panenKgGabah: 600, hargaGabahPerKg: 6000, pengairan: "berbiaya" }).wajib).toBe(false));
test("perdagangan", () =>
  expect(hitungPerdagangan({ kas: 50_000_000, persediaan: 400_000_000, piutangLancar: 50_000_000, utangJatuhTempo: 50_000_000, hargaEmasPerGram: 1_000_000 }).zakat).toBe(11_250_000));
test("input NaN/negatif dianggap 0", () =>
  expect(hitungPenghasilan({ penghasilanBulanan: Number.NaN, nisabBulanan: 7_640_144 }).dasar).toBe(0));
```

- [ ] **Step 2: Jalankan** → `pnpm test src/lib/zakat.test.ts` → Expected: FAIL (modul tidak ditemukan).

- [ ] **Step 3: Implementasi `src/lib/zakat.ts`** → jalankan lagi → Expected: PASS (11 tes).

- [ ] **Step 4: Isi `src/data/zakat.ts` dari sumber yang terverifikasi**

- `nisabPenghasilanBulanan = 7640144`, sumber SK Ketua BAZNAS No. 15/2026. Cek ulang ke baznas.go.id. Kalau tidak bisa dibuka, pakai berita yang mengutip SK itu dan tulis URL-nya.
- `hargaEmasPerGram`: harga emas pada tanggal implementasi, dengan URL sumber.
- `fitrahPerJiwaRupiah`: ketetapan BAZNAS Kabupaten Ngawi untuk tahun berjalan. Kalau tidak ditemukan, pakai ketetapan BAZNAS RI dan **laporkan ke pemilik bahwa nilai Ngawi belum ada**.
- `hargaGabahPerKg`: harga gabah kering panen Jawa Timur terbaru, dengan sumber.
- `berlakuPer`: tanggal implementasi.
- Semua sumber dicatat di `sumber`.

- [ ] **Step 5: Commit (setelah izin pemilik)**

```bash
git add src/lib/zakat.ts src/lib/zakat.test.ts src/data/zakat.ts
git commit -m "feat(zakat): rumus lima jenis zakat dan angka acuan bersumber"
```

---

### Task 6: Halaman `#zakat` dan pintu masuknya

**Files:**
- Create: `src/app/zakat/ZakatPage.tsx`
- Create: `src/app/zakat/ZakatPage.test.tsx`
- Modify: `src/app/App.tsx` (union `currentView` sekitar baris 723, listener hash sekitar baris 755–790, cabang render view, item menu "Zakat" di data navigasi sekitar baris 86–110 dan program pilar Baitul Mal sekitar baris 186–190)

**Interfaces:**
- Consumes: `ZAKAT_ACUAN` dan fungsi `hitung*` (Task 5), `useDonation().openDonation` (Task 3), `formatRupiah` dan `parseNominal` (Task 2), token `.mjs-calm` (Task 1).
- Produces: `function ZakatPage(props: { onBack: () => void }): JSX.Element`, serta view `"zakat"` di `App` yang dibuka lewat `#zakat`, `?view=zakat`, atau menu.

Perilaku:
- Pembungkus halaman memakai kelas `mjs-calm`.
- Dua bagian:
  1. Kalkulator utama dengan pilihan jenis: Penghasilan, Maal, Fitrah, Pertanian.
  2. Kalkulator Perdagangan terpisah di bawahnya, dengan judul sendiri.
- Isian rupiah memakai `parseNominal` dan ditampilkan dengan pemisah ribuan.
- Harga emas tampil sebagai isian yang sudah terisi `ZAKAT_ACUAN.hargaEmasPerGram`, dengan label "Harga emas per gram (bisa Anda ubah)".
- Di halaman tertulis "Angka acuan berlaku per <tanggal dalam format Indonesia>" beserta daftar sumber.
- Hasil wajib: tampilkan besar zakat, lalu tombol "Bayar zakat ini" → `openDonation({ purposeId: "zakat", amount: zakat })`.
- Hasil belum wajib: teks lembut "Harta Anda belum mencapai nisab, jadi belum wajib zakat." ditambah tombol sekunder "Bersedekah" → `openDonation({ purposeId: "infak" })`.
- Maal dan perdagangan menampilkan catatan haul: "Zakat ini wajib bila harta sudah dimiliki selama satu tahun."
- Navigasi:
  - Hash `#zakat` membuka view `zakat`.
  - Saat keluar dari view `zakat`, hash dihapus dengan `history.replaceState`.
  - Item "Zakat" di menu Baitul Mal membuka view ini.
  - Tombol "Kembali" memanggil `onBack` (ke beranda).
  - Halaman ini tidak menampilkan footer global lama. Footer baru dibuat di fase 4. Kondisi render footer di `App.tsx:4046` ditambah `currentView !== "zakat"` sampai fase 4.

- [ ] **Step 1: Tulis tes yang gagal**

```tsx
test("penghasilan 10jt → zakat Rp 250.000 dan tombol bayar membuka pop up zakat", /* ketik "10.000.000" → getByText("Rp 250.000"); klik "Bayar zakat ini" → dialog terbuka, radio Zakat checked, chip "250rb" terpilih (nominal preset, bukan "Lainnya") */);
test("di bawah nisab → pesan belum wajib dan tombol Bersedekah", /* ketik "3.000.000" → getByText(/belum mencapai nisab/) */);
test("harga emas bisa diubah dan mengubah nisab maal", /* ganti harga emas → teks nisab ikut berubah */);
test("pertanian tadah hujan memakai 10%", /* 1.000 kg, pilih tadah hujan → zakat = 10% × 1000 × hargaGabahPerKg, diformat */);
test("perdagangan tampil sebagai kalkulator terpisah", /* getByRole("heading",{name:/perdagangan/i}) */);
test("tanggal berlaku acuan tampil", /* getByText(/berlaku per/i) */);
```

- [ ] **Step 2: Jalankan** → `pnpm test src/app/zakat` → Expected: FAIL.

- [ ] **Step 3: Implementasi `ZakatPage.tsx` dan sambungannya di `App.tsx`**

Baca `craft-floor.md` dan direction contract lebih dulu. Teks minimal 16px.

- [ ] **Step 4: Jalankan semua tes dan build**

Run: `pnpm test` → Expected: PASS semua.
Run: `pnpm build` → Expected: `✓ built`.

- [ ] **Step 5: Verifikasi visual**

Run: `.claude/skills/impeccable/scripts/impeccable first-viewport "http://localhost:5173/#zakat" --capture .impeccable/review`. Buka `desktop.png` dan `mobile.png`. Periksa: tidak ada teks di bawah 16px, tidak ada elemen terpotong, dan tombol bayar membuka pop up.

- [ ] **Step 6: Commit (setelah izin pemilik)**

```bash
git add src/app/zakat src/app/App.tsx
git commit -m "feat(zakat): halaman #zakat terhubung ke pop up donasi"
```

---

### Task 7: Tinjauan akhir fase 1–3

- [ ] **Step 1:** `pnpm test && pnpm build` → Expected: semua PASS dan `✓ built`.
- [ ] **Step 2:** Jalankan `.claude/skills/impeccable/scripts/impeccable detect --json` pada `src/app/donasi` dan `src/app/zakat`. Perbaiki temuan mekanis.
- [ ] **Step 3:** Panggil subagent `impeccable-finish-reviewer` dengan direction contract, tangkapan `.impeccable/review/`, dan `craft-floor.md`. Tindak lanjuti sesuai disposisinya (ship, fix, rebuild, atau recapture).
- [ ] **Step 4:** Laporkan ke pemilik:
  - Langkah deploy: env Vercel dari perbaikan keamanan, yaitu `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` (token baru), dan `TPA_ADMIN_PASSWORD`.
  - Nilai acuan zakat yang perlu dicek pemilik, terutama fitrah Ngawi.
  - Lalu tulis rencana fase 4.
