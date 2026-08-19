import { useEffect } from "react";
import { registerFrameCallback } from "../lib/frameLoop.js";
import { REDUCED } from "../lib/env.js";

/**
 * Map the reference element's viewport progress (0 → 1) onto `from` → `to`
 * percent, written to the target's transform once per frame.
 */
export function useParallax(targetRef, referenceRef, from, to, axis = "y") {
  useEffect(() => {
    if (REDUCED) return;
    const target = targetRef.current;
    const reference = referenceRef.current;
    if (!target || !reference) return;

    return registerFrameCallback(() => {
      const rect = reference.getBoundingClientRect();
      const vh = window.innerHeight;
      let progress = (vh - rect.top) / (vh + rect.height);
      progress = progress < 0 ? 0 : progress > 1 ? 1 : progress;
      const value = from + (to - from) * progress;
      target.style.transform =
        axis === "x" ? `translate3d(${value}%,0,0)` : `translate3d(0,${value}%,0)`;
    });
  }, [targetRef, referenceRef, from, to, axis]);
}
