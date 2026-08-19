import { useRef } from "react";
import { useParallax } from "../../../hooks/useParallax.js";

/**
 * One oversized word of the trust headline. Each word drifts horizontally at its
 * own rate as the section crosses the viewport.
 */
export default function GhostWord({ word, drift, sectionRef, ink = false }) {
  const wrapRef = useRef(null);
  useParallax(wrapRef, sectionRef, drift[0], drift[1], "x");

  return (
    <span className={`gw-wrap${ink ? " gw-ink" : ""}`} ref={wrapRef}>
      <span className="clip">
        <i>{word}</i>
      </span>
    </span>
  );
}
