import { useRef } from "react";
import type { ReactNode } from "react";
import { useCalmReveal } from "./motion";

/** Bidang krem beranda; elemen [data-reveal] di dalamnya muncul pelan saat digulir. */
export function HomeFrame({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  useCalmReveal(scope);
  return (
    <div ref={scope} className="mjs-calm calm-frame">
      {children}
    </div>
  );
}
