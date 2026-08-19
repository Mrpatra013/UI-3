import { useRef } from "react";
import { ArrowIcon } from "./icons.jsx";
import { useHoverSpring } from "../../hooks/useHoverSpring.js";
import "./ui.css";

/** Circular arrow control. `direction="prev"` mirrors the icon. */
export default function ArrowButton({ direction = "next", variant = "outline", ...rest }) {
  const buttonRef = useRef(null);
  const iconRef = useRef(null);
  const flip = direction === "prev" ? -1 : 1;

  useHoverSpring(buttonRef, { scale: 1 }, { scale: 1.15 }, { tension: 320, friction: 18 }, (state) => {
    const icon = iconRef.current;
    if (!icon) return;
    icon.style.transform = `scale(${state.scale * flip}, ${state.scale})`;
  });

  return (
    <button
      type="button"
      ref={buttonRef}
      className={`arrow-btn ${variant}${direction === "prev" ? " prev" : ""}`}
      {...rest}
    >
      <ArrowIcon ref={iconRef} />
    </button>
  );
}
