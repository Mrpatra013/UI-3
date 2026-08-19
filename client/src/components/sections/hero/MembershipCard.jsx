import { useRef } from "react";
import { useInViewSpring } from "../../../hooks/useInViewSpring.js";

/** Member count card in the hero cluster. */
export default function MembershipCard({ value, caption, dotColors = [], image }) {
  const cardRef = useRef(null);
  useInViewSpring(
    cardRef,
    { opacity: 0, y: 28 },
    { opacity: 1, y: 0 },
    { tension: 200, friction: 26 },
    { delay: 780, gateReady: true }
  );

  return (
    <article className="membership glass inview" ref={cardRef} aria-label="Membership">
      <div className="mem-left">
        <p className="mem-value">{value}</p>
        <div className="mem-dots" aria-hidden="true">
          {dotColors.map((color) => (
            <span key={color} style={{ background: color }} />
          ))}
        </div>
        <p className="mem-caption">{caption}</p>
      </div>
      <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
    </article>
  );
}
