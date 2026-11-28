import { useEffect } from "react";
import Lenis from "lenis";
import { registerLenis, scrollToTop } from "@/lib/scroll";
import { prefersReducedMotion } from "@/lib/utils";

/**
 * Lenis smooth scroll. It is skipped entirely for visitors who ask for less
 * motion, and native scrolling takes over.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.6,
    });

    registerLenis(lenis);

    let frame = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      registerLenis(null);
    };
  }, []);

  return null;
}

/** Resets the scroll position on every route change. */
export function RouteScrollReset({ pathname }: { pathname: string }) {
  useEffect(() => {
    scrollToTop(true);
  }, [pathname]);

  return null;
}
