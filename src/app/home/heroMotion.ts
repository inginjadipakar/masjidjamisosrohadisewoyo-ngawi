import { useLayoutEffect } from "react";
import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { archPath, coverArch, coverFit, growArch } from "./arch";
import type { ArchBox } from "./arch";
import { playIntro, shouldPlayIntro, TITLE_DELAY } from "./intro";
import { MOTION_OK } from "./motion";

gsap.registerPlugin(ScrollTrigger, SplitText);

/** Lengkung tengah lantai atas pada foto fasad (piksel asli, 1360 × 810). */
const FACADE = { width: 1360, height: 810 };
const DOOR: ArchBox = { cx: 755, top: 386, width: 86, height: 74 };
/** Porsi gulir untuk membuka lengkung; sisanya jeda memandang ruang shalat. */
const OPEN_UNTIL = 0.82;

export function useHeroEntrance(root: RefObject<HTMLElement | null>): void {
  useLayoutEffect(() => {
    const section = root.current;
    if (!section) return;
    const part = <T extends Element>(name: string) => section.querySelector<T>(`[data-gate="${name}"]`)!;
    const mm = gsap.matchMedia();

    mm.add(MOTION_OK, () => {
      const stage = section.firstElementChild as HTMLElement;
      const facade = part<HTMLImageElement>("facade");
      const scene = part<HTMLElement>("scene");
      const inside = part<HTMLElement>("inside");
      const hall = part<HTMLElement>("hall");
      const ring = part<SVGPathElement>("ring");
      const heading = part<HTMLElement>("heading");
      const caption = part<HTMLElement>("caption");
      const pattern = section.querySelector("pattern")!;

      section.dataset.live = "";

      let door: ArchBox = DOOR;
      let full: ArchBox = DOOR;
      const measure = () => {
        // offset* tidak terpengaruh transform, jadi aman dihitung di tengah gulir.
        const [fx, fy] = getComputedStyle(facade).objectPosition.split(" ").map((v) => parseFloat(v) / 100);
        const fit = coverFit({ width: facade.offsetWidth, height: facade.offsetHeight }, FACADE, fx, fy);
        const left = facade.offsetLeft + fit.x;
        const top = facade.offsetTop + fit.y;
        door = {
          cx: left + DOOR.cx * fit.scale,
          top: top + DOOR.top * fit.scale,
          width: DOOR.width * fit.scale,
          height: DOOR.height * fit.scale,
        };
        full = coverArch(stage.offsetWidth, stage.offsetHeight);
        scene.style.transformOrigin = `${door.cx}px ${door.top + door.height / 2}px`;
      };

      // Tombol hero bisa tertutup ruang shalat; fokus keyboard mengembalikan pengunjung ke fasad.
      const bar = part<HTMLElement>("bar");
      const showBar = () => {
        if (state.p > 0.3) window.scrollTo({ top: section.offsetTop, behavior: "instant" });
      };
      bar.addEventListener("focusin", showBar);

      const state = { p: 0 };
      const draw = (progress: number) => {
        const p = Math.min(1, progress / OPEN_UNTIL);
        const arch = growArch(door, full, p);
        // Saat sudah penuh, potongan dilepas supaya browser tidak perlu menghitungnya lagi.
        inside.style.clipPath = p >= 1 ? "none" : `path("${archPath(arch)}")`;
        const band = arch.width * 0.17;
        const outer = { cx: arch.cx, top: arch.top - band * 0.75, width: arch.width + band * 2, height: arch.height + band * 0.75 };
        ring.setAttribute("d", p > 0 && p < 1 ? archPath(outer) + archPath(arch) : "");
        ring.style.opacity = String(Math.min(1, p * 8));
        pattern.setAttribute("patternTransform", `translate(${arch.cx} ${arch.top}) scale(${Math.max(0.12, arch.width / 640)})`);
        gsap.set(scene, { scale: Math.pow(2.6, p) });
        gsap.set(hall, { scale: 1.2 - 0.15 * p });
        // Judul mundur ke langit saat lengkung mendekat; keterangan naik setelah tiba di dalam.
        gsap.set(heading, { y: -70 * p, opacity: Math.max(0, 1 - p * 1.9) });
        gsap.set(caption, { yPercent: 115 * (1 - Math.min(1, Math.max(0, (progress - 0.74) / 0.16))) });
      };

      measure();
      draw(0);
      gsap.to(state, {
        p: 1,
        ease: "none",
        onUpdate: () => draw(state.p),
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.35,
          onRefresh: () => {
            measure();
            draw(state.p);
          },
        },
      });

      const intro = shouldPlayIntro() ? playIntro() : null;

      // Judul naik baris demi baris dari balik garis, sekali saat halaman dibuka.
      SplitText.create(part("title"), {
        type: "lines",
        mask: "lines",
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, { yPercent: 105, duration: 1.2, ease: "expo.out", stagger: 0.1, delay: intro ? TITLE_DELAY : 0.1 }),
      });

      // Kedalaman: ruang di balik lengkung bergeser halus mengikuti kursor.
      const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      const hallX = gsap.quickTo(hall, "x", { duration: 0.9, ease: "power3" });
      const hallY = gsap.quickTo(hall, "y", { duration: 0.9, ease: "power3" });
      const look = (e: PointerEvent) => {
        hallX((0.5 - e.clientX / window.innerWidth) * 26);
        hallY((0.5 - e.clientY / window.innerHeight) * 16);
      };
      if (canHover) stage.addEventListener("pointermove", look);

      return () => {
        intro?.remove();
        stage.removeEventListener("pointermove", look);
        bar.removeEventListener("focusin", showBar);
        delete section.dataset.live;
        inside.style.clipPath = "";
        scene.style.transformOrigin = "";
        ring.removeAttribute("d");
      };
    }, section);
    return () => mm.revert();
  }, [root]);
}
