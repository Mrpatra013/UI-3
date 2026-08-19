import SmoothLink from "../common/SmoothLink.jsx";
import { BrandMark } from "../common/icons.jsx";
import { useUI } from "../../context/UIContext.jsx";
import "./SiteHeader.css";

/** Transparent header that sits on top of the hero image. */
export default function SiteHeader({ brand, nav = [], cta }) {
  const { openMenu, openModal } = useUI();

  return (
    <header className="site-header">
      <nav className="hdr-nav" aria-label="Primary">
        {nav.map((item) => (
          <SmoothLink key={item.href} href={item.href}>
            {item.label}
          </SmoothLink>
        ))}
      </nav>

      <a className="hdr-brand" href="#" aria-label={`${brand}, home`}>
        <BrandMark className="mark" />
        <span>{brand}</span>
      </a>

      <div className="hdr-right">
        <button type="button" className="hdr-book" onClick={openModal}>
          {cta}
        </button>
        <button type="button" className="burger" onClick={openMenu} aria-label="Open menu" aria-haspopup="dialog">
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
