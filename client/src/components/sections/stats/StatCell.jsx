import { useRef } from "react";
import { useInViewSpring } from "../../../hooks/useInViewSpring.js";

/** One number in the stats grid. */
export default function StatCell({ stat, index }) {
  const cellRef = useRef(null);
  useInViewSpring(cellRef, { opacity: 0, y: 30 }, { opacity: 1, y: 0 }, { tension: 180, friction: 24 }, {
    delay: index * 110,
  });

  return (
    <div className="stat-cell inview" ref={cellRef}>
      <dt className="sr-only">{stat.label}</dt>
      <dd>
        <span className="stat-val">{stat.value}</span>
        <span className="stat-lab">{stat.label}</span>
      </dd>
    </div>
  );
}
