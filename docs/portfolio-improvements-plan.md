# Portfolio Improvement Plan - Round 3

Project: `D:\profile` (Next.js 15 + React 19 + Tailwind v4 + Framer Motion + Lenis)
Reference: the portfolio design language studied earlier (gooey nav, angled copper seams,
masked reveals, pinned stages, sticky simulation section, glass cards).

## Goals

1. Fix the hero portrait display and its collision with the "Currently" card / build cards.
2. Upgrade the Shelf Assistant chat: bigger, better laid out, more useful.
3. Modernise text and code presentation - shorter, cleaner, easier to scan.
4. Add transitions and reveal animations to every section, not just the last ones.

## 1. Hero portrait

Verified on the live page:

- Build-card titles overflow their cards ("Digital Repositories" = 79px inside a 62px box).
- At `lg` the portrait is 380x507 bottom-right, while the Currently card occupies the
  bottom 203-346px of the same corner - i.e. it covers the face area.

Changes:

- Portrait: keep the arch frame but reduce the heavy bottom gradient (subtle vignette only),
  centre the head with a tuned `object-position`, and size it `w-[28%] max-w-[340px]`
  anchored bottom-right.
- Currently card + build cluster: reposition so they overlap at most the bottom ~15% of the
  portrait; shrink the card to ~340px at `lg`; stack cleanly on mobile.
- Build cards: shorter labels ("Systems", "Repositories", "Web Apps", "Catalogue"), larger
  card (118px at `lg`), `truncate` on labels, subtitle at 9.5px.
- Floating Koha/DSpace chips: keep them outside the face area.

Acceptance: photo/card vertical overlap <= 15% of photo height at 1024-1920px; no element
with `scrollWidth > clientWidth`; photo fully inside the section.

## 2. Shelf Assistant chat

- Panel size: `w-[min(440px, calc(100vw-2rem))]`, `max-h-[78svh]` on desktop; near-full-width
  sheet on mobile.
- Layout: header (avatar, name, "Local demo" subtitle, Clear + Close actions), scrollable
  message list, suggestion chips, composer row.
- New features: clear conversation, copy last answer, typing indicator before replies,
  Enter to send, Escape to close, autofocus, `aria-live` announcements, auto-scroll,
  refreshed quick prompts.
- Answers: rewrite every knowledge-base response to be brief - max 3 lines and max 4 list
  items, with a "see the portfolio" pointer instead of dumping full lists.

Acceptance: open/close/clear/copy work; panel fits at 390 and 1440; no console errors.

## 3. Text and code formatting

- Trim the chat answers and any overlong paragraphs.
- Together code panels: max 6 lines per snippet, consistent file labels.
- Keep sentence case, comfortable line lengths (`max-w`), consistent spacing.

## 4. Section transitions (all sections)

- `CutLine`: make it a client component that draws itself in (`pathLength` 0 -> 1) when the
  seam enters the viewport; unique gradient id per instance via `useId`.
- Shared `SectionReveal` wrapper: fade + rise + optional parallax using one motion token
  (duration 0.7s, `cubic-bezier(0.22, 1, 0.36, 1)`, stagger 0.08).
- Apply per section:
  - Home: existing parallax + particle burst; add name shimmer.
  - Skills: heading, tabs, chips, orbit rings and accordion all reveal in sequence.
  - Projects: header reveal; pinned stage already scroll-driven.
  - Experience: sticky column fade; timeline entries staggered (already) + seam draw.
  - Spotlight: glows breathe; cards staggered (already) + seam draw.
  - Together: pinned globe + heading parallax (already) + marquee.
  - Contact: slide-over (already) + form/details stagger.
- Respect `prefers-reduced-motion` everywhere.

Acceptance: every section has at least one viewport reveal and one scroll-linked effect;
no layout shift.

## 5. Assets

- Reuse `public/photo.webp` (extracted from the CV). No new image generation required unless
  a hero ornament is needed.

## 6. Verification

1. `npm run build` + strict TypeScript.
2. Three-width browser harness (390x844, 768x1024, 1440x900): overflow, hero overlap,
   card text truncation, chat open/ask/clear, filters, accordion, lightbox.
3. Console and network clean (no 404s).
4. Lighthouse target: Accessibility 100, Best Practices 100, SEO 100.
5. Remove the QA harness afterwards.

## Open items (waiting on the user)

- Phone number, GitHub and LinkedIn URLs.
- Final FUSST internship dates and status.
- A newer photograph (optional - current one comes from the CV).
