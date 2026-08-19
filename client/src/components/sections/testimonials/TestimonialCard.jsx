import { useEffect, useRef } from "react";
import { useSpringValue } from "../../../hooks/useSpringValue.js";
import { useHoverSpring } from "../../../hooks/useHoverSpring.js";
import { useInView } from "../../../hooks/useInView.js";
import { registerFrameCallback } from "../../../lib/frameLoop.js";

/**
 * Two springs drive this card — the entrance rise and the hover lift — so a
 * single frame callback composes both into one transform instead of letting
 * them overwrite each other.
 */
export default function TestimonialCard({ testimonial, index }) {
  const cardRef = useRef(null);

  const entrance = useSpringValue({ opacity: 0, y: 40 }, { tension: 180, friction: 26 }, (state) => {
    if (cardRef.current) cardRef.current.style.opacity = String(state.opacity);
  });
  const lift = useHoverSpring(cardRef, { y: 0 }, { y: -8 }, { tension: 300, friction: 22 }, () => {});

  const inView = useInView(cardRef);
  useEffect(() => {
    if (!inView) return;
    const timer = setTimeout(() => entrance.set({ opacity: 1, y: 0 }), index * 120);
    return () => clearTimeout(timer);
  }, [inView, index, entrance]);

  useEffect(
    () =>
      registerFrameCallback(() => {
        const el = cardRef.current;
        if (!el) return;
        el.style.transform = `translate3d(0, ${(entrance.state.y ?? 0) + lift.state.y}px, 0)`;
      }),
    [entrance, lift]
  );

  return (
    <li>
      <figure className="test-card inview" ref={cardRef}>
        <div>
          <span className="test-quote" aria-hidden="true">
            &ldquo;
          </span>
          <blockquote>{testimonial.quote}</blockquote>
        </div>
        <figcaption>
          <b>{testimonial.name}</b>
          <span>{testimonial.role}</span>
        </figcaption>
      </figure>
    </li>
  );
}
