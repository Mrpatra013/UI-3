import { useEffect } from "react";

const FONT_BASE = 16;
const BASE_WIDTH = 1920;
const COEFFICIENT = 0.6666;

/**
 * Adaptive rem grid: above the design width the root font grows with the
 * viewport, below it the CSS vw breakpoints in reset.css take over.
 */
export function useRootFontSize() {
  useEffect(() => {
    const root = document.documentElement;

    const apply = () => {
      const reduction = ((BASE_WIDTH - window.innerWidth) / BASE_WIDTH) * 100 * COEFFICIENT;
      const size = FONT_BASE - (FONT_BASE * reduction) / 100;
      if (size > FONT_BASE) root.style.fontSize = `${size}px`;
      else root.style.removeProperty("font-size");
    };

    apply();
    window.addEventListener("resize", apply);
    return () => {
      window.removeEventListener("resize", apply);
      root.style.removeProperty("font-size");
    };
  }, []);
}
