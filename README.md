# Ehtsham Ul Haq — Personal Portfolio

A single-page portfolio for **Ehtsham Ul Haq**, Librarian | Library Systems & Automation.
The UI/UX follows the design language of the provided reference portfolio
(dark/light alternating sections with angled copper seams, gooey navigation,
masked text reveals, orbit rings, a pinned 3D particle scene, a pinned project
stage with a lightbox, sticky code marquees and glass cards), rebuilt from
scratch with Ehtsham's own content, photograph and project artwork.

## Stack

- Next.js 15 (App Router) + React 19
- Tailwind CSS v4 (CSS-first theme tokens in `src/app/globals.css`)
- Framer Motion for reveals and scroll-linked effects
- Lenis for smooth scrolling (same approach as the reference)
- Lucide icons + official open-source tool logos (Simple Icons) in `public/icons`

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build
npm start
npm run lint       # TypeScript strict check
```

## Structure

```
src/
  app/                 layout, page, global theme, favicon, 404 page
  components/
    hero/              Hero, particle canvas, rotating word, stats, build cards, Currently card
    skills/            Orbit rings + expertise accordion
    sections/          Skills, Projects (pinned stage + lightbox), Experience,
                       Spotlight, Together (sticky scene), Contact, ParticleGlobe
    ui/                Reveal, MaskedHeading, SectionTag, CutLine, TechIcon
    Assistant.tsx      local "Shelf Assistant" Q&A demo
    GooeyNav.tsx       fixed gooey navigation with scroll-progress bar
    Preloader.tsx      bookish gooey loader
    ScrollProgress.tsx top scroll progress bar
    SmoothScroll.tsx   Lenis smooth scrolling + offset anchor navigation
  data/site.ts         SINGLE SOURCE OF TRUTH for all content
public/
  photo.webp           hero portrait (from the CV)
  documents/           CV download
  icons/               tech logos
  projects/            project cover artwork
scripts/
  optimize-images.mjs  re-compress the project covers
  make-cutout.mjs      background-removal experiment for the portrait
```

## Interactions

- Gooey preloader, fixed gooey nav with tooltips, active-section tracking and a
  scroll-progress rail
- Hero: masked name reveal, rotating role word, animated counters, cycling
  "what I work with" cards, scroll parallax, and a swirl particle burst on scroll
- Skills: filter tabs, 12-icon orbit rings, expertise accordion
- Projects: one pinned 100svh stage driven by scroll; projects crossfade, the
  giant outlined marquee and progress rail follow along, and any project opens
  in a keyboard-accessible lightbox (Esc / ← / →)
- Experience: sticky summary column, internship timeline, education
- Spotlight: replaces testimonials with honest "currently / focus / interests /
  goals" cards (no fabricated quotes)
- Together: a 245svh sticky sequence with a rotating 3D particle globe drawn on
  canvas, drifting code, a masked headline and an outlined marquee
- Contact: slides over the pinned Together scene, mailto-backed form, footer
- Shelf Assistant: a local keyword-based Q&A demo answering only from
  `src/data/site.ts`; it is not connected to an AI service

## Updating content

Everything user-facing lives in `src/data/site.ts` — profile, hero copy,
skills, projects, internships, education, certifications, languages,
spotlight cards, code snippets, contact details and footer. Nothing personal
is hardcoded in components.

Pending items are intentionally left out rather than invented:

- Phone, GitHub and LinkedIn are not published yet (fields are `null` / empty).
- FUSST internship dates are marked as pending confirmation.
- Replace `public/photo.webp` with a newer photograph any time.

## QA

Production build verified with a three-width harness (1440×900, 768×1024,
390×844): no horizontal overflow, pinned stages fit the viewport, all content
present, filters/accordion/nav/lightbox/assistant working, no console errors.
Lighthouse on the production build: **Accessibility 100, Best Practices 100,
SEO 100**. All animations respect `prefers-reduced-motion`.
