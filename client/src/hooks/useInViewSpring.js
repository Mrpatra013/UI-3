import { useEffect, useRef } from "react";
import { useSpringValue } from "./useSpringValue.js";
import { useInView } from "./useInView.js";
import { useReady } from "../context/UIContext.jsx";
import { applyToRef } from "../lib/transform.js";

/**
 * Spring an element from `from` to `to` the first time it scrolls into view.
 * `gateReady` holds the animation until the loader has finished (hero cluster).
 */
export function useInViewSpring(ref, from, to, config, options = {}) {
  const { delay = 0, gateReady = false, threshold = 0.15, rootMargin = "0px 0px -5% 0px" } = options;

  const spring = useSpringValue(from, config, applyToRef(ref));
  const inView = useInView(ref, { threshold, rootMargin });
  const ready = useReady();

  const toRef = useRef(to);
  toRef.current = to;

  useEffect(() => {
    if (!inView) return;
    if (gateReady && !ready) return;
    const timer = setTimeout(() => spring.set(toRef.current), delay);
    return () => clearTimeout(timer);
  }, [inView, ready, gateReady, delay, spring]);

  return spring;
}
