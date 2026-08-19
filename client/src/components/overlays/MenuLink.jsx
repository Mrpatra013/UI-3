import { useEffect, useRef } from "react";
import SmoothLink from "../common/SmoothLink.jsx";
import { useSpringValue } from "../../hooks/useSpringValue.js";
import { applyToRef } from "../../lib/transform.js";

const HIDDEN = { opacity: 0, y: 28 };
const SHOWN = { opacity: 1, y: 0 };

/** Menu entry that springs in on its own beat when the overlay opens. */
export default function MenuLink({ link, index, open }) {
  const linkRef = useRef(null);
  const spring = useSpringValue(HIDDEN, { tension: 200, friction: 26 }, applyToRef(linkRef));

  useEffect(() => {
    if (!open) {
      spring.set(HIDDEN);
      return;
    }
    spring.jump(HIDDEN);
    const timer = setTimeout(() => spring.set(SHOWN), 120 + index * 70);
    return () => clearTimeout(timer);
  }, [open, index, spring]);

  return (
    <SmoothLink href={link.href} ref={linkRef} closeMenuFirst tabIndex={open ? 0 : -1}>
      {link.label}
    </SmoothLink>
  );
}
