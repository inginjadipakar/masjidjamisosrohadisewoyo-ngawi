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

gsap.registerPlugin(ScrollTrigger);

const MOTION_OK = "(prefers-reduced-motion: no-preference)";
const EASE = "power2.out"; // perlambatan alami, tanpa overshoot

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Menganimasikan setiap [data-reveal] di dalam scope, sekali, saat bagian atasnya
 * mencapai 85% tinggi layar.
 * - "rise" (bawaan): naik 24px dan memudar masuk, 600ms.
 * - "curtain": foto terbuka dari atas ke bawah seperti tirai, 700ms.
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
          if (el.dataset.reveal === "curtain") {
            gsap.from(el, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.7, ease: EASE, scrollTrigger: trigger });
          } else {
            gsap.from(el, { opacity: 0, y: 24, duration: 0.6, ease: EASE, scrollTrigger: trigger });
          }
        });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, [scope]);
}
