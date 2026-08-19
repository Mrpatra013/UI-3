import { useRef } from "react";
import { ArrowIcon } from "../../common/icons.jsx";
import { useInViewSpring } from "../../../hooks/useInViewSpring.js";
import { useHoverSpring } from "../../../hooks/useHoverSpring.js";
import { applyToRef } from "../../../lib/transform.js";

/** One program in the list: staggered entrance, arrow slides in on hover. */
export default function ProgramRow({ program, index }) {
  const rowRef = useRef(null);
  const linkRef = useRef(null);
  const arrowRef = useRef(null);

  useInViewSpring(rowRef, { opacity: 0, y: 26 }, { opacity: 1, y: 0 }, { tension: 190, friction: 26 }, {
    delay: index * 90,
  });
  useHoverSpring(
    linkRef,
    { x: 0, opacity: 0.55 },
    { x: 8, opacity: 1 },
    { tension: 300, friction: 20 },
    applyToRef(arrowRef)
  );

  return (
    <li>
      <a href={program.href} ref={linkRef}>
        <div className="prog-row inview" ref={rowRef}>
          <span className="prog-idx">{program.index}</span>
          <span className="prog-body">
            <span className="prog-name">{program.name}</span>
            <span className="prog-desc">{program.description}</span>
          </span>
          <span className="prog-arrow" ref={arrowRef}>
            <ArrowIcon />
          </span>
        </div>
      </a>
    </li>
  );
}
