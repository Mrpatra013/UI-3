import { useRef } from "react";
import CourtCard from "./CourtCard.jsx";
import SplitText from "../../common/SplitText.jsx";
import { useInViewSpring } from "../../../hooks/useInViewSpring.js";
import { useRevealOnView } from "../../../hooks/useReveal.js";
import { EASE } from "../../../lib/easing.js";
import "./Facilities.css";

/** Courts showcase — intro column plus two staggered tiles. */
export default function Facilities({ facilities }) {
  const iconRef = useRef(null);
  const titleRef = useRef(null);
  const bodyRef = useRef(null);

  useInViewSpring(iconRef, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1 }, { tension: 240, friction: 20 });
  useRevealOnView(titleRef, { stagger: 120, duration: 950, easing: EASE.easeOutExpo });
  useRevealOnView(bodyRef, {
    stagger: 28,
    baseDelay: 250,
    duration: 700,
    easing: EASE.easeOutQuart,
    fromY: "18px",
  });

  return (
    <section className="facilities" id="facilities" aria-labelledby="facilities-title">
      <div className="fac-grid">
        <div className="fac-intro">
          <img
            className="fac-icon inview"
            ref={iconRef}
            src={facilities.icon.src}
            alt={facilities.icon.alt}
            loading="lazy"
            decoding="async"
          />
          <SplitText
            as="h2"
            id="facilities-title"
            className="section-h2 fac-title"
            mode="lines"
            lines={facilities.title}
            ref={titleRef}
          />
          <SplitText as="p" className="fac-body" mode="fade" text={facilities.body} ref={bodyRef} />
        </div>

        <div className="fac-cards">
          {facilities.courts.map((court, i) => (
            <CourtCard key={court.name} court={court} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
