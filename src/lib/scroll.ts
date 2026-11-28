import type Lenis from "lenis";

let instance: Lenis | null = null;

export function registerLenis(lenis: Lenis | null): void {
  instance = lenis;
}

/** Scrolls to the top of the page, through Lenis when it is active. */
export function scrollToTop(immediate = false): void {
  if (instance) {
    instance.scrollTo(0, { immediate });
    return;
  }

  window.scrollTo({ top: 0, behavior: immediate ? "auto" : "smooth" });
}

/** Stops or resumes page scrolling, e.g. while the mobile menu is open. */
export function lockScroll(locked: boolean): void {
  if (instance) {
    if (locked) instance.stop();
    else instance.start();
  }

  document.documentElement.style.overflow = locked ? "hidden" : "";
}
