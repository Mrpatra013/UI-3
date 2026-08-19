import Hero from "./components/sections/hero/Hero.jsx";
import Trust from "./components/sections/trust/Trust.jsx";
import Programs from "./components/sections/programs/Programs.jsx";
import Facilities from "./components/sections/facilities/Facilities.jsx";
import Stats from "./components/sections/stats/Stats.jsx";
import Testimonials from "./components/sections/testimonials/Testimonials.jsx";
import SiteFooter from "./components/layout/SiteFooter.jsx";
import Loader from "./components/overlays/Loader.jsx";
import SiteMenu from "./components/overlays/SiteMenu.jsx";
import BookingModal from "./components/overlays/BookingModal.jsx";
import { useRootFontSize } from "./hooks/useRootFontSize.js";
import { siteContent } from "./data/site.content.js";

/** Page shell: sections in document order, plus the three overlays. */
export default function App() {
  useRootFontSize();

  const { site, header, hero, collections, trust, programs, facilities, stats, testimonials, menu, modal, footer } =
    siteContent;

  return (
    <>
      <Loader brand={site.name} />

      <main>
        <Hero hero={hero} header={header} collections={collections} />
        <Trust trust={trust} />
        <Programs programs={programs} />
        <Facilities facilities={facilities} />
        <Stats stats={stats} />
        <Testimonials testimonials={testimonials} />
        <SiteFooter footer={footer} site={site} />
      </main>

      <SiteMenu menu={menu} site={site} brand={site.name} />
      <BookingModal modal={modal} />
    </>
  );
}
