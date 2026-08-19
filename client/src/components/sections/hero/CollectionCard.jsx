import { useEffect, useRef } from "react";
import { useSpringValue } from "../../../hooks/useSpringValue.js";
import { applyToRef } from "../../../lib/transform.js";

const VISIBLE = { opacity: 1, y: 0, scale: 1 };
const HIDDEN = { opacity: 0, y: 16, scale: 0.96 };
const EXIT_MS = 700;

/**
 * One card in the hero collection slider. It animates itself:
 * entering cards spring up into place, leaving cards fade out and then report
 * back so the parent can drop them from the tree.
 */
export default function CollectionCard({ item, leaving = false, instant = false, onExited }) {
  const cardRef = useRef(null);
  const spring = useSpringValue(leaving || instant ? VISIBLE : HIDDEN, { tension: 210, friction: 24 }, applyToRef(cardRef));

  useEffect(() => {
    if (leaving) {
      spring.set(HIDDEN);
      const timer = setTimeout(() => onExited?.(), EXIT_MS);
      return () => clearTimeout(timer);
    }
    if (!instant) spring.set(VISIBLE);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [leaving]);

  return (
    <article ref={cardRef} className={`coll-card glass${leaving ? " leaving" : ""}`} aria-hidden={leaving || undefined}>
      <img src={item.image.src} alt={item.image.alt} loading="lazy" decoding="async" />
      <div className="coll-meta">
        <p className="coll-brand">{item.brand}</p>
        <p className="coll-title">{item.title}</p>
        <a className="coll-cta" href={item.href}>
          {item.cta} &rarr;
        </a>
      </div>
    </article>
  );
}
