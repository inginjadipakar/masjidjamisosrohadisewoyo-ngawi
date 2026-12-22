/*
 * Lengkung fasad Masjid Jami Sosrohadisewoyo: runcing di atas, melebar sampai lantai.
 * Satu bentuk ini dipakai untuk pintu masuk hero dan jendela foto tiga pilar.
 */
export interface ArchBox {
  /** Sumbu tengah lengkung. */
  cx: number;
  top: number;
  width: number;
  height: number;
}

const r = (n: number) => Math.round(n * 100) / 100;

/** Path SVG/CSS lengkung di dalam kotak yang diberikan. */
export function archPath({ cx, top, width, height }: ArchBox): string {
  const x = (f: number) => r(cx + (f - 0.5) * width);
  const y = (f: number) => r(top + f * height);
  return (
    `M${x(0.5)} ${y(0)}C${x(0.72)} ${y(0.14)} ${x(1)} ${y(0.42)} ${x(1)} ${y(1)}` +
    `L${x(0)} ${y(1)}C${x(0)} ${y(0.42)} ${x(0.28)} ${y(0.14)} ${x(0.5)} ${y(0)}Z`
  );
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * Lengkung yang membesar dari `from` sampai `to`. Lebarnya tumbuh eksponensial supaya
 * terasa seperti berjalan mendekat dengan kecepatan tetap, tidak menyentak di akhir.
 */
export function growArch(from: ArchBox, to: ArchBox, progress: number): ArchBox {
  const p = Math.min(1, Math.max(0, progress));
  const width = from.width * Math.pow(to.width / from.width, p);
  const t = (width - from.width) / (to.width - from.width);
  const top = lerp(from.top, to.top, t);
  // Kaki lengkung turun lebih dulu, supaya terlihat berdiri di tanah dan tidak melayang.
  const bottom = lerp(from.top + from.height, to.top + to.height, Math.sqrt(t));
  return { cx: lerp(from.cx, to.cx, t), top, width, height: bottom - top };
}

/** Lengkung yang cukup besar untuk menutup seluruh bidang w × h, sudut atas termasuk. */
export function coverArch(w: number, h: number): ArchBox {
  return { cx: w / 2, top: -2 * h, width: 2.3 * w, height: 3.2 * h };
}

/** Letak satu titik foto (piksel asli) setelah foto dipasang object-fit: cover. */
export function coverFit(box: { width: number; height: number }, photo: { width: number; height: number }, focusX: number, focusY: number) {
  const scale = Math.max(box.width / photo.width, box.height / photo.height);
  return { scale, x: (box.width - photo.width * scale) * focusX + 0, y: (box.height - photo.height * scale) * focusY + 0 };
}
