import "@testing-library/jest-dom/vitest";

// jsdom tidak punya API berikut; dibuat minimal supaya komponen bisa dirender.
if (!window.matchMedia) {
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });
}
if (!("IntersectionObserver" in window)) {
  class IO {
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return [];
    }
  }
  Object.defineProperty(window, "IntersectionObserver", { configurable: true, writable: true, value: IO });
}
if (!Element.prototype.scrollIntoView) {
  Element.prototype.scrollIntoView = function () {};
}

// Ticker GSAP memakai requestAnimationFrame; hentikan sebelum jsdom dibongkar
// supaya tidak ada panggilan rAF setelah lingkungan tes hilang.
import gsap from "gsap";
afterAll(() => {
  gsap.ticker.sleep();
  // ScrollTrigger punya timer sendiri (setInterval) bila komponen yang dites memakainya.
  (gsap.core as any).globals().ScrollTrigger?.disable();
});
