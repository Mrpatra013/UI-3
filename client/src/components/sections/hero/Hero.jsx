import { useRef } from "react";
import SiteHeader from "../../layout/SiteHeader.jsx";
import SplitText from "../../common/SplitText.jsx";
import CollectionSlider from "./CollectionSlider.jsx";
import MembershipCard from "./MembershipCard.jsx";
import { useParallax } from "../../../hooks/useParallax.js";
import { useHeroFit } from "../../../hooks/useHeroFit.js";
import { useRevealOnReady } from "../../../hooks/useReveal.js";
import { EASE } from "../../../lib/easing.js";
import "./Hero.css";

/** Full-height hero: parallax plate, masked headline, and the stats cluster. */
export default function Hero({ hero, header, collections }) {
  const sectionRef = useRef(null);
  const plateRef = useRef(null);
  const titleRef = useRef(null);
  const taglineRef = useRef(null);

  useParallax(plateRef, sectionRef, 0, 12, "y");
  useHeroFit(titleRef, [hero.title]);
  useRevealOnReady(titleRef, { stagger: 140, duration: 1100, easing: EASE.easeOutExpo });
  useRevealOnReady(taglineRef, { baseDelay: 350, stagger: 110, duration: 900, easing: EASE.easeOutExpo });

  return (
    <section className="hero" ref={sectionRef}>
      <div className="hero-bg">
        <div className="hero-plate" ref={plateRef}>
          <img
            src={hero.image.src}
            alt={hero.image.alt}
            fetchPriority="high"
            loading="eager"
            decoding="async"
          />
        </div>
        <div className="hero-veil" />
      </div>

      <SiteHeader brand={header.brand} nav={header.nav} cta={header.cta} />

      <div className="hero-title-wrap">
        <SplitText as="h1" id="hero-title" className="hero-title" text={hero.title} ref={titleRef} />
      </div>

      <div className="hero-bottom">
        <SplitText as="p" className="hero-tagline" mode="lines" lines={hero.tagline} ref={taglineRef} />
        <div className="hero-cluster">
          <CollectionSlider items={collections} />
          <MembershipCard {...hero.membership} />
        </div>
      </div>
    </section>
  );
}
