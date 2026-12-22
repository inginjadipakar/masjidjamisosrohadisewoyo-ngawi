import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { MOTION_OK } from "./motion";

/**
 * Foto dalam lengkung yang mengikuti kursor di daftar berita.
 * Hanya hiasan untuk perangkat bertetikus; di HP daftar tetap teks biasa.
 */
export function useNewsPreview(list: RefObject<HTMLElement | null>, preview: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = list.current;
    const box = preview.current;
    if (!el || !box) return;
    const mm = gsap.matchMedia();
    mm.add(`${MOTION_OK} and (hover: hover) and (pointer: fine) and (min-width: 1024px)`, () => {
      const photos = Array.from(box.children) as HTMLElement[];
      const x = gsap.quickTo(box, "x", { duration: 0.7, ease: "power3" });
      const y = gsap.quickTo(box, "y", { duration: 0.7, ease: "power3" });
      let active = -1;

      const move = (e: PointerEvent) => {
        const area = el.getBoundingClientRect();
        // Tetap di sisi kanan daftar supaya judul berita terbaca.
        const left = gsap.utils.interpolate(area.width * 0.74, area.width - box.offsetWidth, (e.clientX - area.left) / area.width);
        const top = e.clientY - area.top - box.offsetHeight / 2;
        const row = (e.target as Element).closest("li");
        const index = row ? Array.from(el.children).indexOf(row) : -1;
        if (index < 0) return;
        if (active < 0) {
          // Muncul di tempat kursor, bukan terbang dari sudut.
          gsap.set(box, { x: left, y: top });
          gsap.to(box, { scale: 1, opacity: 1, duration: 0.6, ease: "expo.out", overwrite: "auto" });
        }
        x(left);
        y(top);
        if (index !== active) {
          active = index;
          photos.forEach((photo, i) => gsap.to(photo, { yPercent: i === index ? 0 : i < index ? -100 : 100, duration: 0.7, ease: "expo.out" }));
        }
      };
      const leave = () => {
        active = -1;
        gsap.to(box, { scale: 0.7, opacity: 0, duration: 0.35, ease: "power2.out", overwrite: "auto" });
      };
      gsap.set(box, { scale: 0.7, opacity: 0, display: "block" });
      gsap.set(photos, { yPercent: 100 });
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      return () => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      };
    });
    return () => mm.revert();
  }, [list, preview]);
}
