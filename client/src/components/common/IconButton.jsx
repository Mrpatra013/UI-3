import { useRef } from "react";
import { useHoverSpring } from "../../hooks/useHoverSpring.js";
import { applyToRef } from "../../lib/transform.js";
import "./ui.css";

/** Round icon button whose glyph spins a quarter turn on hover/focus. */
export default function IconButton({ icon: Icon, tone = "on-navy", ...rest }) {
  const buttonRef = useRef(null);
  const iconRef = useRef(null);

  useHoverSpring(buttonRef, { rotate: 0 }, { rotate: 90 }, { tension: 300, friction: 18 }, applyToRef(iconRef));

  return (
    <button type="button" ref={buttonRef} className={`icon-btn ${tone}`} {...rest}>
      <Icon ref={iconRef} />
    </button>
  );
}
