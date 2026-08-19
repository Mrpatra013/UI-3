import { useRef } from "react";
import TestimonialCard from "./TestimonialCard.jsx";
import Eyebrow from "../../common/Eyebrow.jsx";
import SplitText from "../../common/SplitText.jsx";
import { useRevealOnView } from "../../../hooks/useReveal.js";
import { EASE } from "../../../lib/easing.js";
import "./Testimonials.css";

/** Member quotes. */
export default function Testimonials({ testimonials }) {
  const titleRef = useRef(null);
  useRevealOnView(titleRef, { stagger: 120, duration: 950, easing: EASE.easeOutExpo });

  return (
    <section className="tests" id="testimonials" aria-labelledby="testimonials-title">
      <Eyebrow tone="dark">{testimonials.eyebrow}</Eyebrow>
      <SplitText
        as="h2"
        id="testimonials-title"
        className="section-h2"
        mode="lines"
        lines={testimonials.title}
        ref={titleRef}
      />
      <ul className="test-grid">
        {testimonials.items.map((testimonial, i) => (
          <TestimonialCard key={testimonial.name} testimonial={testimonial} index={i} />
        ))}
      </ul>
    </section>
  );
}
