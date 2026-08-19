import { forwardRef, useRef } from "react";
import { ArrowIcon } from "./icons.jsx";
import { useHoverSpring } from "../../hooks/useHoverSpring.js";
import { applyToRef } from "../../lib/transform.js";
import "./ui.css";

/** Pill button whose arrow nudges right on hover/focus. */
const Pill = forwardRef(function Pill({ children, variant = "light", className = "", ...rest }, ref) {
  const localRef = useRef(null);
  const buttonRef = ref ?? localRef;
  const iconRef = useRef(null);

  useHoverSpring(buttonRef, { x: 0 }, { x: 5 }, { tension: 320, friction: 20 }, applyToRef(iconRef));

  return (
    <button type="button" ref={buttonRef} className={`pill ${variant} ${className}`.trim()} {...rest}>
      {children}
      <ArrowIcon ref={iconRef} />
    </button>
  );
});

export default Pill;
