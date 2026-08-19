# Baseline — Tennis Club & Academy

The original single-file `index.html` rebuilt as a **React (Vite)** app.
The original file is kept untouched at [legacy/index.html](legacy/index.html) for reference.

## Run it

```bash
npm run install:all   # installs client dependencies
npm run dev           # http://localhost:5173
npm run build         # production bundle → client/dist
npm run preview       # serve the built bundle
```

(Each script just delegates to `client/`, so `npm run dev --prefix client` works too.)

## Layout

```
client/
  index.html                page shell: fonts, meta, #root
  vite.config.js
  src/
    main.jsx                mounts <App /> inside <UIProvider>
    App.jsx                 sections in document order + the three overlays
    assets/                 the six .webp photographs used across the page
    data/site.content.js    ALL copy, links and imagery — edit the site here
    components/
      common/               reusable UI (Pill, Dots, ArrowButton, SplitText, icons, ui.css)
      layout/               SiteHeader, SiteFooter (+ their CSS)
      overlays/             Loader, SiteMenu, BookingModal (+ their CSS)
      sections/             one folder per section — JSX and its own CSS
        hero/ trust/ programs/ facilities/ stats/ testimonials/
    context/UIContext.jsx   Lenis, scroll lock, menu/modal state, `ready` gate
    hooks/                  useSpringValue, useInView(Spring), useHoverSpring,
                            useParallax, useReveal, useHeroFit, useRootFontSize
    lib/                    framework-free engine: frameLoop, spring, reveal,
                            transform, easing, env, validateBooking
    styles/                 reset, tokens, base, utilities (imported by main.jsx)
```

**Where things live**

- **Content** — [data/site.content.js](client/src/data/site.content.js). Programs, coaches, stats,
  testimonials, courts, nav, footer columns, modal labels. No component hard-codes copy.
- **Images** — [src/assets/](client/src/assets/), imported at the top of `site.content.js` so Vite
  fingerprints them into the build. To swap one, drop the file in and change its import.
  The Onest webfont is the only remaining external request, from
  [client/index.html](client/index.html).
- **Motion** — `lib/` holds the plain-JS engine (one shared rAF loop, a spring solver, the
  staggered mask-reveal player); `hooks/` wraps it for React so every animation registers and
  unregisters with its component.
- **Styles** — global reset/tokens/utilities in `styles/`; everything else sits next to the
  component it styles, using the same class names as the original.

## How the conversion maps

| Original                                        | Now                                                              |
| ----------------------------------------------- | ---------------------------------------------------------------- |
| One `<style>` block                             | `styles/` foundations + a CSS file beside each component          |
| `PROGRAMS` / `STATS` / `TESTIMONIALS` arrays     | `data/site.content.js`, passed down as props                      |
| `document.getElementById` + `innerHTML` strings  | Components with props and refs                                    |
| Global `raf` loop with `SPRINGS` / `FRAME_CBS`   | `lib/frameLoop.js` — hooks register and unregister per component   |
| `inview()` / `hover()` / `parallax()` helpers    | `useInViewSpring` / `useHoverSpring` / `useParallax`               |
| `buildWords()` / `buildLines()` DOM building     | `<SplitText />` + `useRevealOnView` / `useRevealOnReady`           |
| Loader gate via the `READY_CBS` array            | `ready` flag in `UIContext`, read through `useReady()`             |

Behaviour is unchanged: same Lenis smooth scroll, spring physics, reveal timings,
reduced-motion handling and adaptive rem grid.

## The booking form

`BookingModal` validates inline via [lib/validateBooking.js](client/src/lib/validateBooking.js),
then simulates the send — same as the original, which never made a network request. To make it
real, replace the `setTimeout` in `onSubmit` with a call to your form service or API.
