/*
 * Imagery lives in src/assets and is imported so Vite fingerprints and bundles
 * it — drop a replacement file in that folder and update the import below.
 */
import heroCourt from "../assets/hero-court.webp";
import clayReturn from "../assets/player-clay-return.webp";
import hardcourtBackhand from "../assets/player-hardcourt-backhand.webp";
import clayForehand from "../assets/player-clay-forehand.webp";
import hardcourtServe from "../assets/player-hardcourt-serve.webp";
import clayReady from "../assets/player-clay-ready.webp";

/**
 * Single source of truth for everything the page renders — copy, links and imagery.
 * Edit here to change the site; no component holds hard-coded content.
 */
export const siteContent = {
  site: {
    name: "Baseline",
    blurb: "A members' tennis club and academy where focused coaching meets championship courts.",
    email: "play@baseline.club",
    phone: "+1 (212) 555-0148",
    address: "120 Court Lane, New York",
    social: [
      { label: "Instagram", href: "#instagram" },
      { label: "X", href: "#x" },
      { label: "YouTube", href: "#youtube" },
      { label: "LinkedIn", href: "#linkedin" },
    ],
    legal: [
      { label: "Privacy", href: "#privacy" },
      { label: "Terms", href: "#terms" },
    ],
  },

  header: {
    brand: "Baseline",
    cta: "Book a Visit",
    nav: [
      { label: "Programs & Coaches", href: "#programs" },
      { label: "Club & Events", href: "#facilities" },
    ],
  },

  hero: {
    title: "Own The Court",
    tagline: ["Show Up,", "Level Up"],
    image: {
      src: heroCourt,
      alt: "Player lunging for a shot on a hard court",
    },
    membership: {
      value: "9K+",
      caption: "Members on court",
      dotColors: ["#5790e6", "#c2e029", "#0b6e97", "#ffffff"],
      image: {
        src: clayReturn,
        alt: "Player waiting to return on a clay court",
      },
    },
  },

  collections: [
    {
      brand: "Baseline Pro",
      title: "Featured Gear",
      cta: "Shop the kit",
      href: "#shop",
      image: { src: hardcourtBackhand, alt: "Player driving a backhand on a hard court" },
    },
    {
      brand: "Court Series",
      title: "Summer Drop",
      cta: "View the line",
      href: "#shop",
      image: { src: clayForehand, alt: "Player stretching for a forehand on clay" },
    },
    {
      brand: "Academy Kit",
      title: "Junior Range",
      cta: "Browse juniors",
      href: "#shop",
      image: { src: clayReady, alt: "Player set in a ready stance on clay" },
    },
  ],

  trust: {
    badge: { value: "100%", label: "Coaching built around your game" },
    card: {
      chip: "#01",
      title: "Trusted by serious players",
      body: "From first-timers to nationally ranked juniors, players train here because the progress shows up on the scoreboard.",
    },
    slides: [
      {
        headline: ["Expert", "Result-", "Driven", "Coaching"],
        name: "Marco Vidal",
        role: "Head Coach",
        image: { src: clayReady, alt: "Head coach set in a ready stance on clay" },
      },
      {
        headline: ["Sharper", "Faster", "Stronger", "Player"],
        name: "Elena Sokolova",
        role: "Performance Coach",
        image: { src: hardcourtServe, alt: "Performance coach following through on a serve" },
      },
      {
        headline: ["Future", "Champions", "Start", "Here"],
        name: "James Okoro",
        role: "Juniors Lead",
        image: { src: clayReturn, alt: "Juniors lead waiting to return on clay" },
      },
    ],
  },

  programs: {
    eyebrow: "Training programs",
    title: ["Built for", "every level"],
    items: [
      {
        index: "01",
        name: "Junior Development",
        description: "Fundamentals, footwork, and match play for ages 6–14.",
        href: "#junior",
      },
      {
        index: "02",
        name: "Performance Squad",
        description: "High-volume training for competitive and ranked players.",
        href: "#performance",
      },
      {
        index: "03",
        name: "Adult Clinics",
        description: "Small-group sessions to sharpen technique and fitness.",
        href: "#adult",
      },
      {
        index: "04",
        name: "Private Coaching",
        description: "One-to-one sessions tailored to your goals and schedule.",
        href: "#private",
      },
    ],
  },

  facilities: {
    icon: { src: clayForehand, alt: "Player stretching for a forehand on clay" },
    title: ["Tour Our", "World-Class", "Courts"],
    body: "Reserve a court for focused practice, squad drills, or private sessions — and train in the same conditions you'll compete in.",
    courts: [
      {
        name: "Redline Clay",
        description: "A fast outdoor clay court tuned for long, physical rallies.",
        tone: "clay",
        image: { src: clayReturn, alt: "Player on the baseline of an outdoor clay court" },
      },
      {
        name: "Harbor Court",
        description: "A sheltered hard court built for precision and night play.",
        tone: "blue",
        image: { src: hardcourtServe, alt: "Player following through on a blue hard court" },
      },
    ],
  },

  stats: {
    eyebrow: "By the numbers",
    title: ["A club that", "keeps score"],
    items: [
      { value: "24", label: "Certified coaches" },
      { value: "12", label: "Championship courts" },
      { value: "9K+", label: "Members training" },
      { value: "15", label: "Years on the baseline" },
    ],
  },

  testimonials: {
    eyebrow: "What players say",
    title: ["Loved by", "the locker room"],
    items: [
      {
        quote: "I added a level to my serve in one season. The coaching is detailed and it actually sticks.",
        name: "Priya Anand",
        role: "Performance Squad",
      },
      {
        quote: "Best courts in the city and a team that treats every member like a competitor.",
        name: "Lukas Brenner",
        role: "Adult Clinics",
      },
      {
        quote: "My daughter went from shy beginner to club champion. Worth every minute.",
        name: "Dana Okafor",
        role: "Parent, Junior Development",
      },
    ],
  },

  menu: {
    cta: "Book a Visit",
    links: [
      { label: "Programs", href: "#programs" },
      { label: "Facilities", href: "#facilities" },
      { label: "Reviews", href: "#testimonials" },
      { label: "Contact", href: "#contact" },
    ],
  },

  modal: {
    eyebrow: "Book a visit",
    title: ["Come see", "the courts"],
    submitLabel: "Request a visit",
    sendingLabel: "Sending…",
    fields: {
      name: { label: "Full name", placeholder: "Alex Rivera" },
      email: { label: "Email", placeholder: "you@email.com" },
      message: {
        label: "What would you like to play?",
        placeholder: "I'd love to try a private lesson on the clay courts…",
      },
    },
    success: {
      title: "Request received",
      body: "Thanks, {name} — our team will be in touch to lock in your visit.",
      cta: "Done",
    },
  },

  footer: {
    eyebrow: "Get started",
    title: ["Ready to", "play?"],
    cta: "Book a Visit",
    copyright: "© 2026 Baseline Tennis Club. All rights reserved.",
    columns: [
      {
        title: "Programs",
        links: [
          { label: "Junior Development", href: "#junior" },
          { label: "Performance Squad", href: "#performance" },
          { label: "Adult Clinics", href: "#adult" },
          { label: "Private Coaching", href: "#private" },
        ],
      },
      {
        title: "Club",
        links: [
          { label: "Membership", href: "#membership" },
          { label: "Facilities", href: "#facilities" },
          { label: "Events", href: "#club" },
          { label: "Pro Shop", href: "#shop" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "About", href: "#about" },
          { label: "Coaches", href: "#programs" },
          { label: "Careers", href: "#careers" },
          { label: "Contact", href: "#contact" },
        ],
      },
    ],
  },
};
