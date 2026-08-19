import { useRef } from "react";
import { useInViewSpring } from "../../../hooks/useInViewSpring.js";
import { useHoverSpring } from "../../../hooks/useHoverSpring.js";
import { applyToRef } from "../../../lib/transform.js";

/** Court tile: rises into view, image scales gently on hover. */
export default function CourtCard({ court, index }) {
  const figureRef = useRef(null);
  const tileRef = useRef(null);
  const imageRef = useRef(null);

  useInViewSpring(figureRef, { opacity: 0, y: 48 }, { opacity: 1, y: 0 }, { tension: 180, friction: 26 }, {
    delay: index * 140,
  });
  useHoverSpring(tileRef, { scale: 1 }, { scale: 1.03 }, { tension: 300, friction: 22 }, applyToRef(imageRef));

  return (
    <figure className="fac-card inview" ref={figureRef}>
      <div className="fac-tile" ref={tileRef}>
        <img ref={imageRef} src={court.image.src} alt={court.image.alt} loading="lazy" decoding="async" />
        <figcaption className={`glass-cap cap-${court.tone}`}>
          <b>{court.name}</b>
          <p>{court.description}</p>
        </figcaption>
      </div>
    </figure>
  );
}
