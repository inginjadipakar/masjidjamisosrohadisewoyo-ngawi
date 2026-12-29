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

/** Bidang pendek (HP) sudah utuh di layar terlalu cepat; geraknya diselesaikan saat ia di tengah layar. */
const isShort = (el: HTMLElement) => el.offsetHeight < window.innerHeight * 0.6;
const settleAt = (el: HTMLElement) => (isShort(el) ? "center 48%" : "bottom bottom");

/**
 * Menganimasikan setiap [data-reveal] di dalam scope saat digulir ke layar.
 * - "lines": judul naik baris demi baris dari balik garis, sekali.
 * - "widen": bingkai video membesar sampai ukuran penuh mengikuti gulir; isinya selalu utuh.
 * - "ink": paragraf menebal kata demi kata mengikuti gulir.
 * - "rows": garis tiap baris tergambar, isinya naik, sekali.
 * - "stagger": deretan foto naik dengan jarak berbeda mengikuti gulir.
 * - "open": foto melebar dari bingkai di tengah sampai selebar layar mengikuti gulir.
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
            case "widen":
              gsap.from(el, {
                scale: 0.62,
                ease: "none",
                scrollTrigger: { trigger: el, start: "top bottom", end: "center 58%", scrub: 0.4 },
              });
              break;
            case "windows":
              // Jendela terangkat berurutan, dari subuh ke isya.
              gsap.from(el.children, { y: 70, opacity: 0, duration: 1.1, ease: "expo.out", stagger: 0.09, scrollTrigger: trigger });
              break;
            case "drift":
              // Foto latar bergeser lebih lambat dari halaman.
              gsap.fromTo(
                el,
                { yPercent: -7, scale: 1.16 },
                { yPercent: 7, scale: 1.16, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: 0.5 } }
              );
              break;
            case "ink":
              // Kata demi kata menebal mengikuti gulir, seperti dibaca pelan.
              SplitText.create(el, {
                type: "words",
                onSplit: (self) =>
                  gsap.from(self.words, {
                    opacity: 0.22,
                    ease: "none",
                    stagger: 0.1,
                    scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 55%", scrub: 0.4 },
                  }),
              });
              break;
            case "rows":
              // Garis tergambar dari kiri, isinya menyusul naik.
              (Array.from(el.children) as HTMLElement[]).forEach((row) => {
                const rowTrigger = { trigger: row, start: "top 90%", once: true };
                gsap.fromTo(row, { "--rule": 0 }, { "--rule": 1, duration: 1.2, ease: "expo.out", scrollTrigger: rowTrigger });
                gsap.from(row.firstElementChild, { y: 36, opacity: 0, duration: 0.9, ease: "expo.out", scrollTrigger: rowTrigger });
              });
              break;
            case "stagger":
              (Array.from(el.querySelectorAll(".calm-media")) as HTMLElement[]).forEach((photo, i) => {
                gsap.from(photo, {
                  y: [60, 160, 260][i % 3],
                  ease: "none",
                  scrollTrigger: { trigger: el, start: "top bottom", end: () => settleAt(el), scrub: 0.5 },
                });
              });
              break;
            case "open": {
              const box = el.parentElement!;
              gsap.fromTo(
                el,
                { clipPath: "inset(12% 22% 12% 22%)" },
                {
                  clipPath: "inset(0% 0% 0% 0%)",
                  ease: "none",
                  scrollTrigger: { trigger: box, start: () => (isShort(box) ? "top 95%" : "top 75%"), end: () => settleAt(box), scrub: 0.4 },
                }
              );
              break;
            }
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
