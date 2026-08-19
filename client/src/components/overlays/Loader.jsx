import { useCallback, useEffect, useRef, useState } from "react";
import { BrandMark } from "../common/icons.jsx";
import { useSpringValue } from "../../hooks/useSpringValue.js";
import { useUI, useScrollLock } from "../../context/UIContext.jsx";
import { applyToRef } from "../../lib/transform.js";
import { EASE } from "../../lib/easing.js";
import { REDUCED } from "../../lib/env.js";
import "./Loader.css";

const MIN_VISIBLE_MS = REDUCED ? 200 : 1400;
const MAX_VISIBLE_MS = 2600;
const EXIT_MS = REDUCED ? 0 : 850;

/**
 * Holds the page until window load has settled, then slides away and flips the
 * shared `ready` flag that gates the hero entrance animations. A hard cap
 * guarantees it never traps the page.
 */
export default function Loader({ brand }) {
  const { setReady } = useUI();
  const [phase, setPhase] = useState("visible");

  const loaderRef = useRef(null);
  const markRef = useRef(null);
  const fillRef = useRef(null);
  const mountedAt = useRef(performance.now());

  useScrollLock(phase === "visible");

  const markSpring = useSpringValue({ opacity: 0, y: 16 }, { tension: 200, friction: 22 }, applyToRef(markRef));

  useEffect(() => {
    markSpring.set({ opacity: 1, y: 0 });

    const fill = fillRef.current;
    if (fill) {
      const duration = Math.max(0, MIN_VISIBLE_MS - 120);
      fill.style.transition = `transform ${duration}ms ${EASE.easeInOutCubic} 120ms`;
      fill.style.transform = "scaleX(1)";
    }
  }, [markSpring]);

  const finish = useCallback(() => setPhase((current) => (current === "visible" ? "exiting" : current)), []);

  // Hard cap, measured from mount.
  useEffect(() => {
    const timer = setTimeout(finish, MAX_VISIBLE_MS);
    return () => clearTimeout(timer);
  }, [finish]);

  // Normal path: window load, but never shorter than the minimum.
  useEffect(() => {
    if (phase !== "visible") return;

    let minTimer;
    const startCountdown = () => {
      const elapsed = performance.now() - mountedAt.current;
      minTimer = setTimeout(finish, Math.max(0, MIN_VISIBLE_MS - elapsed));
    };

    if (document.readyState === "complete") startCountdown();
    else window.addEventListener("load", startCountdown, { once: true });

    return () => {
      clearTimeout(minTimer);
      window.removeEventListener("load", startCountdown);
    };
  }, [phase, finish]);

  // Exit: hand over to the page, slide up, unmount.
  useEffect(() => {
    if (phase !== "exiting") return;
    setReady(true);

    const el = loaderRef.current;
    if (el) {
      el.style.transition = `transform ${EXIT_MS}ms ${EASE.easeInOutCubic}`;
      el.style.transform = "translateY(-105%)";
    }

    const timer = setTimeout(() => setPhase("gone"), EXIT_MS);
    return () => clearTimeout(timer);
  }, [phase, setReady]);

  if (phase === "gone") return null;

  return (
    <div className="loader" ref={loaderRef} aria-hidden="true">
      <div className="loader-mark" ref={markRef}>
        <BrandMark />
        <span>{brand}</span>
      </div>
      <div className="loader-track">
        <div className="loader-fill" ref={fillRef} />
      </div>
    </div>
  );
}
