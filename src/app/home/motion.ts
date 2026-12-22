/*
 * Gerak tenang beranda.
 *
 * Aturan: konten tidak pernah disembunyikan lewat CSS. Keadaan awal (transparan,
 * tergeser, tertutup tirai) hanya diberikan lewat JS di dalam media query
 * `prefers-reduced-motion: no-preference`. Bila skrip gagal, atau pengunjung
 * meminta gerak dikurangi, semua konten langsung tampil.
 */
import { useLayoutEffect } from "react";
import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
const EASE = "power2.out"; // perlambatan alami, tanpa overshoot

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Menganimasikan setiap [data-reveal] di dalam scope saat digulir ke layar.
 * - "lines": judul naik baris demi baris dari balik garis, sekali.
 * - "arch": foto naik mengisi lengkung pembungkusnya, sekali.
 * - "settle": foto penuh yang perlahan mengecil ke ukuran aslinya, mengikuti gulir.
 * - tanpa nilai: naik 24px dan memudar masuk, sekali.
 */
export function useCalmReveal(scope: RefObject<HTMLElement | null>): void {
  useLayoutEffect(() => {
    const root = scope.current;
    if (!root) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const ctx = gsap.context(() => {
        root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
          const trigger = { trigger: el, start: "top 85%", once: true };
          switch (el.dataset.reveal) {
            case "lines":
              SplitText.create(el, {
                type: "lines",
                mask: "lines",
                autoSplit: true,
                onSplit: (self) =>
                  gsap.from(self.lines, { yPercent: 105, duration: 0.9, ease: "expo.out", stagger: 0.08, scrollTrigger: trigger }),
              });
              break;
            case "arch":
              // Pemicunya pembungkus: foto sendiri sedang digeser ke bawah.
              gsap.from(el, {
                yPercent: 100,
                duration: 1.1,
                ease: "expo.out",
                scrollTrigger: { ...trigger, trigger: el.parentElement, start: "top 75%" },
              });
              break;
            case "settle":
              gsap.from(el, {
                scale: 1.18,
                ease: "none",
                scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom bottom", scrub: 0.35 },
              });
              break;
            default:
              gsap.from(el, { opacity: 0, y: 24, duration: 0.6, ease: EASE, scrollTrigger: trigger });
          }
        });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, [scope]);
}
