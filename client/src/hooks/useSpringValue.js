import { useLayoutEffect, useRef } from "react";
import { createSpring } from "../lib/spring.js";
import { registerSpring } from "../lib/frameLoop.js";

/**
 * Create a spring that lives for the lifetime of the component and is stepped by
 * the shared frame loop. `apply` may be re-created on every render — the latest
 * one is always used.
 */
export function useSpringValue(initial, config, apply) {
  const applyRef = useRef(apply);
  applyRef.current = apply;

  const springRef = useRef(null);
  if (!springRef.current) {
    springRef.current = createSpring(initial, config, (state) => applyRef.current?.(state));
  }

  useLayoutEffect(() => {
    // The node exists now; paint the initial state before the first frame.
    applyRef.current?.(springRef.current.state);
    return registerSpring(springRef.current);
  }, []);

  return springRef.current;
}
