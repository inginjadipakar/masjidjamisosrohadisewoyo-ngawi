import { useRef } from "react";
import type { ReactNode } from "react";
import { archPath } from "./arch";
import { useCalmReveal } from "./motion";

/** Bidang krem beranda; elemen [data-reveal] di dalamnya muncul pelan saat digulir. */
export function HomeFrame({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  useCalmReveal(scope);
  return (
    <div ref={scope} className="mjs-calm calm-frame">
      {/* Lengkung fasad sebagai potongan foto; dipakai lewat kelas .calm-arch dan jendela pilar */}
      <svg aria-hidden width="0" height="0" className="absolute">
        <clipPath id="calm-lengkung" clipPathUnits="objectBoundingBox">
          <path d={archPath({ cx: 0.5, top: 0, width: 1, height: 1 })} />
        </clipPath>
      </svg>
      {children}
    </div>
  );
}
