import gsap from "gsap";
import { archPath, coverArch, growArch } from "./arch";

const KEY = "mjs-pembuka";
const SVG = "http://www.w3.org/2000/svg";

/** Logo navbar (520 × 240). Ikon lentera ada di kiri; sisanya garis pemisah dan nama masjid. */
const LOGO = { src: "/media/image/logo-navbar-dark.png", width: 520, height: 240, iconWidth: 152, iconCx: 73.5 };
/** Batas antara lafaz (api) dan puncak rangka lentera. */
const FLAME_BOTTOM = 86;

/** Garis tengah rangka lentera pada piksel logo, dengan waktu cahaya melewatinya. */
const FRAME = [
  { d: "M73.5 88L11 168L25 221L39 229.5H73.5", at: 0, duration: 0.85 },
  { d: "M73.5 88L136 168L123 221L108 229.5H73.5", at: 0, duration: 0.85 },
  { d: "M11 168L39 194V229", at: 0.4, duration: 0.5 },
  { d: "M136 168L109 194V229", at: 0.4, duration: 0.5 },
  { d: "M39 194H73.5", at: 0.6, duration: 0.35 },
  { d: "M109 194H73.5", at: 0.6, duration: 0.35 },
  // Terakhir, cahaya naik lewat tiang tengah dan menyalakan api.
  { d: "M73.5 194V88", at: 0.9, duration: 0.4 },
];

/** Panjang semu tiap garis. GSAP membulatkan strokeDashoffset ke piksel utuh, jadi skala 0–1 akan melompat. */
const LEN = 1000;

/** Detik sejak pembuka mulai. */
const IGNITE = 1.25;
const FLY = 2.05;
const OPEN = 2.2;
/** Judul hero naik saat tirai sudah cukup terbuka. */
export const TITLE_DELAY = 2.75;

/** Pembuka hanya sekali per kunjungan, dan tidak bila halaman dibuka di tengah guliran. */
export function shouldPlayIntro(): boolean {
  try {
    return window.scrollY < 10 && !sessionStorage.getItem(KEY);
  } catch {
    return false;
  }
}

function el(parent: Element, tag: string, attrs: Record<string, string | number>): SVGElement {
  const node = document.createElementNS(SVG, tag);
  for (const [name, value] of Object.entries(attrs)) node.setAttribute(name, String(value));
  parent.append(node);
  return node;
}

/**
 * Tirai hijau karpet: cahaya menyusuri rangka lentera pada logo, apinya menyala, lalu logo
 * bergeser ke tempatnya di navbar sementara tirai membuka lewat lengkung fasad.
 * Tirai tidak menangkap klik, jadi halaman tetap bisa dipakai selama animasi.
 */
export function playIntro(): { timeline: gsap.core.Timeline; remove: () => void } {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const seed = { cx: w / 2, top: h / 2 - 8, width: 10, height: 14 };
  const full = coverArch(w, h);

  const svg = document.createElementNS(SVG, "svg");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("class", "calm-intro");
  document.body.append(svg);

  const page = `M0 0H${w}V${h}H0Z`;
  const veil = el(svg, "path", { class: "calm-intro-veil", "fill-rule": "evenodd", d: page });
  const edge = el(svg, "path", { class: "calm-intro-edge" });

  const defs = el(svg, "defs", {});
  const halo = el(defs, "radialGradient", { id: "pembuka-halo" });
  el(halo, "stop", { offset: "0", "stop-color": "#ffd977", "stop-opacity": 0.6 });
  el(halo, "stop", { offset: "0.45", "stop-color": "#efb72f", "stop-opacity": 0.18 });
  el(halo, "stop", { offset: "1", "stop-color": "#efb72f", "stop-opacity": 0 });
  const blur = el(defs, "filter", { id: "pembuka-pendar", filterUnits: "userSpaceOnUse", x: -40, y: 40, width: 230, height: 240 });
  el(blur, "feGaussianBlur", { stdDeviation: 5 });

  // Rangka terlihat hanya di jalur yang sudah dilewati cahaya.
  const frameMask = el(defs, "mask", { id: "pembuka-rangka", maskUnits: "userSpaceOnUse", x: 0, y: 0, width: LOGO.iconWidth, height: LOGO.height });
  // Setelah semua garis dilewati, sudut-sudut rangka dilengkapi.
  const frameRest = el(frameMask, "rect", { x: 0, y: FLAME_BOTTOM - 2, width: LOGO.iconWidth, height: LOGO.height, fill: "#fff", opacity: 0 });
  const flameClip = el(defs, "clipPath", { id: "pembuka-api" });
  const flameRect = el(flameClip, "rect", { x: 0, y: FLAME_BOTTOM, width: LOGO.iconWidth, height: 0 });
  const nameClip = el(defs, "clipPath", { id: "pembuka-nama" });
  const nameRect = el(nameClip, "rect", { x: LOGO.iconWidth, y: 0, width: 0, height: LOGO.height });

  const logo = el(svg, "g", {});
  const glow = el(logo, "circle", { cx: 68, cy: 52, r: 120, fill: "url(#pembuka-halo)", opacity: 0 });
  const image = { href: LOGO.src, width: LOGO.width, height: LOGO.height };
  // Potongan dipasang di grup supaya koordinatnya tetap piksel logo.
  el(el(logo, "g", { mask: "url(#pembuka-rangka)" }), "image", image);
  const flame = el(logo, "g", { "clip-path": "url(#pembuka-api)" });
  el(flame, "image", image);
  el(el(logo, "g", { "clip-path": "url(#pembuka-nama)" }), "image", image);
  const lights = el(logo, "g", { class: "calm-intro-light" });

  // Diam di tengah layar, lalu mendarat tepat di atas logo navbar yang asli.
  const startScale = Math.min(210, h * 0.32) / LOGO.height;
  const from = { x: w / 2 - LOGO.iconCx * startScale, y: h / 2 - (LOGO.height / 2) * startScale, s: startScale };
  const brand = document.querySelector(".calm-nav-brand img")?.getBoundingClientRect();
  const to = brand?.height ? { x: brand.left, y: brand.top, s: brand.height / LOGO.height } : from;
  const at = { ...from };
  const place = () => logo.setAttribute("transform", `translate(${at.x} ${at.y}) scale(${at.s})`);
  place();

  const remove = () => {
    window.removeEventListener("resize", finish);
    svg.remove();
  };
  const timeline = gsap.timeline({
    onComplete: () => {
      try {
        sessionStorage.setItem(KEY, "1");
      } catch {
        /* penyimpanan diblokir: pembuka diputar lagi lain kali */
      }
      remove();
    },
  });
  // Ukuran layar berubah (misalnya HP diputar): letak yang dihitung tadi tidak berlaku lagi.
  const finish = () => timeline.progress(1);
  window.addEventListener("resize", finish);

  for (const { d, at: start, duration } of FRAME) {
    const reveal = el(frameMask, "path", { d, pathLength: LEN, fill: "none", stroke: "#fff", "stroke-width": 13, "stroke-linejoin": "round" });
    const ease = "sine.inOut";
    timeline.fromTo(reveal, { strokeDasharray: `${LEN} ${LEN * 2}`, strokeDashoffset: LEN }, { strokeDashoffset: 0, duration, ease }, start);
    for (const name of ["calm-intro-pendar", "calm-intro-inti"]) {
      const light = el(lights, "path", { class: name, d, pathLength: LEN });
      timeline.fromTo(light, { strokeDasharray: `${LEN * 0.2} ${LEN * 3}`, strokeDashoffset: LEN * 0.2 }, { strokeDashoffset: -LEN * 1.01, duration: duration * 1.15, ease }, start);
    }
  }

  timeline
    .to(frameRest, { opacity: 1, duration: 0.25 }, IGNITE - 0.1)
    .to(flameRect, { attr: { y: 0, height: FLAME_BOTTOM }, duration: 0.55, ease: "power2.out" }, IGNITE)
    .to(glow, { opacity: 1, duration: 0.4, ease: "power2.out" }, IGNITE)
    .to(glow, { opacity: 0.6, duration: 0.35, ease: "sine.inOut" }, IGNITE + 0.4)
    .to(at, { ...to, duration: 0.95, ease: "power3.inOut", onUpdate: place }, FLY)
    .to(glow, { opacity: 0, duration: 0.7 }, FLY + 0.2)
    .to(nameRect, { attr: { width: LOGO.width - LOGO.iconWidth }, duration: 0.5, ease: "power2.out" }, FLY + 0.45);

  const state = { p: 0 };
  timeline.to(
    state,
    {
      p: 1,
      duration: 1.2,
      ease: "power2.inOut",
      onUpdate: () => {
        const arch = archPath(growArch(seed, full, state.p));
        veil.setAttribute("d", page + arch);
        edge.setAttribute("d", arch);
      },
    },
    OPEN
  );
  return { timeline, remove };
}
