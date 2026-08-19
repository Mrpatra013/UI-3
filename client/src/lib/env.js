/** Motion + viewport environment checks shared by every animation hook. */
export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const REDUCED = prefersReducedMotion();

export const isMobile = () =>
  typeof window !== "undefined" && window.matchMedia("(max-width: 768px)").matches;
