import { useRef } from "react";
import Eyebrow from "../common/Eyebrow.jsx";
import Pill from "../common/Pill.jsx";
import SplitText from "../common/SplitText.jsx";
import { BrandMark } from "../common/icons.jsx";
import { useInViewSpring } from "../../hooks/useInViewSpring.js";
import { useRevealOnView } from "../../hooks/useReveal.js";
import { useUI } from "../../context/UIContext.jsx";
import { EASE } from "../../lib/easing.js";
import "./SiteFooter.css";

/** Closing CTA, sitemap columns and legal row. */
export default function SiteFooter({ footer, site }) {
  const { openModal } = useUI();
  const titleRef = useRef(null);
  const pillRef = useRef(null);

  useRevealOnView(titleRef, { stagger: 120, duration: 950, easing: EASE.easeOutExpo });
  useInViewSpring(pillRef, { opacity: 0, y: 20 }, { opacity: 1, y: 0 }, { tension: 200, friction: 24 }, {
    delay: 150,
  });

  return (
    <footer className="site-footer" id="contact">
      <div className="foot-cta">
        <div>
          <Eyebrow tone="light">{footer.eyebrow}</Eyebrow>
          <SplitText as="p" className="big" mode="lines" lines={footer.title} ref={titleRef} />
        </div>
        <Pill ref={pillRef} variant="light" className="inview" onClick={openModal}>
          {footer.cta}
        </Pill>
      </div>

      <div className="foot-grid">
        <div className="foot-brand">
          <div className="foot-mark">
            <BrandMark />
            <span>{site.name}</span>
          </div>
          <p className="foot-blurb">{site.blurb}</p>
          <address className="foot-addr">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`}>{site.phone}</a>
            <span className="muted">{site.address}</span>
          </address>
        </div>

        {footer.columns.map((column) => (
          <nav className="foot-col" aria-label={column.title} key={column.title}>
            <h3>{column.title}</h3>
            <ul>
              {column.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="foot-bottom">
        <p>{footer.copyright}</p>
        <nav aria-label="Social">
          {site.social.map((link) => (
            <a href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <nav aria-label="Legal">
          {site.legal.map((link) => (
            <a href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
