import { useEffect, useId, useRef, useState } from "react";
import type { PointerEvent } from "react";
import { ChevronDown } from "lucide-react";
import { NAV_LINKS } from "../../data/navigasi";
import type { DropdownItem } from "../../data/navigasi";
import { foto } from "../../lib/foto";
import { formatJam, shalatBerikutnya } from "../../lib/shalat";
import { useDonation } from "../donasi/DonationContext";
import { resolveNavTarget } from "./navigation";
import type { NavTarget } from "./navigation";

interface NavbarProps {
  onNavigate: (target: NavTarget) => void;
  onHome: () => void;
}

const ZAKAT: NavTarget = { kind: "view", view: "zakat", hash: "zakat" };
/** Foto dan penjelasan singkat di panel tiap grup; urutannya mengikuti NAV_LINKS. */
const PANEL = [
  { teks: "Shalat berjamaah, kajian, dan santunan untuk warga sekitar.", src: "/media/image/bg/bg%20(6).jpeg" },
  { teks: "Hitung zakat dan salurkan lewat pengurus masjid.", src: "/media/image/santunan.jpeg" },
  { teks: "Ruang acara, pernikahan, bazar, dan kelas untuk umum.", src: "/media/image/wedding/WhatsApp_Image_2026-08-06_at_10.12.05.jpeg" },
  { teks: "Belajar Al-Qur'an, sains, digital, kesehatan, dan bisnis.", src: "/media/image/bg/bg%20(11).jpeg" },
];
const isSoon = (item: DropdownItem) => item.badge === "Segera Dibuka";

function ItemButton(props: { item: DropdownItem; onSelect: () => void; className: string }) {
  const { item } = props;
  const soon = isSoon(item);
  return (
    <button
      type="button"
      aria-disabled={soon || undefined}
      onClick={() => !soon && props.onSelect()}
      className={props.className}
    >
      <span>{item.title}</span>
      {item.badge && <span className="calm-nav-badge">{soon ? "Segera dibuka" : item.badge}</span>}
    </button>
  );
}

function NextPrayer({ className }: { className: string }) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 15000);
    return () => window.clearInterval(id);
  }, []);
  const next = shalatBerikutnya(now);
  return (
    <p className={className}>
      {next.nama} <strong className="calm-num">{formatJam(next.menit)}</strong>
    </p>
  );
}

export function Navbar({ onNavigate, onHome }: NavbarProps) {
  const { openDonation } = useDonation();
  const [openGroup, setOpenGroup] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<number | null>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const desktopRef = useRef<HTMLElement>(null);
  const hoverTimer = useRef<number>();
  const openedByHover = useRef(false);
  // Bila panel sudah tergelar, pindah grup hanya mengganti isinya.
  const [switched, setSwitched] = useState(false);
  const baseId = useId();

  // Esc menutup apa pun yang terbuka dan mengembalikan fokus ke pemicunya.
  useEffect(() => {
    if (openGroup === null && !mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (openGroup !== null) {
        const t = triggerRefs.current[openGroup];
        setOpenGroup(null);
        t?.focus();
      } else if (mobileOpen) {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const onPointer = (e: MouseEvent) => {
      if (openGroup !== null && desktopRef.current && !desktopRef.current.contains(e.target as Node)) setOpenGroup(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
    };
  }, [openGroup, mobileOpen]);

  const show = (idx: number | null) => {
    if (idx !== null && idx !== openGroup) setSwitched(openGroup !== null);
    setOpenGroup(idx);
  };

  // Tetikus: panel terbuka saat diarahkan, dengan jeda supaya tidak terpicu saat sekadar lewat.
  const hover = (idx: number | null) => (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(
      () => {
        if (idx !== null && idx !== openGroup) openedByHover.current = true;
        show(idx);
      },
      idx === null ? 260 : openGroup === null ? 140 : 90
    );
  };
  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  const toggle = (idx: number) => {
    window.clearTimeout(hoverTimer.current);
    // Klik setelah panel terbuka karena diarahkan berarti "biarkan terbuka", bukan "tutup".
    show(openGroup === idx && !openedByHover.current ? null : idx);
    openedByHover.current = false;
  };

  // Menu HP menutupi layar: halaman di belakangnya tidak ikut tergulir.
  useEffect(() => {
    if (!mobileOpen) return;
    const lebar = window.matchMedia?.("(min-width: 1024px)");
    const tutup = () => setMobileOpen(false);
    lebar?.addEventListener?.("change", tutup);
    const semula = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = semula;
      lebar?.removeEventListener?.("change", tutup);
    };
  }, [mobileOpen]);

  // Bilah menyingkir saat membaca ke bawah dan kembali begitu digulir ke atas.
  const [tucked, setTucked] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8) return;
      setTucked(y > last && y > 400);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (target: NavTarget) => {
    window.clearTimeout(hoverTimer.current);
    setOpenGroup(null);
    setMobileOpen(false);
    if (target.kind !== "none") onNavigate(target);
  };

  const donate = () => {
    window.clearTimeout(hoverTimer.current);
    setOpenGroup(null);
    setMobileOpen(false);
    openDonation();
  };

  return (
    <header
      data-tucked={(tucked && openGroup === null && !mobileOpen) || undefined}
      onBlur={(e) => {
        // Fokus papan ketik keluar dari navigasi: tutup apa pun yang masih terbuka.
        if (!e.relatedTarget || e.currentTarget.contains(e.relatedTarget)) return;
        setOpenGroup(null);
        setMobileOpen(false);
      }}
      className="mjs-calm calm-navbar fixed inset-x-0 top-0 z-[60]"
    >
      {openGroup !== null && <div aria-hidden className="calm-nav-scrim" />}
      <div className="calm-navbar-bar">
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onHome();
          }}
          className="calm-brand calm-nav-brand"
        >
          <img
            src="/media/image/logo-navbar-dark.png"
            alt="Masjid Jami Sosrohadisewoyo, ke beranda"
            width={520}
            height={240}
          />
        </button>

        <nav ref={desktopRef} aria-label="Navigasi utama" className="calm-nav-desktop">
          <div className="calm-nav-links" onPointerLeave={hover(null)}>
            {NAV_LINKS.map((link, idx) => {
              const panelId = `${baseId}-grup-${idx}`;
              const open = openGroup === idx;
              const panel = PANEL[idx];
              return (
                <div key={link.label}>
                  <button
                    ref={(el) => {
                      triggerRefs.current[idx] = el;
                    }}
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onPointerEnter={hover(idx)}
                    onClick={() => toggle(idx)}
                    className="calm-nav-link"
                  >
                    <span>{link.label}</span>
                  </button>
                  {open && (
                    <div id={panelId} data-ganti={switched || undefined} onPointerEnter={hover(idx)} className="calm-nav-panel">
                      <div className="calm-nav-panel-in">
                        <div className="calm-nav-intro">
                          <img {...foto(panel.src, "400px")} alt="" />
                          <p>{panel.teks}</p>
                        </div>
                        <div data-ringkas={(link.dropdownItems?.length ?? 0) <= 8 || undefined} className="calm-nav-items">
                          {link.dropdownItems?.map((item) => (
                            <ItemButton
                              key={item.title}
                              item={item}
                              onSelect={() => go(resolveNavTarget(item, idx))}
                              className="calm-nav-item"
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
            <button type="button" onPointerEnter={hover(null)} onClick={() => go(ZAKAT)} className="calm-nav-link">
              <span>Zakat</span>
            </button>
          </div>
          <NextPrayer className="calm-nav-prayer" />
          <button type="button" onClick={donate} className="calm-btn-primary calm-btn-nav">
            Donasi
          </button>
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          aria-expanded={mobileOpen}
          onClick={() => {
            if (!mobileOpen) setMobileGroup(null);
            setMobileOpen(!mobileOpen);
          }}
          className="calm-nav-menu"
        >
          Menu
          <span aria-hidden className="calm-nav-burger" />
        </button>
      </div>

      {mobileOpen && (
        <nav aria-label="Menu ponsel" className="calm-nav-mobile">
          <ul>
            {NAV_LINKS.map((link, idx) => {
              const open = mobileGroup === idx;
              const panelId = `${baseId}-hp-${idx}`;
              return (
                <li key={link.label}>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setMobileGroup(open ? null : idx)}
                    className="calm-nav-mobile-group"
                  >
                    {link.label}
                    <ChevronDown aria-hidden className="size-6" />
                  </button>
                  {open && (
                    <div id={panelId} className="calm-nav-mobile-items">
                      {link.dropdownItems?.map((item) => (
                        <ItemButton
                          key={item.title}
                          item={item}
                          onSelect={() => go(resolveNavTarget(item, idx))}
                          className="calm-nav-item"
                        />
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
            <li>
              <button type="button" onClick={() => go(ZAKAT)} className="calm-nav-mobile-group">
                Kalkulator Zakat
              </button>
            </li>
          </ul>
          <div className="calm-nav-mobile-foot">
            <NextPrayer className="calm-nav-prayer" />
            <button type="button" onClick={donate} className="calm-btn-primary">
              Donasi
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
