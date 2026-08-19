import { useEffect, useRef } from "react";
import { useSpringValue } from "./useSpringValue.js";
import { isMobile } from "../lib/env.js";

/**
 * Spring between `from` and `to` on pointer/focus of `triggerRef`.
 * No-ops on touch widths, where hover states only ever get stuck.
 */
export function useHoverSpring(triggerRef, from, to, config, apply) {
  const spring = useSpringValue(from, config, apply);

  const statesRef = useRef({ from, to });
  statesRef.current = { from, to };

  useEffect(() => {
    const el = triggerRef.current;
    if (!el || isMobile()) return;

    const enter = () => spring.set(statesRef.current.to);
    const leave = () => spring.set(statesRef.current.from);

    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("focusin", enter);
    el.addEventListener("focusout", leave);

    return () => {
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("focusin", enter);
      el.removeEventListener("focusout", leave);
    };
  }, [triggerRef, spring]);

  return spring;
}
