import { useEffect, useRef } from "react";
import MenuLink from "./MenuLink.jsx";
import IconButton from "../common/IconButton.jsx";
import Pill from "../common/Pill.jsx";
import { BrandMark, CloseIcon } from "../common/icons.jsx";
import { useSpringValue } from "../../hooks/useSpringValue.js";
import { useUI, useScrollLock } from "../../context/UIContext.jsx";
import { applyOpacityToRef, applyToRef } from "../../lib/transform.js";
import "./SiteMenu.css";

/** Full-screen navigation overlay. */
export default function SiteMenu({ menu, site, brand }) {
  const { menuOpen, closeMenu, openModal } = useUI();
  useScrollLock(menuOpen);

  const backdropRef = useRef(null);
  const panelRef = useRef(null);

  const backdrop = useSpringValue({ opacity: 0 }, { tension: 260, friction: 30 }, applyOpacityToRef(backdropRef));
  const panel = useSpringValue({ opacity: 0, y: -24 }, { tension: 220, friction: 28 }, applyToRef(panelRef));

  useEffect(() => {
    backdrop.set({ opacity: menuOpen ? 1 : 0 });
    panel.set(menuOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: -24 });
  }, [menuOpen, backdrop, panel]);

  return (
    <div className={`menu${menuOpen ? " open" : ""}`} aria-hidden={!menuOpen}>
      <div className="menu-backdrop" ref={backdropRef} onClick={closeMenu} />
      <div className="menu-panel" ref={panelRef} role="dialog" aria-modal="true" aria-label="Site menu">
        <div className="menu-inner">
          <div className="menu-top">
            <div className="menu-brand">
              <BrandMark />
              <span>{brand}</span>
            </div>
            <IconButton icon={CloseIcon} tone="on-navy" aria-label="Close menu" onClick={closeMenu} />
          </div>

          <nav className="menu-nav" aria-label="Menu">
            {menu.links.map((link, i) => (
              <MenuLink key={link.href} link={link} index={i} open={menuOpen} />
            ))}
          </nav>

          <div className="menu-bottom">
            <Pill
              variant="light"
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => {
                closeMenu();
                openModal();
              }}
            >
              {menu.cta}
            </Pill>
            <nav className="menu-social" aria-label="Social">
              {site.social.map((link) => (
                <a href={link.href} key={link.href} tabIndex={menuOpen ? 0 : -1}>
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
}
