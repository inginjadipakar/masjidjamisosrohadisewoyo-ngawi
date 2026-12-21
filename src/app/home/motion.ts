/*
 * Gerak tenang beranda "Kayu jati masjid".
 *
 * Aturan: konten tidak pernah disembunyikan lewat CSS. Keadaan awal (transparan,
 * tergeser, tertutup tirai) hanya diberikan lewat JS di dalam media query
 * `prefers-reduced-motion: no-preference`. Bila skrip gagal, atau pengunjung
 * meminta gerak dikurangi, semua konten langsung tampil dan inlay langsung utuh.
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
 * - "rise" (bawaan): naik 24px dan memudar masuk, 600ms (panel lemari kayu bergeser).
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
            gsap.from(el, { autoAlpha: 0, y: 24, duration: 0.6, ease: EASE, scrollTrigger: trigger });
          }
        });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, [scope]);
}

/**
 * Signature: garis inlay kuningan tergambar dari atas ke bawah mengikuti progres
 * guliran scope (scrub, tanpa animasi waktu). Reduced motion: garis utuh.
 */
export function useInlayDraw(line: RefObject<HTMLElement | null>, scope: RefObject<HTMLElement | null>): void {
  useLayoutEffect(() => {
    const el = line.current;
    const root = scope.current;
    if (!el || !root) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const tween = gsap.fromTo(
        el,
        { scaleY: 0, transformOrigin: "50% 0%" },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.6 },
        }
      );
      return () => {
        tween.scrollTrigger?.kill();
        tween.revert();
      };
    });
    return () => mm.revert();
  }, [line, scope]);
}
