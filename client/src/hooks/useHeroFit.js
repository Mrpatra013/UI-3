import { useEffect } from "react";

/**
 * The hero headline is nowrap at 12.5vw. `--hero-fit` scales it down only when
 * the line would otherwise bleed past the hero card's rounded edge.
 */
export function useHeroFit(ref, deps = []) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const fit = () => {
      el.style.setProperty("--hero-fit", "1");
      const boxes = el.querySelectorAll(".clip");
      if (!boxes.length) return;
      const first = boxes[0].getBoundingClientRect();
      const last = boxes[boxes.length - 1].getBoundingClientRect();
      const natural = last.right - first.left;
      const available = el.clientWidth;
      if (natural > available && available > 0) {
        el.style.setProperty("--hero-fit", String((available / natural) * 0.995));
      }
    };

    fit();
    window.addEventListener("resize", fit);
    if (document.fonts?.ready) document.fonts.ready.then(fit).catch(() => {});

    return () => window.removeEventListener("resize", fit);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
