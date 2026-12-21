import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { NAV_LINKS } from "../../data/navigasi";
import type { DropdownItem } from "../../data/navigasi";
import { useDonation } from "../donasi/DonationContext";
import { resolveNavTarget } from "./navigation";
import type { NavTarget } from "./navigation";

interface NavbarProps {
  onNavigate: (target: NavTarget) => void;
  onHome: () => void;
}

const ZAKAT: NavTarget = { kind: "view", view: "zakat", hash: "zakat" };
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

export function Navbar({ onNavigate, onHome }: NavbarProps) {
  const { openDonation } = useDonation();
  const [openGroup, setOpenGroup] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<number | null>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const desktopRef = useRef<HTMLElement>(null);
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

  const go = (target: NavTarget) => {
    setOpenGroup(null);
    setMobileOpen(false);
    if (target.kind !== "none") onNavigate(target);
  };

  const donate = () => {
    setOpenGroup(null);
    setMobileOpen(false);
    openDonation();
  };

  return (
    <header className="mjs-calm calm-navbar fixed inset-x-0 top-0 z-[60]">
      <div className="calm-teak">
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-4 lg:h-[84px] lg:px-10">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onHome();
            }}
            className="calm-brand flex min-h-11 items-center gap-3 text-left"
          >
            <img
              src="/media/image/logo-navbar.png"
              alt="Masjid Jami Sosrohadisewoyo, ke beranda"
              width={520}
              height={239}
              className="h-11 w-auto lg:h-[3.25rem]"
            />
          </button>

          <nav ref={desktopRef} aria-label="Navigasi utama" className="calm-nav-desktop hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link, idx) => {
              const panelId = `${baseId}-grup-${idx}`;
              const open = openGroup === idx;
              return (
                <div key={link.label} className="relative">
                  <button
                    ref={(el) => {
                      triggerRefs.current[idx] = el;
                    }}
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenGroup(open ? null : idx)}
                    className="calm-nav-link"
                  >
                    {link.label}
                    <ChevronDown aria-hidden className="size-4 transition-transform" style={{ rotate: open ? "180deg" : "0deg" }} />
                  </button>
                  {open && (
                    <div id={panelId} className="calm-nav-panel">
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
                </div>
              );
            })}
            <button type="button" onClick={() => go(ZAKAT)} className="calm-nav-link">
              Zakat
            </button>
            <button type="button" onClick={donate} className="calm-btn-primary calm-btn-nav ml-3">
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
            className="calm-nav-menu lg:hidden"
          >
            {mobileOpen ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
            Menu
          </button>
        </div>
      </div>
      <div className="calm-inlay" />

      {mobileOpen && (
        <nav aria-label="Menu ponsel" className="calm-nav-mobile lg:hidden">
          <ul className="flex flex-col">
            {NAV_LINKS.map((link, idx) => {
              const open = mobileGroup === idx;
              const panelId = `${baseId}-hp-${idx}`;
              return (
                <li key={link.label} className="border-b border-calm-line">
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setMobileGroup(open ? null : idx)}
                    className="calm-nav-mobile-group"
                  >
                    {link.label}
                    <ChevronDown aria-hidden className="size-5" style={{ rotate: open ? "180deg" : "0deg" }} />
                  </button>
                  {open && (
                    <div id={panelId} className="flex flex-col pb-3">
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
            <li className="border-b border-calm-line">
              <button type="button" onClick={() => go(ZAKAT)} className="calm-nav-mobile-group">
                Kalkulator Zakat
              </button>
            </li>
          </ul>
          <button type="button" onClick={donate} className="calm-btn-primary mt-6 w-full">
            Donasi
          </button>
        </nav>
      )}
    </header>
  );
}
