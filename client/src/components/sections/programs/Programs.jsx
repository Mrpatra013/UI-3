import { useRef } from "react";
import ProgramRow from "./ProgramRow.jsx";
import Eyebrow from "../../common/Eyebrow.jsx";
import SplitText from "../../common/SplitText.jsx";
import { useRevealOnView } from "../../../hooks/useReveal.js";
import { EASE } from "../../../lib/easing.js";
import "./Programs.css";

/** Training programs, listed as hoverable rows. */
export default function Programs({ programs }) {
  const titleRef = useRef(null);
  useRevealOnView(titleRef, { stagger: 120, duration: 950, easing: EASE.easeOutExpo });

  return (
    <section className="programs" id="programs" aria-labelledby="programs-title">
      <Eyebrow tone="dark">{programs.eyebrow}</Eyebrow>
      <SplitText
        as="h2"
        id="programs-title"
        className="section-h2"
        mode="lines"
        lines={programs.title}
        ref={titleRef}
      />
      <ul className="prog-list">
        {programs.items.map((program, i) => (
          <ProgramRow key={program.href} program={program} index={i} />
        ))}
      </ul>
    </section>
  );
}
