import { useEffect, useId, useRef, useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowLeft, Check, Copy, MessageCircle, X } from "lucide-react";
import {
  BANK_ACCOUNTS,
  DONATION_PURPOSES,
  NOMINAL_PRESETS,
  buildDonationWhatsAppUrl,
  formatAccountNo,
  formatRupiah,
  getPurpose,
  parseNominal,
} from "../../data/donasi";
import type { DonationPurposeId } from "../../data/donasi";

interface DonationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialPurposeId?: DonationPurposeId;
  initialAmount?: number;
}

type NominalChoice = number | "lainnya" | null;

const shortLabel = (n: number) => `${n / 1000}rb`;
const formatThousands = (n: number) => (n > 0 ? n.toLocaleString("id-ID") : "");

function initialNominal(amount?: number): { choice: NominalChoice; custom: string } {
  if (!amount || amount <= 0) return { choice: null, custom: "" };
  if (NOMINAL_PRESETS.includes(amount)) return { choice: amount, custom: "" };
  return { choice: "lainnya", custom: formatThousands(amount) };
}

export function DonationDialog({ open, onOpenChange, initialPurposeId, initialAmount }: DonationDialogProps) {
  // Dibuka dari kalkulator zakat / tujuan sudah dipilih → langsung ke rekening.
  const [step, setStep] = useState<1 | 2>(initialPurposeId ? 2 : 1);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);
  // Saat langkah berganti, tombol yang difokus hilang: pindahkan fokus ke judul langkah baru.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step]);
  const [purposeId, setPurposeId] = useState<DonationPurposeId | null>(initialPurposeId ?? null);
  const [nominal, setNominal] = useState(() => initialNominal(initialAmount));
  const [purposeError, setPurposeError] = useState(false);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "manual">("idle");
  const ids = { title: useId(), purposeHint: useId(), custom: useId() };

  const amount =
    nominal.choice === "lainnya" ? parseNominal(nominal.custom) : typeof nominal.choice === "number" ? nominal.choice : 0;

  const goNext = () => {
    if (!purposeId) {
      setPurposeError(true);
      return;
    }
    setCopyState("idle");
    setStep(2);
  };

  const purpose = purposeId ? getPurpose(purposeId) : null;
  const account = purpose ? BANK_ACCOUNTS[purpose.accountId] : null;

  const copyNumber = async () => {
    if (!account?.accountNo) return;
    try {
      if (!navigator.clipboard?.writeText) throw new Error("clipboard tidak tersedia");
      await navigator.clipboard.writeText(account.accountNo);
      setCopyState("copied");
    } catch {
      setCopyState("manual");
    }
  };

  const confirmWhatsApp = () => {
    if (!purposeId) return;
    window.open(buildDonationWhatsAppUrl({ purposeId, amount }), "_blank", "noopener,noreferrer");
  };

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="mjs-calm calm-overlay fixed inset-0 z-[90]" />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          onOpenAutoFocus={(e) => {
            e.preventDefault();
            headingRef.current?.focus();
          }}
          className="mjs-calm calm-dialog calm-teak fixed z-[91] left-1/2 top-1/2 w-[calc(100%-1.5rem)] max-w-[34rem] max-h-[calc(100dvh-1.5rem)] -translate-x-1/2 -translate-y-1/2 flex flex-col rounded-calm p-2.5 sm:p-3.5 focus:outline-none"
        >
          {/* Balok atas: nama masjid dan tombol tutup */}
          <div className="flex items-center justify-between gap-3 px-3 pt-1 pb-2.5 sm:px-4">
            <span className="font-calm-display text-calm--1 font-semibold tracking-[0.06em] uppercase text-calm-on-teak">
              Donasi Masjid
            </span>
            <DialogPrimitive.Close className="calm-close inline-flex min-h-11 items-center gap-1.5 rounded-calm px-3 text-calm--1 text-calm-on-teak">
              <X aria-hidden className="size-5" />
              Tutup
            </DialogPrimitive.Close>
          </div>
          <div className="calm-inlay" />

          {/* Dinding kapur: isi */}
          <div className="flex min-h-0 flex-col bg-calm-bg text-calm-ink">
          <div className="min-h-0 overflow-y-auto px-4 py-6 sm:px-8 sm:py-8">
            {step === 1 ? (
              <div key="step-1" className="calm-step">
                <DialogPrimitive.Title asChild>
                  <h2 ref={headingRef} tabIndex={-1} className="font-calm-display text-calm-3 font-bold leading-tight text-calm-ink focus:outline-none">
                    Mau berdonasi untuk apa?
                  </h2>
                </DialogPrimitive.Title>

                <fieldset className="mt-5" aria-describedby={purposeError ? ids.purposeHint : undefined}>
                  <legend className="sr-only">Tujuan donasi</legend>
                  <div className="calm-joinery">
                    {DONATION_PURPOSES.map((p) => (
                      <label key={p.id} className="calm-choice" data-checked={purposeId === p.id || undefined}>
                        <input
                          type="radio"
                          name="tujuan-donasi"
                          value={p.id}
                          checked={purposeId === p.id}
                          onChange={() => {
                            setPurposeId(p.id);
                            setPurposeError(false);
                          }}
                          className="calm-radio"
                        />
                        <span className="flex flex-col gap-1">
                          <span className="text-[1.1875rem] sm:text-calm-1 font-bold leading-snug">{p.label}</span>
                          <span className="text-calm--1 text-calm-ink-muted leading-normal">{p.impact}</span>
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <fieldset className="mt-7">
                  <legend className="text-calm-0 font-bold">
                    Nominal <span className="font-normal text-calm-ink-muted">(boleh dilewati)</span>
                  </legend>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {NOMINAL_PRESETS.map((n) => (
                      <label key={n} className="calm-chip" data-checked={nominal.choice === n || undefined}>
                        <input
                          type="radio"
                          name="nominal-donasi"
                          checked={nominal.choice === n}
                          onChange={() => setNominal({ choice: n, custom: "" })}
                          className="sr-only"
                        />
                        {shortLabel(n)}
                      </label>
                    ))}
                    <label className="calm-chip" data-checked={nominal.choice === "lainnya" || undefined}>
                      <input
                        type="radio"
                        name="nominal-donasi"
                        checked={nominal.choice === "lainnya"}
                        onChange={() => setNominal((s) => ({ choice: "lainnya", custom: s.custom }))}
                        className="sr-only"
                      />
                      Lainnya
                    </label>
                  </div>
                  {nominal.choice === "lainnya" && (
                    <div className="mt-3">
                      <label htmlFor={ids.custom} className="sr-only">
                        Nominal lainnya
                      </label>
                      <div className="calm-field">
                        <span aria-hidden className="text-calm-ink-muted">Rp</span>
                        <input
                          id={ids.custom}
                          type="text"
                          inputMode="numeric"
                          autoComplete="off"
                          placeholder="Contoh: 75.000"
                          value={nominal.custom}
                          onChange={(e) =>
                            setNominal({ choice: "lainnya", custom: formatThousands(parseNominal(e.target.value)) })
                          }
                          className="calm-num min-w-0 flex-1 bg-transparent text-calm-1 font-bold outline-none"
                        />
                      </div>
                    </div>
                  )}
                </fieldset>
              </div>
            ) : (
              purpose &&
              account && (
                <div key="step-2" className="calm-step">
                  <DialogPrimitive.Title asChild>
                    <h2 ref={headingRef} tabIndex={-1} className="font-calm-display text-calm-3 font-bold leading-tight text-calm-ink focus:outline-none">
                      Transfer ke rekening ini
                    </h2>
                  </DialogPrimitive.Title>
                  <p className="mt-2 text-calm-0 text-calm-ink-muted">
                    Untuk <strong className="text-calm-ink">{purpose.label}</strong>
                    {amount > 0 && (
                      <>
                        {" · "}
                        <strong className="calm-num text-calm-ink">{formatRupiah(amount)}</strong>
                      </>
                    )}
                  </p>

                  {/* Panel kaca berbingkai jati */}
                  <div className="calm-teak mt-5 rounded-calm p-2.5">
                    <div className="calm-glass rounded-[3px] px-5 pt-5 pb-3">
                      {account.accountNo ? (
                        <>
                          <p className="text-calm--1 text-calm-ink-muted">{account.bank}</p>
                          <p className="calm-num mt-1 font-calm-display text-calm-4 font-bold leading-none tracking-[0.02em] text-calm-ink">
                            {formatAccountNo(account.accountNo)}
                          </p>
                          <p className="mt-2 text-calm-0">a.n. {account.holder}</p>
                          <button type="button" onClick={copyNumber} className="calm-btn-secondary mt-4">
                            {copyState === "copied" ? (
                              <Check aria-hidden className="size-5" />
                            ) : (
                              <Copy aria-hidden className="size-5" />
                            )}
                            Salin nomor rekening
                          </button>
                          <p aria-live="polite" className="mt-2 min-h-[1.6em] text-calm--1 font-bold">
                            {copyState === "copied" && "Nomor rekening tersalin."}
                            {copyState === "manual" && (
                              <span className="calm-num">Salin manual: {formatAccountNo(account.accountNo)}</span>
                            )}
                          </p>
                        </>
                      ) : (
                        <>
                          <p className="text-calm-1 font-bold leading-snug">
                            Rekening zakat sedang disiapkan pengurus.
                          </p>
                          <p className="mt-2 mb-2 text-calm-0 text-calm-ink-muted">
                            Kabari pengurus lewat WhatsApp, insyaallah nomor rekening zakat akan dikirimkan.
                          </p>
                        </>
                      )}
                    </div>
                  </div>

                  <p className="mt-7 text-calm-0 font-bold">
                    {account.accountNo ? "Sudah transfer? Kabari pengurus:" : "Hubungi pengurus untuk menyalurkan zakat:"}
                  </p>
                  <button type="button" onClick={confirmWhatsApp} className="calm-btn-primary mt-3 w-full">
                    <MessageCircle aria-hidden className="size-5 flex-none" />
                    <span className="text-left text-balance">
                      {account.accountNo ? "Konfirmasi lewat WhatsApp" : "Minta nomor rekening lewat WhatsApp"}
                    </span>
                  </button>
                  <button type="button" onClick={() => setStep(1)} className="calm-btn-quiet mt-4">
                    <ArrowLeft aria-hidden className="size-5" />
                    Kembali
                  </button>
                </div>
              )
            )}
          </div>
          {step === 1 && (
            /* Aksi utama selalu terlihat, juga di HP kecil */
            <div className="border-t border-calm-line px-4 py-4 sm:px-8">
              {purposeError && (
                <p id={ids.purposeHint} role="alert" className="mb-3 text-calm--1 font-bold text-[#8a2e12]">
                  Pilih salah satu tujuan dulu, ya.
                </p>
              )}
              <button type="button" onClick={goNext} className="calm-btn-primary w-full">
                Lanjut
              </button>
            </div>
          )}
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
