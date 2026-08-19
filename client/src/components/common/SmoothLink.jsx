import { forwardRef } from "react";
import { useUI } from "../../context/UIContext.jsx";

/**
 * In-page anchor that hands the scroll to Lenis. When it lives inside the menu
 * it closes the overlay first, then scrolls once the panel is on its way out.
 */
const SmoothLink = forwardRef(function SmoothLink(
  { href, children, closeMenuFirst = false, onClick, ...rest },
  ref
) {
  const { scrollTo, closeMenu } = useUI();

  const handleClick = (event) => {
    onClick?.(event);
    const target = href && href.length > 1 ? document.querySelector(href) : null;
    if (!target) return;
    event.preventDefault();

    if (closeMenuFirst) {
      closeMenu();
      setTimeout(() => scrollTo(target), 120);
    } else {
      scrollTo(target);
    }
  };

  return (
    <a href={href} ref={ref} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
});

export default SmoothLink;
