import { useEffect, useRef, useState } from "react";
import GhostWord from "./GhostWord.jsx";
import ArrowButton from "../../common/ArrowButton.jsx";
import Dots from "../../common/Dots.jsx";
import { useInView } from "../../../hooks/useInView.js";
import { useInViewSpring } from "../../../hooks/useInViewSpring.js";
import { useSpringValue } from "../../../hooks/useSpringValue.js";
import { applyOpacityToRef } from "../../../lib/transform.js";
import { getRevealNodes, playReveal } from "../../../lib/reveal.js";
import { EASE } from "../../../lib/easing.js";
import "./Trust.css";

/** Per-word horizontal drift for the four headline words. */
const GHOST_DRIFT = [
  [-3, 3],
  [3, -3],
  [-2, 4],
  [4, -3],
];

const REVEAL = { stagger: 120, duration: 700, easing: EASE.easeOutExpo };

/** Ghost headline behind a rotating coach card. */
export default function Trust({ trust }) {
  const { badge, card, slides } = trust;

  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const badgeRef = useRef(null);
  const cardRef = useRef(null);
  const coachRef = useRef(null);
  const coachImgRef = useRef(null);

  const [index, setIndex] = useState(0);
  const slide = slides[index];

  useInViewSpring(badgeRef, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1 }, { tension: 220, friction: 22 });
  useInViewSpring(cardRef, { opacity: 0, y: 24 }, { opacity: 1, y: 0 }, { tension: 200, friction: 26 }, { delay: 120 });
  useInViewSpring(
    coachRef,
    { opacity: 0, y: 60, scale: 0.92 },
    { opacity: 1, y: 0, scale: 1 },
    { tension: 170, friction: 26 }
  );

  // Headline replays its mask reveal on first sight and on every slide change.
  const titleInView = useInView(titleRef, { threshold: 0.15, rootMargin: "0px" });
  useEffect(() => {
    if (!titleInView) return;
    playReveal(getRevealNodes(titleRef.current), REVEAL);
  }, [titleInView, index]);

  // Coach portrait crossfades between slides.
  const coachFade = useSpringValue({ opacity: 1 }, { tension: 260, friction: 26 }, applyOpacityToRef(coachImgRef));
  const isFirstSlide = useRef(true);
  useEffect(() => {
    if (isFirstSlide.current) {
      isFirstSlide.current = false;
      return;
    }
    coachFade.jump({ opacity: 0 });
    coachFade.set({ opacity: 1 });
  }, [index, coachFade]);

  const go = (next) => setIndex((next + slides.length) % slides.length);

  return (
    <section className="trust" id="trust" aria-labelledby="trust-title" ref={sectionRef}>
      <div className="trust-top">
        <div className="pct-badge inview" ref={badgeRef}>
          <div>
            <b>{badge.value}</b>
            <small>{badge.label}</small>
          </div>
        </div>

        <article className="badge-card inview" ref={cardRef}>
          <div className="badge-chip">{card.chip}</div>
          <div>
            <h3>{card.title}</h3>
            <p>{card.body}</p>
          </div>
        </article>
      </div>

      <h2 className="trust-title" id="trust-title" ref={titleRef}>
        <span className="ghost-row">
          <GhostWord word={slide.headline[0]} drift={GHOST_DRIFT[0]} sectionRef={sectionRef} />
          <GhostWord word={slide.headline[1]} drift={GHOST_DRIFT[1]} sectionRef={sectionRef} />
        </span>
        <span className="ghost-row">
          <GhostWord word={slide.headline[2]} drift={GHOST_DRIFT[2]} sectionRef={sectionRef} ink />
          <GhostWord word={slide.headline[3]} drift={GHOST_DRIFT[3]} sectionRef={sectionRef} />
        </span>
      </h2>

      <div className="coach-slot">
        <div className="coach-in inview" ref={coachRef}>
          <figure className="coach-fig">
            <img ref={coachImgRef} src={slide.image.src} alt={slide.image.alt} loading="lazy" decoding="async" />
            <figcaption className="glass-cap">
              <b>{slide.name}</b>
              <span>{slide.role}</span>
            </figcaption>
          </figure>
        </div>
      </div>

      <div className="trust-controls">
        <ArrowButton direction="prev" variant="outline" aria-label="Previous coach" onClick={() => go(index - 1)} />
        <Dots count={slides.length} active={index} onPick={go} tone="dark" label="Coach slides" />
        <ArrowButton direction="next" variant="solid" aria-label="Next coach" onClick={() => go(index + 1)} />
      </div>
    </section>
  );
}
