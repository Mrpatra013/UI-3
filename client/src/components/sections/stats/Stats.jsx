import { useRef } from "react";
import StatCell from "./StatCell.jsx";
import Eyebrow from "../../common/Eyebrow.jsx";
import SplitText from "../../common/SplitText.jsx";
import { useRevealOnView } from "../../../hooks/useReveal.js";
import { EASE } from "../../../lib/easing.js";
import "./Stats.css";

/** Navy band of club numbers. */
export default function Stats({ stats }) {
  const titleRef = useRef(null);
  useRevealOnView(titleRef, { stagger: 120, duration: 950, easing: EASE.easeOutExpo });

  return (
    <section className="stats" aria-labelledby="stats-title">
      <Eyebrow tone="light">{stats.eyebrow}</Eyebrow>
      <SplitText
        as="h2"
        id="stats-title"
        className="section-h2"
        mode="lines"
        lines={stats.title}
        ref={titleRef}
      />
      <dl className="stat-grid">
        {stats.items.map((stat, i) => (
          <StatCell key={stat.label} stat={stat} index={i} />
        ))}
      </dl>
    </section>
  );
}
