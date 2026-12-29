"use client";

import { useEffect } from "react";
import type Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

let activeScroll: Lenis | undefined;

export function scrollToTop() {
  document.getElementById("main")?.focus({ preventScroll: true });
  if (activeScroll) activeScroll.scrollTo(0, { duration: 1.2 });
  else window.scrollTo({ top: 0 });
}

/**
 * Lenis smooth scroll synced with GSAP ScrollTrigger on one loop:
 * Lenis scroll events update ScrollTrigger, the GSAP ticker drives
 * Lenis (seconds converted to milliseconds), lag smoothing off so
 * scrubbed animations never jitter. Touch and reduced-motion
 * visitors use native scrolling and skip the download.
 */
export function SmoothScroll() {
  useEffect(() => {
    const native = window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)");
    let disposed = false;
    let rafTick: ((time: number) => void) | undefined;

    function teardown() {
      if (rafTick) gsap.ticker.remove(rafTick);
      rafTick = undefined;
      activeScroll?.destroy();
      activeScroll = undefined;
    }

    async function sync() {
      if (native.matches) {
        teardown();
        return;
      }
      const { default: Lenis } = await import("lenis");
      if (disposed || native.matches || activeScroll) return;
      const lenis = new Lenis({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
      });
      activeScroll = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      rafTick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(rafTick);
      gsap.ticker.lagSmoothing(0);
      ScrollTrigger.refresh();
    }

    void sync();
    native.addEventListener("change", sync);
    return () => {
      disposed = true;
      native.removeEventListener("change", sync);
      teardown();
    };
  }, []);

  return null;
}
