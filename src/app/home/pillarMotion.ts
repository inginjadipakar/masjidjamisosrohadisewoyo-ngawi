import { useLayoutEffect } from "react";
import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { archPath, growArch } from "./arch";
import { MOTION_OK } from "./motion";

gsap.registerPlugin(ScrollTrigger);

/**
 * Layar lebar: jendela lengkung diam di tempat, foto pilar berikutnya membuka dari
 * lengkung kecil di dalamnya selagi teksnya datang. HP memakai foto di tiap pilar.
 */
export function usePillarWindow(root: RefObject<HTMLElement | null>): void {
  useLayoutEffect(() => {
    const section = root.current;
    if (!section) return;
    const mm = gsap.matchMedia();
    mm.add(`${MOTION_OK} and (min-width: 1024px)`, () => {
      section.dataset.live = "";
      const pane = section.querySelector<HTMLElement>("[data-pane]")!;
      const photos: HTMLElement[] = Array.from(pane.querySelectorAll<HTMLElement>("img"));
      const articles: HTMLElement[] = Array.from(section.querySelectorAll<HTMLElement>("article"));

      photos.slice(1).forEach((photo: HTMLElement, i: number) => {
        const state = { p: 0 };
        const draw = () => {
          const w = pane.offsetWidth;
          const h = pane.offsetHeight;
          const seed = { cx: w / 2, top: h, width: w * 0.12, height: h * 0.12 };
          const full = { cx: w / 2, top: -h * 1.6, width: w * 2.2, height: h * 2.8 };
          photo.style.clipPath = state.p >= 1 ? "none" : `path("${archPath(growArch(seed, full, state.p))}")`;
          gsap.set(photo, { scale: 1.12 - 0.12 * state.p });
        };
        draw();
        gsap.to(state, {
          p: 1,
          ease: "none",
          onUpdate: draw,
          scrollTrigger: { trigger: articles[i + 1], start: "top 85%", end: "top 20%", scrub: 0.35, onRefresh: draw },
        });
      });

      return () => {
        delete section.dataset.live;
        photos.forEach((photo) => (photo.style.clipPath = ""));
      };
    }, section);
    return () => mm.revert();
  }, [root]);
}
