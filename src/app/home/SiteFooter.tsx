import { useState } from "react";
import { Check, Copy, Mail, MessageCircle } from "lucide-react";
import { BANK_ACCOUNTS, formatAccountNo } from "../../data/donasi";
import { copyText } from "../../lib/clipboard";
import { useDonation } from "../donasi/DonationContext";
import type { NavTarget } from "./navigation";

const PROGRAM_LINKS: { label: string; target: NavTarget }[] = [
  { label: "Baitullah", target: { kind: "pillar", index: 0 } },
  { label: "Baitul Mal", target: { kind: "pillar", index: 1 } },
  { label: "Baitul Muamalah", target: { kind: "pillar", index: 2 } },
  { label: "Kalkulator Zakat", target: { kind: "view", view: "zakat", hash: "zakat" } },
  { label: "MJS Edukasi", target: { kind: "view", view: "mjs-edukasi" } },
];

function ServiceAccount() {
  const account = BANK_ACCOUNTS.bumm;
  const no = account.accountNo ?? "";
  const [state, setState] = useState<"idle" | "copied" | "manual">("idle");
  return (
    <section aria-labelledby="footer-layanan" className="calm-footer-col">
      <h2 id="footer-layanan" className="calm-footer-heading">
        Pembayaran layanan masjid
      </h2>
      <p className="calm-footer-muted">Untuk pembayaran sewa ruangan, wedding, dan layanan masjid lainnya.</p>
      <p className="mt-3">{account.bank}</p>
      <p className="calm-num calm-footer-no">{formatAccountNo(no)}</p>
      <p className="calm-footer-muted">a.n. {account.holder}</p>
      <button
        type="button"
        onClick={async () => setState((await copyText(no)) ? "copied" : "manual")}
        className="calm-footer-copy"
      >
        {state === "copied" ? <Check aria-hidden className="size-5" /> : <Copy aria-hidden className="size-5" />}
        Salin nomor rekening
      </button>
      <p aria-live="polite" className="calm-footer-status">
        {state === "copied" && "Nomor rekening tersalin."}
        {state === "manual" && <span className="calm-num">Salin manual: {formatAccountNo(no)}</span>}
      </p>
    </section>
  );
}

export function SiteFooter({ onNavigate }: { onNavigate: (t: NavTarget) => void }) {
  const { openDonation } = useDonation();
  return (
    <footer className="mjs-calm calm-footer">
      <div className="calm-teak calm-footer-sheet">
        <div className="calm-footer-grid">
          <div className="calm-footer-col">
            <img
              src="/media/image/logo-navbar.png"
              alt="Masjid Jami Sosrohadisewoyo"
              width={520}
              height={238}
              loading="lazy"
              className="h-14 w-auto"
            />
            <address className="calm-footer-address">
              Jalan Monginsidi No. 51, RT 011/RW 002,
              <br />
              Desa Pelem (Pelem II), Kec. Ngawi,
              <br />
              Kabupaten Ngawi, Jawa Timur
            </address>
            <ul className="calm-footer-contacts">
              <li>
                <a href="https://wa.me/6287894416915" target="_blank" rel="noreferrer" className="calm-footer-link">
                  <MessageCircle aria-hidden className="size-5 flex-none" />
                  <span className="calm-num">0878 9441 6915</span>
                </a>
              </li>
              <li>
                <a href="mailto:masjidjamisosrohadisewoyo@gmail.com" className="calm-footer-link">
                  <Mail aria-hidden className="size-5 flex-none" />
                  <span>
                    masjidjamisosrohadisewoyo@
                    <wbr />
                    gmail.com
                  </span>
                </a>
              </li>
            </ul>
          </div>

          <nav aria-labelledby="footer-program" className="calm-footer-col">
            <h2 id="footer-program" className="calm-footer-heading">
              Program
            </h2>
            <ul>
              {PROGRAM_LINKS.map(({ label, target }) => (
                <li key={label}>
                  <button type="button" onClick={() => onNavigate(target)} className="calm-footer-link">
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <ServiceAccount />

          <div className="calm-footer-col">
            <h2 className="calm-footer-heading">Mari bersama membangun peradaban</h2>
            <p className="calm-footer-muted">
              Setiap kebaikan yang Anda semai hari ini akan terus berbuah untuk generasi mendatang.
            </p>
            <button type="button" onClick={() => openDonation()} className="calm-btn-primary mt-5">
              Donasi sekarang
            </button>
          </div>
        </div>

        {/* Nama seperti huruf besar di halaman masjid; logo di atas sudah menyebutkannya untuk pembaca layar */}
        <div aria-hidden className="calm-footer-sign">
          <span>Sosrohadisewoyo</span>
        </div>

        <div className="calm-footer-bottom">
          <p>
            © 2026 Masjid Jami Sosrohadisewoyo. Hak cipta dilindungi. · Dibuat oleh{" "}
            <a href="https://wa.me/628813224569" target="_blank" rel="noreferrer" className="calm-footer-credit">
              Dadan Satria
            </a>
          </p>
          <p>Dibangun dengan niat tulus untuk kemaslahatan umat.</p>
        </div>
      </div>
    </footer>
  );
}
