import { useRef } from "react";
import type { ReactNode } from "react";
import { useCalmReveal, useInlayDraw } from "./motion";

/**
 * Serambi: dinding kapur diapit dua saka jati. Di dalam saka kiri ada inlay
 * kuningan yang tergambar mengikuti guliran seluruh beranda (signature motion).
 */
export function HomeFrame({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  const inlay = useRef<HTMLSpanElement>(null);
  useCalmReveal(scope);
  useInlayDraw(inlay, scope);
  return (
    <div ref={scope} className="mjs-calm calm-frame">
      <div aria-hidden className="calm-teak calm-saka calm-saka-left">
        <span ref={inlay} className="calm-saka-inlay" />
      </div>
      <div aria-hidden className="calm-teak calm-saka calm-saka-right" />
      <div className="calm-wall">{children}</div>
    </div>
  );
}
