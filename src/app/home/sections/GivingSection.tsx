import { useState } from "react";
import { Calculator, Check, Copy } from "lucide-react";
import { BANK_ACCOUNTS, DONATION_PURPOSES, formatAccountNo } from "../../../data/donasi";
import type { BankAccount, DonationPurposeId } from "../../../data/donasi";
import { copyText } from "../../../lib/clipboard";
import { useDonation } from "../../donasi/DonationContext";
import type { NavTarget } from "../navigation";

const ZAKAT: NavTarget = { kind: "view", view: "zakat", hash: "zakat" };

/** Foto asli per tujuan. Zakat sengaja tanpa foto: tempatnya diisi ajakan menghitung zakat. */
const PHOTOS: Partial<Record<DonationPurposeId, { src: string; alt: string; position?: string }>> = {
  infak: { src: "/media/image/footerbg.png", alt: "Bangunan Masjid Jami Sosrohadisewoyo dilihat dari halaman depan" },
  wakaf: { src: "/media/image/bg/bg%20(3).jpeg", alt: "Mihrab masjid dengan ukiran kayu dan lampu", position: "50% 22%" },
  santunan: { src: "/media/image/bg/bg%20(1).jpeg", alt: "Pengurus dan anak-anak di depan spanduk santunan yatim", position: "50% 72%" },
};

/** Rekening yang tampil di beranda. BUMM untuk pembayaran layanan, tampil di footer. */
const LISTED: BankAccount["id"][] = ["operasional", "investasi", "event", "zakat"];

function AccountRow({ account }: { account: BankAccount }) {
  const [state, setState] = useState<"idle" | "copied" | "manual">("idle");
  const no = account.accountNo;
  return (
    <li className="calm-account">
      <div className="calm-account-info">
        <p className="calm-account-title">{account.title}</p>
        {no ? (
          <>
            <p className="calm-account-bank">{account.bank}</p>
            <p className="calm-num calm-account-no">{formatAccountNo(no)}</p>
          </>
        ) : (
          <p className="calm-account-bank">Rekening zakat sedang disiapkan pengurus.</p>
        )}
        <p aria-live="polite" className="calm-account-status">
          {state === "copied" && "Nomor rekening tersalin."}
          {state === "manual" && no && <span className="calm-num">Salin manual: {formatAccountNo(no)}</span>}
        </p>
      </div>
      {no && (
        <button
          type="button"
          onClick={async () => setState((await copyText(no)) ? "copied" : "manual")}
          className="calm-btn-secondary calm-account-copy"
          aria-label={`Salin nomor ${account.title}`}
        >
          {state === "copied" ? <Check aria-hidden className="size-5" /> : <Copy aria-hidden className="size-5" />}
          Salin
        </button>
      )}
    </li>
  );
}

export function GivingSection({ onNavigate }: { onNavigate: (t: NavTarget) => void }) {
  const { openDonation } = useDonation();
  return (
    <section id="donasi-section" aria-labelledby="donasi-judul" className="calm-section calm-joint calm-giving">
      <header className="calm-giving-head">
        <h2 id="donasi-judul" data-reveal className="calm-h2">
          Ke mana kebaikan Anda mengalir
        </h2>
        <blockquote data-reveal className="calm-verse">
          <p>
            "Perumpamaan orang yang menginfakkan hartanya di jalan Allah seperti sebutir biji yang menumbuhkan tujuh
            tangkai, pada setiap tangkai ada seratus biji..."
          </p>
          <footer>QS Al-Baqarah: 261</footer>
        </blockquote>
      </header>

      <ul className="calm-purposes">
        {DONATION_PURPOSES.map((purpose) => {
          const photo = PHOTOS[purpose.id];
          return (
            <li key={purpose.id} className="calm-purpose">
              {photo ? (
                <div className="calm-teak calm-photo-frame calm-purpose-media">
                  <img
                    data-reveal="curtain"
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="calm-photo"
                    style={{ objectPosition: photo.position }}
                  />
                </div>
              ) : (
                <div className="calm-glass calm-purpose-media calm-purpose-zakat">
                  <Calculator aria-hidden className="calm-purpose-zakat-icon" />
                  <p>Belum yakin berapa zakat Anda? Hitung dulu dengan harga emas hari ini.</p>
                  <button type="button" onClick={() => onNavigate(ZAKAT)} className="calm-link">
                    Hitung zakat Anda dulu
                  </button>
                </div>
              )}
              <div data-reveal className="calm-purpose-text">
                <h3 className="calm-purpose-name">{purpose.label}</h3>
                <p className="calm-purpose-impact">{purpose.impact}</p>
                <button
                  type="button"
                  onClick={() => openDonation({ purposeId: purpose.id })}
                  className="calm-btn-secondary calm-purpose-cta"
                  aria-label={`Donasi untuk ${purpose.label}`}
                >
                  {purpose.id === "zakat" ? "Bayar zakat" : "Donasi"}
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      <section aria-labelledby="rekening-judul" className="calm-teak calm-photo-frame calm-accounts-frame">
        <div className="calm-glass calm-accounts">
          <h3 id="rekening-judul" className="calm-accounts-title">
            Daftar rekening resmi
          </h3>
          <p className="calm-accounts-note">
            Semua rekening atas nama Masjid Jami Sosrohadisewoyo. Setelah transfer, kabari pengurus lewat tombol Donasi
            agar tercatat.
          </p>
          <ul>
            {LISTED.map((id) => (
              <AccountRow key={id} account={BANK_ACCOUNTS[id]} />
            ))}
          </ul>
        </div>
      </section>
    </section>
  );
}
