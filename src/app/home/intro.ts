import gsap from "gsap";
import { archPath, coverArch, growArch } from "./arch";

const KEY = "mjs-pembuka";
const SVG = "http://www.w3.org/2000/svg";

/** Pembuka hanya sekali per kunjungan, dan tidak bila halaman dibuka di tengah guliran. */
export function shouldPlayIntro(): boolean {
  try {
    return window.scrollY < 10 && !sessionStorage.getItem(KEY);
  } catch {
    return false;
  }
}

/**
 * Tirai hijau karpet: garis lengkung emas tergambar, lalu lengkungnya membuka ke fasad.
 * Tirai tidak menangkap klik, jadi halaman tetap bisa dipakai selama animasi.
 */
export function playIntro(): { timeline: gsap.core.Timeline; remove: () => void } {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const size = Math.min(150, w * 0.34);
  const seed = { cx: w / 2, top: h / 2 - size * 0.7, width: size, height: size * 1.4 };
  const full = coverArch(w, h);

  const svg = document.createElementNS(SVG, "svg");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("class", "calm-intro");
  const veil = document.createElementNS(SVG, "path");
  veil.setAttribute("fill-rule", "evenodd");
  const line = document.createElementNS(SVG, "path");
  line.setAttribute("d", archPath(seed));
  line.setAttribute("pathLength", "1");
  svg.append(veil, line);
  document.body.append(svg);

  const page = `M0 0H${w}V${h}H0Z`;
  veil.setAttribute("d", page);
  const state = { p: 0 };
  const remove = () => svg.remove();
  const timeline = gsap
    .timeline({
      onComplete: () => {
        try {
          sessionStorage.setItem(KEY, "1");
        } catch {
          /* penyimpanan diblokir: pembuka diputar lagi lain kali */
        }
        remove();
      },
    })
    .fromTo(line, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.75, ease: "power2.inOut" })
    .addLabel("buka", ">-0.05")
    .to(
      state,
      {
        p: 1,
        duration: 1.15,
        ease: "power3.inOut",
        onUpdate: () => {
          const arch = archPath(growArch(seed, full, state.p));
          veil.setAttribute("d", page + arch);
          line.setAttribute("d", arch);
        },
      },
      "buka"
    );
  return { timeline, remove };
}
