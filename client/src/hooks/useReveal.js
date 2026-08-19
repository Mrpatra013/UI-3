import { useEffect, useRef } from "react";
import { getRevealNodes, playReveal } from "../lib/reveal.js";
import { useInView } from "./useInView.js";
import { useReady } from "../context/UIContext.jsx";

/** Play the mask reveal on a <SplitText /> container once it scrolls into view. */
export function useRevealOnView(ref, options = {}, { threshold = 0.2 } = {}) {
  const inView = useInView(ref, { threshold, rootMargin: "0px" });
  const optionsRef = useRef(options);
  optionsRef.current = options;

  useEffect(() => {
    if (!inView) return;
    playReveal(getRevealNodes(ref.current), optionsRef.current);
  }, [inView, ref]);

  return inView;
}

/** Play the mask reveal as soon as the loader hands over (above-the-fold copy). */
export function useRevealOnReady(ref, options = {}) {
  const ready = useReady();
  const optionsRef = useRef(options);
  optionsRef.current = options;

  useEffect(() => {
    if (!ready) return;
    playReveal(getRevealNodes(ref.current), optionsRef.current);
  }, [ready, ref]);
}
