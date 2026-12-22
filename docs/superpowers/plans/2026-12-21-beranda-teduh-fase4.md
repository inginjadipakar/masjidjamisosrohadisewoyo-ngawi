# Fase 4: Beranda Teduh, Navbar, Footer, dan Animasi Tenang

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Merombak beranda, navbar, dan footer bersama ke dunia visual "Kayu jati masjid", lengkap dengan animasi tenang yang menghormati `prefers-reduced-motion`, tanpa merusak view lain.

**Architecture:** Bagian beranda dibangun ulang satu per satu sebagai komponen di `src/app/home/`. Setiap tugas mengganti satu potong JSX lama di cabang beranda `App.tsx`, sehingga aplikasi tetap jalan di setiap commit. Tugas terakhir memindahkan seluruh beranda ke `HomePage.tsx` dan membersihkan state serta data lama. Gerak memakai GSAP ScrollTrigger lewat satu modul (`src/app/home/motion.ts`), dan nilai awal tersembunyi hanya diberikan lewat JavaScript, sehingga konten tetap tampil bila skrip gagal.

**Tech Stack:** Vite 6, React 18, TypeScript (`strict: false`), Tailwind v4, Radix, `gsap` 3.15 (ScrollTrigger), Vitest 3 + Testing Library, Playwright-core dengan Chrome sistem untuk verifikasi visual (di scratchpad, bukan dependensi projek).

**Spec:** `docs/superpowers/specs/2026-12-21-beranda-tenang-donasi-zakat-design.md`. Kontrak arah: `.impeccable/surfaces/src-app-home.md`.

> Kontrak arah "Kayu jati masjid" dipilih pemilik setelah spec ditulis. Kontrak itu menggantikan usulan "garis pola mashrabiya" di spec §5.2 dan §5.7. Signature motion-nya adalah **inlay kuningan yang tergambar mengikuti guliran**.

## Global Constraints

- Nomor rekening tidak berubah: Operasional 7271613638, BUMM 7271614122, Investasi/Wakaf 7271613983, Event 7271613851. WhatsApp donasi `6287894416915`. Sumber kebenarannya `src/data/donasi.ts`.
- Alur bayar tetap: transfer ke BSI, lalu konfirmasi WhatsApp lewat pop up (`useDonation().openDonation`).
- Gaya baru hanya di dalam `.mjs-calm` (`src/styles/calm.css`). Isi view wedding, sewa, edukasi, TPA, dan admin tidak diubah.
- Teks minimal 16px, badan 17–18px, kontras AA, target sentuh minimal 44px.
- Tanpa kartu berkotak, bayangan, gradasi dekoratif, eyebrow/kicker di atas judul, nomor section (01/02), emoji sebagai ikon, atau badge berkedip.
- Tanpa angka atau klaim baru. Semua klaim "1.000", "1.000+", "seribu", dan "ribuan jiwa" di beranda diganti dengan kalimat tanpa angka.
- Gerak: geser panel ≤24px, 500–700ms, ease tanpa overshoot. Tidak ada `back.out`, denyut, kedip, scroll-jacking menyamping, atau section yang menempel (pinned). `prefers-reduced-motion: reduce` berarti konten langsung tampil dan inlay langsung utuh.
- Tidak boleh ada CSS yang menyembunyikan konten sebagai keadaan awal animasi. Nilai awal hanya diberikan lewat `gsap.from` di dalam `gsap.matchMedia("(prefers-reduced-motion: no-preference)")`.
- Foto: hanya foto asli dari `public/media/`. Unsplash dihapus dari beranda.
- Tidak boleh commit atau push tanpa izin. Commit lokal per tugas di `feat/beranda-teduh` sudah diizinkan. Push dan merge tidak.
- Sebelum menyunting UI, baca `.claude/skills/impeccable/reference/craft-floor.md` dan kontrak arah. Untuk gerak, baca `.claude/skills/impeccable/reference/animate.md`.

## Review Focus

1. **Reduced motion.** Pengguna dengan `prefers-reduced-motion: reduce` melihat semua konten langsung, tanpa elemen yang tertinggal di `opacity: 0` atau tergeser. Dipatok oleh tes di Task 2 dan Task 9.
2. **Skrip animasi gagal atau terlambat dimuat.** Konten tetap terlihat karena tidak ada aturan CSS yang menyembunyikan `[data-reveal]`. Dipatok oleh tes di Task 2.
3. **Navigasi papan ketik di navbar.** Dropdown terbuka dengan Enter/Space, Esc menutup dan mengembalikan fokus ke pemicunya, dan menu HP bisa ditutup dengan Esc. Dipatok oleh tes di Task 1.
4. **Item pilar dipilih dari view lain** (misalnya dari wedding ke "ATM Beras"). Hasilnya harus pindah ke beranda lalu menggulir ke section pilar setelah beranda dirender, bukan menggulir ke elemen yang belum ada. Dipatok oleh tes `navigateTo` di Task 1.
5. **HP kecil 360px.** Tidak ada luapan horizontal dan tidak ada teks di bawah 16px di setiap section. Dipatok oleh skrip verifikasi Playwright di setiap tugas section.

---

### Task 1: Navigasi bersama dan Navbar balok jati

**Files:**
- Create: `src/data/navigasi.ts`: `export const NAV_LINKS: NavLinkItem[]` beserta tipe `NavLinkItem`/`DropdownItem`, dipindah dari `navLinks` di `App.tsx` apa adanya (termasuk item "Kalkulator Zakat")
- Create: `src/app/home/navigation.ts`, `src/app/home/navigation.test.ts`
- Create: `src/app/home/Navbar.tsx`, `src/app/home/Navbar.test.tsx`
- Create: `src/test/setup.ts` (tambahan): mock `window.matchMedia` (default `matches: false`) dan `IntersectionObserver`
- Modify: `src/app/App.tsx` (ganti `<nav>` lama dan menu HP lama dengan `<Navbar>`; hapus ticker, `tickerItems`, `isLightNavbar`, efek scroll navbar, `activeMobileDropdown`, `menuOpen`; ganti `openZakatPage` dan kedua handler klik menu dengan `navigateTo`)

**Interfaces:**
- Produces (`src/app/home/navigation.ts`):
  ```ts
  export type AppView = "home" | "sewa-ruangan" | "mjs-edukasi" | "wedding-organizer" | "tpa-mjs" | "admin-tpa" | "zakat";
  export type NavTarget =
    | { kind: "view"; view: AppView; hash?: string }
    | { kind: "pillar"; index: number }
    | { kind: "none" };
  export function resolveNavTarget(item: { title: string; badge?: string }, groupIndex: number): NavTarget;
  ```
  Pemetaan menyalin perilaku lama:
  - badge "Segera Dibuka" → `none`
  - "Kalkulator Zakat" → view `zakat`, hash `zakat`
  - "Sewa Ruangan" → `sewa-ruangan`
  - "Wedding Organizer" → `wedding-organizer`
  - "TPA MJS QUR'ANIC TECH" → `tpa-mjs`, hash `tpa-mjs`
  - lima judul MJS Edukasi → `mjs-edukasi`
  - selain itu → `pillar` dengan `groupIndex`
- Produces (`src/app/home/Navbar.tsx`): `function Navbar(props: { onNavigate: (t: NavTarget) => void; onHome: () => void }): JSX.Element`. Tombol Donasi memanggil `useDonation().openDonation()` sendiri.
- Produces (`App.tsx`): `navigateTo(t: NavTarget): void`.
  - `view`: `setCurrentView`; hash lewat `history.replaceState` bila ada; gulir ke atas.
  - `pillar`: `setCurrentView("home")`, lalu menggulir ke `#pilar-section` (dan memanggil `handlePillarClick(index)` selama section lama masih ada) **setelah** beranda dirender. Simpan target di state `pendingPillar`, lalu jalankan di `useEffect` saat `currentView === "home"`.

Bentuk navbar (kontrak FIRST VIEWPORT):
- Balok `calm-teak`, tinggi 84px desktop dan 64px HP, `fixed` dengan `z-[60]` supaya tidak tertutup header wedding. Inlay kuningan 3px di bawahnya.
- Kiri: logo, lalu nama "Masjid Jami Sosrohadisewoyo" (Zilla Slab, kapital). Klik memanggil `onHome`.
- Desktop (≥1024px): empat grup sebagai tombol disclosure (`aria-expanded`, panel dinding kapur di bawah balok), lalu tautan "Zakat", lalu tombol Donasi kuningan.
- Item "Segera Dibuka" tampil tapi `aria-disabled`, dengan keterangan "Segera dibuka".
- HP: tombol "Menu" (teks + ikon, 48px) membuka panel penuh berisi grup yang bisa dibuka-tutup, "Zakat", dan Donasi.
- Tombol "Story" dan "Menjadi Bagian" lama dihapus. Story tetap bisa dicapai lewat guliran beranda.

- [ ] **Step 1: Tulis tes yang gagal**

```ts
// navigation.test.ts
test("item segera dibuka tidak ke mana-mana", () =>
  expect(resolveNavTarget({ title: "BMT", badge: "Segera Dibuka" }, 1)).toEqual({ kind: "none" }));
test("kalkulator zakat", () =>
  expect(resolveNavTarget({ title: "Kalkulator Zakat" }, 1)).toEqual({ kind: "view", view: "zakat", hash: "zakat" }));
test("TPA membawa hash", () =>
  expect(resolveNavTarget({ title: "TPA MJS QUR'ANIC TECH" }, 3)).toEqual({ kind: "view", view: "tpa-mjs", hash: "tpa-mjs" }));
test("edukasi", () => expect(resolveNavTarget({ title: "Digital & AI" }, 3)).toEqual({ kind: "view", view: "mjs-edukasi" }));
test("wedding dan sewa", () => {
  expect(resolveNavTarget({ title: "Wedding Organizer" }, 2)).toEqual({ kind: "view", view: "wedding-organizer" });
  expect(resolveNavTarget({ title: "Sewa Ruangan" }, 2)).toEqual({ kind: "view", view: "sewa-ruangan" });
});
test("program biasa menuju pilar grupnya", () =>
  expect(resolveNavTarget({ title: "ATM Beras" }, 0)).toEqual({ kind: "pillar", index: 0 }));
```

```tsx
// Navbar.test.tsx: render di dalam DonationProvider, onNavigate = vi.fn()
test("Donasi membuka pop up", /* klik "Donasi" → getByRole("dialog") */);
test("dropdown dibuka dengan papan ketik, Esc menutup dan mengembalikan fokus", /* fokus tombol "Baitul Mal", keyboard Enter → aria-expanded="true", item "Kalkulator Zakat" terlihat; Escape → aria-expanded="false" dan tombol "Baitul Mal" toHaveFocus() */);
test("memilih item memanggil onNavigate dengan target hasil resolveNavTarget", /* buka "Baitul Muamalah", klik "Sewa Ruangan" → onNavigate dipanggil dengan { kind:"view", view:"sewa-ruangan" } */);
test("item segera dibuka tidak memanggil onNavigate", /* klik "BMT" → onNavigate tidak dipanggil */);
test("menu HP: Esc menutup panel", /* klik "Menu" → panel terlihat; Escape → panel hilang */);
```

- [ ] **Step 2: Jalankan** → `pnpm test src/app/home` → Expected: FAIL (modul tidak ditemukan).

- [ ] **Step 3: Implementasi** `navigation.ts`, `navigasi.ts`, dan `Navbar.tsx` sesuai Interfaces, lalu tambahkan gaya baru ke `calm.css` di bawah `.mjs-calm`. Jalankan tes → Expected: PASS.

- [ ] **Step 4: Sambungkan ke `App.tsx`.**
  - Ganti `<nav>` lama, ticker, dan menu HP dengan `<div className="mjs-calm"><Navbar …/></div>`. Navbar tidak dirender di `tpa-mjs` dan `admin-tpa`, sama seperti sekarang.
  - Hero lama memakai `h-screen` di bawah navbar transparan. Beri `padding-top` sementara setinggi navbar sampai Task 3 menggantinya.
  - Tambahkan tes `navigateTo` di `src/app/App.test.tsx` (render `<DonationProvider><App/></DonationProvider>`). Mulai dari wedding (klik menu Baitul Muamalah → "Wedding Organizer"), lalu pilih "ATM Beras" dari grup Baitullah. Harapannya: `document.getElementById("pilar-section")` ada, dan `Element.prototype.scrollIntoView` (di-mock) dipanggil pada elemen itu.

- [ ] **Step 5: Verifikasi.**
  - `pnpm test && pnpm build` → PASS dan `✓ built`.
  - Skrip Playwright pada 1440×900, 390×844, dan 360×740:
    - navbar tampil di beranda, wedding, sewa, edukasi, dan zakat
    - tidak tampil di `#tpa-daftar` dan `#admin-tpa`
    - tombol Donasi navbar bisa diklik di view wedding (temuan lama: tertutup header wedding)
    - tidak ada luapan horizontal
    - tidak ada teks di bawah 16px di dalam `.mjs-calm`
    - tangkapan layar dibaca

- [ ] **Step 6: Commit.**
```bash
git add src/data/navigasi.ts src/app/home src/app/App.tsx src/app/App.test.tsx src/styles/calm.css src/test/setup.ts
git commit -m "feat(beranda): navbar balok jati dengan navigasi yang bisa dipakai papan ketik"
```

---

### Task 2: Modul gerak tenang dan salin rekening bersama

**Files:**
- Create: `src/app/home/motion.ts`, `src/app/home/motion.test.tsx`
- Create: `src/lib/clipboard.ts`, `src/lib/clipboard.test.ts`
- Modify: `src/app/donasi/DonationDialog.tsx` (pakai `copyText`; tes dialog yang sudah ada harus tetap hijau)

**Interfaces:**
- Produces (`src/lib/clipboard.ts`): `export async function copyText(text: string): Promise<boolean>`. Mengembalikan `true` bila tersalin. Mengembalikan `false` bila `navigator.clipboard` tidak ada atau menolak, dan pemanggil lalu menampilkan "Salin manual: …".
- Produces (`src/app/home/motion.ts`):
  ```ts
  export function prefersReducedMotion(): boolean;
  /** Menganimasikan [data-reveal] di dalam scope. "rise" (default): naik ≤24px + fade 600ms; "curtain": clip-path inset(0 0 100% 0)→inset(0) 700ms. Sekali jalan per elemen, mulai saat top elemen di 85% viewport. Tidak melakukan apa pun saat reduced motion. */
  export function useCalmReveal(scope: React.RefObject<HTMLElement>): void;
  /** Inlay kuningan signature: elemen ref digambar scaleY 0→1 mengikuti progres guliran scope (scrub). Reduced motion: utuh. */
  export function useInlayDraw(line: React.RefObject<HTMLElement>, scope: React.RefObject<HTMLElement>): void;
  ```
  Aturannya:
  - `gsap.registerPlugin(ScrollTrigger)` sekali.
  - Semua tween dibuat di dalam `gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", …)` di dalam `gsap.context(…, scope)`.
  - Cleanup dengan `mm.revert()`.
  - Ease `power2.out`.

- [ ] **Step 1: Tulis tes yang gagal**

```ts
// clipboard.test.ts
test("menyalin bila clipboard ada", async () => { /* stub writeText resolve → copyText("7271613638") === true, dipanggil dengan nomor itu */ });
test("clipboard tidak ada → false", async () => { /* defineProperty navigator.clipboard undefined → false */ });
test("clipboard menolak → false", async () => { /* writeText reject → false */ });
```

```tsx
// motion.test.tsx
test("prefersReducedMotion membaca media query", /* mock matchMedia matches:true untuk "(prefers-reduced-motion: reduce)" → true */);
test("reduced motion: elemen [data-reveal] tidak diberi style tersembunyi", /* mock reduce; render <Probe/> yang memakai useCalmReveal pada <section><p data-reveal>Halo</p></section> → p.style.opacity bukan "0" dan p.style.transform kosong */);
test("tidak ada CSS yang menyembunyikan [data-reveal]", () => {
  const css = readFileSync("src/styles/calm.css", "utf8");
  expect(css).not.toMatch(/\[data-reveal[^\]]*\][^{]*\{[^}]*opacity:\s*0/);
});
```

- [ ] **Step 2: Jalankan** → `pnpm test src/lib/clipboard.test.ts src/app/home/motion.test.tsx` → Expected: FAIL.
- [ ] **Step 3: Implementasi**, lalu ganti logika salin di `DonationDialog.tsx` dengan `copyText`. Jalankan `pnpm test` → Expected: PASS semua, termasuk 2 tes salin di dialog.
- [ ] **Step 4: Commit.**
```bash
git add src/lib/clipboard.ts src/lib/clipboard.test.ts src/app/home/motion.ts src/app/home/motion.test.tsx src/app/donasi/DonationDialog.tsx
git commit -m "feat(beranda): modul gerak tenang yang hormat reduced-motion dan salin rekening bersama"
```

---

### Task 3: Bingkai saka dan hero

**Files:**
- Create: `src/app/home/HomeFrame.tsx`, `src/app/home/sections/HeroSection.tsx`, `src/app/home/sections/HeroSection.test.tsx`
- Modify: `src/app/App.tsx`:
  - bungkus isi cabang beranda dengan `<HomeFrame>`
  - ganti `<section>` hero slider (mulai di bawah `) : (\n          <>`) dengan `<HeroSection />`
  - hapus `heroSlide` dan interval 5,5 detiknya
  - hapus `heroSlides` bila tidak dipakai lagi (cek dengan `grep`)
  - hapus `padding-top` sementara dari Task 1

**Interfaces:**
- Consumes: `useCalmReveal`, `useInlayDraw` (Task 2), `useDonation`.
- Produces:
  - `HomeFrame({ children })`: pembungkus `.mjs-calm` dengan dinding kapur. Ada dua saka jati 64px di kiri-kanan (desktop ≥1024px) dan tepi jati 10px (HP). Di dalam saka kiri ada garis inlay kuningan 3px vertikal yang digambar `useInlayDraw` mengikuti progres guliran seluruh beranda. Inilah signature motion.
  - `HeroSection(props: { onExplore: () => void })`.

Isi hero (kontrak FIRST VIEWPORT):
- Grid 2 kolom di desktop, bertumpuk di HP.
- Kiri:
  - H1 Zilla Slab ~76px (HP ~40px): **"Rumah Allah yang terbuka untuk semua."**
  - Paragraf 24–26px (HP 20px): "Masjid Jami Sosrohadisewoyo di Ngawi, Jawa Timur: tempat shalat, mengaji, dan saling menolong bagi jamaah sekitar dan siapa pun yang singgah."
  - Tombol Donasi kuningan 64px yang memanggil `openDonation()`.
  - Tautan "Kenali kegiatan masjid" yang memanggil `onExplore` (menggulir ke story).
- Kanan: panel kaca berbingkai jati 14px berisi foto santunan asli `public/media/image/bg/bg (1).jpeg`. Di bawahnya caption "Santunan anak yatim di serambi masjid."
- Tanpa label/eyebrow di atas judul (larangan craft-floor mengalahkan "NGAWI, JAWA TIMUR" di brief; lokasi masuk ke paragraf).
- Tanpa slider, tanpa kartu berita "ATM Beras 1.000".
- Gerak masuk: judul dan paragraf `data-reveal`, foto `data-reveal="curtain"`.

- [ ] **Step 1: Tes gagal**

```tsx
test("hero: judul, Donasi membuka pop up, tanpa klaim angka", /* render dalam DonationProvider; getByRole("heading",{level:1,name:"Rumah Allah yang terbuka untuk semua."}); klik "Donasi" → dialog; container.textContent tidak cocok /1\.000|seribu|ribuan/ */);
test("Kenali kegiatan masjid memanggil onExplore", /* klik tautan → onExplore dipanggil */);
test("foto hero punya teks alternatif yang menjelaskan", /* getByRole("img",{name:/santunan/i}) */);
```

- [ ] **Step 2: Jalankan** → FAIL. **Step 3: Implementasi** → PASS.
- [ ] **Step 4: Verifikasi.**
  - `pnpm test && pnpm build`.
  - Playwright 1440/390/360:
    - first viewport sesuai kontrak
    - tidak ada luapan dan tidak ada teks <16px
    - tombol Donasi membuka pop up
    - dengan `reducedMotion: "reduce"` (opsi context Playwright), judul dan foto langsung terlihat dan inlay utuh
- [ ] **Step 5: Commit.**
```bash
git add src/app/home src/app/App.tsx src/styles/calm.css
git commit -m "feat(beranda): bingkai saka dengan inlay yang tergambar dan hero serambi"
```

---

### Task 4: Story dan tiga pilar dengan guliran biasa

**Files:**
- Create: `src/app/home/sections/StorySection.tsx`, `src/app/home/sections/PillarsSection.tsx`, beserta tesnya
- Modify: `src/app/App.tsx`:
  - ganti section STORY TELLING dan `<PilarScrollSection …/>`
  - hapus fungsi `PilarScrollSection`, `activePillar`, `scrollToPillarRef`, dan `handlePillarClick`
  - `navigateTo` kasus `pillar` cukup menggulir ke `#pilar-<index>`

**Interfaces:**
- Consumes: `pillarSlides` (pindahkan ke `src/data/pilar.ts` apa adanya), `useCalmReveal`, `NavTarget`.
- Produces:
  - `StorySection()`, dengan `id="story-section"`.
  - `PillarsSection(props: { onNavigate: (t: NavTarget) => void })`, dengan `id="pilar-section"`. Setiap pilar punya `id="pilar-0|1|2"`.

Isi:
- **Story:**
  - Pertahankan dua paragraf fakta yang ada ("Masjid Jami Sosrohadisewoyo berdiri bukan sekadar…", "Selama bertahun-tahun, kami merawat tiga pilar…") dan video `public/media/vidio/story.mp4`. Video berjalan `muted playsInline loop`. Saat reduced motion, `autoPlay` dimatikan dan kontrol ditampilkan.
  - Hapus statistik "1.000+ Penerima Manfaat". "3 Pilar Utama" boleh tetap.
  - Judul tetap "Dari Sebuah Masjid, …" sesuai teks yang ada.
- **Pilar:** tiga blok bertumpuk vertikal, tanpa pin dan tanpa geser menyamping. Setiap blok berisi:
  - foto pilar
  - nama pilar (H2), sub, dan label "N Program Aktif" yang ada
  - daftar program sebagai teks + ikon lucide
  - program "Zakat" di Baitul Mal menjadi tombol yang memanggil `onNavigate({ kind:"view", view:"zakat", hash:"zakat" })`
  - foto masuk dengan `curtain`

- [ ] **Step 1: Tes gagal**

```tsx
test("story tanpa angka penerima manfaat", /* textContent tidak cocok /1\.000|Penerima Manfaat/ */);
test("tiga pilar tampil berurutan dengan id untuk navigasi", /* getAllByRole("heading",{level:2}) memuat Baitullah, Baitul Mal, Baitul Muamalah; container.querySelector("#pilar-1") ada */);
test("program Zakat membuka halaman zakat", /* klik "Zakat" di pilar Baitul Mal → onNavigate({kind:"view",view:"zakat",hash:"zakat"}) */);
test("reduced motion: video tidak autoplay dan punya kontrol", /* mock reduce → video.autoplay false, video.controls true */);
```

- [ ] **Step 2–3:** FAIL lalu implementasi → PASS. Perbarui tes `navigateTo` di Task 1 supaya memeriksa `#pilar-0`.
- [ ] **Step 4: Verifikasi** Playwright 1440/390/360: tidak ada guliran menyamping (`scrollWidth === innerWidth`), tidak ada teks <16px, dan pemilihan "ATM Beras" dari view wedding sampai ke `#pilar-0`.
- [ ] **Step 5: Commit** `feat(beranda): story dan tiga pilar dalam guliran biasa`.

---

### Task 5: Kegiatan dan ajakan berbagi

**Files:**
- Create: `src/app/home/sections/ActivitiesSection.tsx`, `src/app/home/sections/InviteSection.tsx`, beserta tesnya
- Modify: `src/app/App.tsx` (ganti section "PROGRAM UNGGULAN" dan "WATERFALL PHOTO SECTION"; hapus `activeAccordion`; pindahkan `accordionItems` ke `src/data/kegiatan.ts`)

**Interfaces:**
- Produces:
  - `ActivitiesSection()`, dengan `id="program-section"`.
  - `InviteSection()`, dengan `id="cta-section"`.

Isi:
- **Kegiatan:**
  - Daftar `accordionItems` sebagai disclosure yang bisa dibuka-tutup (`<button aria-expanded>`). Satu terbuka secara default.
  - **Tanpa nomor 01/02**, tanpa label "● Aktif" berkedip.
  - Judul "Mengapa Harus Menjadi Bagian Dari Kami?" diganti "Kegiatan yang bisa Anda ikuti".
  - Paragraf pembuka yang ada dipertahankan.
  - Tombol "Ikut Berkontribusi" membuka pop up.
- **Ajakan:**
  - Kolase foto asli dari `public/media/image/` dan `bg/` (pilih yang menampilkan kegiatan; jangan mengulang foto hero).
  - Judul "Setiap Langkah Kecil Menjadi Amal Yang Terus Mengalir."
  - Kalimat pengganti "ribuan jiwa": **"Bergabunglah bersama jamaah yang memilih untuk berbuat baik."**
  - Tombol "Mari berbagi" membuka pop up.

- [ ] **Step 1: Tes gagal**

```tsx
test("kegiatan bisa dibuka-tutup dengan aria-expanded", /* tombol pertama aria-expanded="true"; klik yang kedua → kedua "true", pertama "false" */);
test("tanpa nomor urut dan tanpa klaim angka", /* textContent tidak cocok /\b0[1-9]\b|ribuan|1\.000/ */);
test("ajakan membuka pop up", /* klik "Mari berbagi" → dialog */);
```

- [ ] **Step 2–3:** FAIL lalu implementasi → PASS.
- [ ] **Step 4: Verifikasi** Playwright 1440/390/360, termasuk reduced motion.
- [ ] **Step 5: Commit** `feat(beranda): kegiatan dan ajakan berbagi tanpa klaim angka`.

---

### Task 6: Section donasi sebagai cerita empat tujuan

**Files:**
- Create: `src/app/home/sections/GivingSection.tsx`, `src/app/home/sections/GivingSection.test.tsx`
- Modify: `src/app/App.tsx`:
  - ganti section DONASI
  - hapus `donationType`, `impactText`, `formatShort`, `nominals`, `selectedNominal`, `customNominal`, `activeSectionBank`, `copiedBankNo`, `handleCopyAccount`, dan `bankAccounts`
  - hapus `DonationPurposeId` import bila tak terpakai

**Interfaces:**
- Consumes: `DONATION_PURPOSES`, `BANK_ACCOUNTS`, `formatAccountNo` (`src/data/donasi.ts`), `copyText` (Task 2), `useDonation`, `NavTarget`.
- Produces: `GivingSection(props: { onNavigate: (t: NavTarget) => void })`, dengan `id="donasi-section"`.

Isi (spec §5.5):
- Judul "Ke mana kebaikan Anda mengalir".
- Ayat QS Al-Baqarah: 261 yang sudah ada dipertahankan.
- Empat tujuan dari `DONATION_PURPOSES`, tersusun sebagai baris foto + teks (bukan grid kartu). Setiap tujuan berisi:
  - foto asli
  - label
  - kalimat `impact`
  - tombol "Donasi untuk <label>" yang memanggil `openDonation({ purposeId })` (pop up langsung ke langkah rekening)
- Untuk zakat, tambahkan tautan "Hitung zakat Anda dulu" yang memanggil `onNavigate({kind:"view",view:"zakat",hash:"zakat"})`.
- Blok "Daftar rekening resmi":
  - Operasional, Investasi & Wakaf, Santunan & Event, masing-masing dengan nomor terformat dan tombol "Salin" (`copyText`; gagal → "Salin manual: …").
  - Zakat dengan teks "Sedang disiapkan pengurus" tanpa tombol Salin.
  - **BUMM tidak tampil di sini.**
- Tanpa toggle sekali/bulanan, tanpa "1.000+".

- [ ] **Step 1: Tes gagal**

```tsx
test("setiap tujuan membuka pop up langsung ke rekeningnya", /* klik "Donasi untuk Wakaf & pembangunan" → dialog heading "Transfer ke rekening ini" dan teks "7271 6139 83" */);
test("daftar rekening: tiga nomor, zakat placeholder, tanpa BUMM", /* getByText("7271 6136 38"), ("7271 6139 83"), ("7271 6138 51"); queryByText(/7271 6141 22/) null; getByText(/sedang disiapkan pengurus/i) */);
test("Salin gagal → teks salin manual", /* clipboard undefined; klik "Salin" pertama → findByText("Salin manual: 7271 6136 38") */);
test("tanpa pilihan bulanan dan tanpa klaim angka", /* queryByText(/bulanan/i) null; textContent tidak cocok /1\.000/ */);
test("tautan hitung zakat", /* klik "Hitung zakat Anda dulu" → onNavigate dengan view zakat */);
```

- [ ] **Step 2–3:** FAIL lalu implementasi → PASS.
- [ ] **Step 4: Verifikasi** Playwright 1440/390/360: alur "Donasi untuk Santunan" → langkah 2 → Konfirmasi WhatsApp (mock `window.open`); tidak ada luapan dan tidak ada teks <16px.
- [ ] **Step 5: Commit** `feat(beranda): section donasi menjadi cerita empat tujuan dengan daftar rekening`.

---

### Task 7: Berita dan penutup

**Files:**
- Create: `src/app/home/sections/NewsSection.tsx`, `src/app/home/sections/ClosingSection.tsx`, beserta tesnya
- Modify: `src/app/App.tsx` (ganti section BERITA dan PENUTUP); pindahkan `newsItems` ke `src/data/berita.ts` dan perbaiki klaimnya

**Interfaces:**
- Produces:
  - `NewsSection()`, dengan `id="berita-section"`.
  - `ClosingSection()`.

Isi:
- **Berita:**
  - `newsItems` sebagai daftar artikel bergaris (judul H3, tanggal, kategori sebagai teks biasa, ringkasan), bukan grid kartu.
  - Tombol "Lihat Semua" dihapus bila tidak menuju halaman mana pun. Periksa perilakunya dulu.
  - Item atau teks yang memuat "1.000/seribu" diganti:
    - judul: **"ATM Beras hadir untuk keluarga dhuafa setiap bulan"**
    - ringkasan: **"Program ATM Beras membantu keluarga dhuafa di sekitar masjid mendapatkan beras setiap bulan."**
- **Penutup:**
  - Empat foto (Santunan Yatim, ATM Beras, Tahsin Al-Qur'an, Wedding Islami) diganti foto asli dari `public/media/`; untuk Wedding Islami pakai `image/wedding/`.
  - Judul "Masjid Bukan Sekadar Tempat Ibadah. Ia Adalah Tempat Harapan Dilahirkan." dipertahankan.
  - Kalimat pengganti "ribuan jiwa": **"Mari menjadi bagian dari perjalanan ini. Setiap donasi, setiap doa, dan setiap langkah Anda berarti."**
  - Tombol "Mulai berdonasi" membuka pop up.

- [ ] **Step 1: Tes gagal**

```tsx
test("berita tanpa klaim angka", /* textContent tidak cocok /1\.000|seribu/; getByText("ATM Beras hadir untuk keluarga dhuafa setiap bulan") */);
test("penutup: foto lokal, tanpa ribuan, tombol membuka pop up", /* semua img src tidak memuat "unsplash"; textContent tidak cocok /ribuan/; klik "Mulai berdonasi" → dialog */);
```

- [ ] **Step 2–3:** FAIL lalu implementasi → PASS.
- [ ] **Step 4: Verifikasi** Playwright 1440/390/360, lalu `grep -n "unsplash" src/app/App.tsx src/app/home -r`. Expected: hanya baris di view wedding/sewa/edukasi (di luar beranda), bila ada.
- [ ] **Step 5: Commit** `feat(beranda): berita dan penutup dengan foto asli tanpa klaim angka`.

---

### Task 8: Footer bersama

**Files:**
- Create: `src/app/home/SiteFooter.tsx`, `src/app/home/SiteFooter.test.tsx`
- Modify: `src/app/App.tsx` (ganti `<footer>` global; tampil di semua view kecuali `tpa-mjs` dan `admin-tpa`, **termasuk `zakat`**)

**Interfaces:**
- Consumes: `BANK_ACCOUNTS.bumm`, `formatAccountNo`, `copyText`, `useDonation`, `NavTarget`, `NAV_LINKS`.
- Produces: `SiteFooter(props: { onNavigate: (t: NavTarget) => void; onHome: () => void })`, dibungkus `.mjs-calm`.

Isi:
- Balok `calm-teak` dengan inlay di atasnya.
- Logo dan nama masjid.
- Alamat verbatim: "Jalan Monginsidi No. 51, RT 011/RW 002, Desa Pelem (Pelem II), Kec. Ngawi, Kabupaten Ngawi, Jawa Timur".
- Email `masjidjamisosrohadisewoyo@gmail.com` sebagai tautan `mailto:`.
- Kolom "Program": tiga pilar → `onNavigate({kind:"pillar", index})`, ditambah "Kalkulator Zakat".
- Kolom **"Pembayaran layanan masjid"**: BUMM, BSI 7271 6141 22 a.n. Masjid Jami Sosrohadisewoyo, tombol Salin. Teks: "Untuk pembayaran sewa ruangan, wedding, dan layanan masjid lainnya."
- Ajakan "Mari Bersama Membangun Peradaban" + kalimat yang ada + tombol "Donasi Sekarang" → `openDonation()`.
- Kredit verbatim: "© 2026 Masjid Jami Sosrohadisewoyo. Hak cipta dilindungi. • Dibuat oleh Dadan Satria", dengan tautan yang sudah ada, dan "Dibangun dengan niat tulus untuk kemaslahatan umat."
- Teks di atas jati memakai `--calm-on-teak`, kontras AA.

- [ ] **Step 1: Tes gagal**

```tsx
test("BUMM tampil di footer dengan tombol salin", /* getByText("7271 6141 22"); getByRole("button",{name:/salin/i}) */);
test("Donasi Sekarang membuka pop up", /* klik → dialog */);
test("alamat dan email tetap", /* getByText(/Jalan Monginsidi No\. 51/); getByRole("link",{name:/masjidjamisosrohadisewoyo@gmail\.com/}) */);
test("tautan pilar memanggil onNavigate", /* klik "Baitul Mal" → onNavigate({kind:"pillar",index:1}) */);
```

- [ ] **Step 2–3:** FAIL lalu implementasi → PASS.
- [ ] **Step 4: Verifikasi** Playwright: footer baru tampil di beranda, sewa, edukasi, wedding (di bawah footer hitam wedding sendiri, sesuai spec §5.1), dan zakat; tidak tampil di TPA/admin; 360px tanpa luapan.
- [ ] **Step 5: Commit** `feat(beranda): footer bersama dengan rekening layanan BUMM`.

---

### Task 9: Satukan beranda ke `HomePage` dan bersihkan `App.tsx`

**Files:**
- Create: `src/app/home/HomePage.tsx`, `src/app/home/HomePage.test.tsx`
- Modify: `src/app/App.tsx` (cabang beranda menjadi `<HomePage onNavigate={navigateTo} />`; hapus data, state, impor ikon, dan `tickerStyle` yang tidak terpakai lagi, sebagian atau seluruhnya)

**Interfaces:**
- Produces: `HomePage(props: { onNavigate: (t: NavTarget) => void })`, yang merangkai `HomeFrame` → Hero → Story → Pilar → Kegiatan → Ajakan → Donasi → Berita → Penutup. `useCalmReveal` dipasang sekali di `HomePage`.

- [ ] **Step 1: Tes gagal**

```tsx
test("beranda bebas klaim angka dan foto stok", /* render HomePage; textContent tidak cocok /1\.000|seribu|ribuan/; tidak ada img dengan src memuat "unsplash" */);
test("reduced motion: tidak ada elemen tertinggal tersembunyi", /* mock reduce; setelah render + act, tidak ada elemen dengan style.opacity === "0" atau style.clipPath memuat "100%" */);
test("urutan section sesuai cerita", /* id section dalam urutan: story-section, pilar-section, program-section, cta-section, donasi-section, berita-section */);
```

- [ ] **Step 2–3:** FAIL lalu implementasi → PASS.
- [ ] **Step 4: Pembersihan.**
  - Jalankan `pnpm exec tsc --noEmit -p . 2>&1 | grep -E "App.tsx|src/app/home|src/data"` → Expected: kosong.
  - Cari pengenal yang hanya tersisa sebagai deklarasi dengan `grep`, lalu hapus.
  - `wc -l src/app/App.tsx` dicatat di ledger (sebelum dan sesudah).
- [ ] **Step 5: Verifikasi.**
  - `pnpm test && pnpm build`.
  - Playwright: semua view (beranda, sewa, edukasi, wedding, zakat, `#tpa-daftar`, `#admin-tpa`) terbuka tanpa error konsol; tangkapan layar view non-beranda dibandingkan dengan tangkapan Fase 1–3. Yang boleh berbeda hanya navbar dan footer.
- [ ] **Step 6: Commit** `refactor(beranda): satukan beranda ke HomePage dan bersihkan App`.

---

### Task 10: Tinjauan akhir Fase 4

- [ ] **Step 1:** `pnpm test && pnpm build` → PASS dan `✓ built`.
- [ ] **Step 2:** `.claude/skills/impeccable/scripts/impeccable detect --json src/app/home src/app/donasi src/app/zakat src/styles/calm.css` → perbaiki temuan mekanis.
- [ ] **Step 3:** Rekam gerak beranda (desktop dan HP, normal dan reduced motion) sesuai `.claude/skills/impeccable/reference/animate.md`. Panggil subagent `impeccable-motion-reviewer` dengan rekaman itu dan kontrak arah. Tindak lanjuti temuan materialnya.
- [ ] **Step 4:** Panggil `impeccable-finish-reviewer` dengan kontrak arah, `craft-floor.md`, sketsa `.impeccable/review/sketch/assigned.png`, dan tangkapan semua section di 1440/390. Tindak lanjuti disposisinya.
- [ ] **Step 5:** Panggil `impeccable-documenter` untuk menulis `DESIGN.md` dari hasil yang sudah jadi.
- [ ] **Step 6:** Lakukan tinjauan kode seluruh branch (superpowers final review), lalu laporkan ke pemilik. Laporannya memuat daftar keputusan, temuan minor yang ditunda, dan pengingat urutan deploy (rotasi token Upstash, env Vercel, baru push).
