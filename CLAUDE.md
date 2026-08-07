# CLAUDE.md

Guidance for Claude Code (and any other agent/human) working in this repository.

## What this is

The marketing website for **LUSHAK DATA SYSTEMS**, a registered Nigerian software
development firm. Next.js App Router site: home, about, services, portfolio, contact
(with file-upload + email delivery), privacy, terms. No backend/database — the only
server-side logic is the contact form's API route.

For business context, page-by-page architecture, and the full project audit, see
[`docs/LUSHAK_SOFTWARE_GUIDE.md`](docs/LUSHAK_SOFTWARE_GUIDE.md). Read that file before
making non-trivial changes.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript (strict)
- Tailwind CSS v4 (CSS-first `@theme` config, no `tailwind.config.js`)
- framer-motion (animation), lucide-react (icons), react-hook-form + zod (contact form)
- nodemailer + rate-limiter-flexible (contact API route)

## Commands

```bash
npm run dev      # start dev server
npm run build    # production build (also run before opening a PR)
npm run lint     # eslint
```

## The one hard rule: design tokens + UI kit, always

This project has a real design-token system and a first-party UI kit. **Every piece of
UI must use them. Nothing gets its own one-off token, color, spacing value, or hand-rolled
primitive.**

- **Tokens** live in [`src/app/globals.css`](src/app/globals.css) under `@theme`. Use
  `bg-brand-600`, `text-content`, `bg-surface-muted`, `bg-gradient-cta`, etc. — never raw
  Tailwind palette classes (`bg-blue-600`, `text-slate-700`) and never inline hex/rgba.
  - Theme-reactive tokens (`background`, `surface`, `surface-muted`, `surface-elevated`,
    `content`, `content-muted`, `border`) flip between light/dark automatically — use
    these for **everything**, including hero sections. There is no "this section is
    exempt from theming" pattern on this site — every page must look intentional in
    both light and dark mode. Where a hero/decorative section needs different treatment
    per theme (an overlay veil, a gradient text accent, a background vignette), do it
    with Tailwind's `dark:` variant (enabled via `@custom-variant dark` in
    `globals.css`) directly in the component — see `Hero.tsx` for the reference pattern.
  - The **one** legitimate exception: the `bg-gradient-cta` brand-gradient CTA bands
    (`Section tone="dark" className="bg-gradient-cta ..."`). These are a saturated
    brand-colored banner, not a neutral "dark" surface, so they intentionally keep fixed
    white text in both themes — the same pattern used by CTA banners on most
    professional sites, independent of site-wide theme. Don't extend this exception to
    anything else; if a section's background is a plain neutral dark (not this gradient),
    it must be theme-reactive.
- **UI kit** lives in [`src/components/ui/`](src/components/ui/), exported from its
  `index.ts`: `Container`, `Section`, `SectionHeading`, `Button`, `Card`, `Badge`,
  `Input`, `Textarea`, `FormField`, `Stat`, `ThemeToggle`. If you need a new recurring
  pattern (a new card style, a new button treatment), add it to the kit — don't inline it
  once and let it drift.
- Before writing a `<div className="...">` with color/spacing classes, check whether
  `Section`, `Card`, or `Container` already does what you need.

## Light/dark theme

Class-based dark mode (`@custom-variant dark (&:where(.dark, .dark *));` in
`globals.css`), toggled by [`ThemeToggle`](src/components/ui/ThemeToggle.tsx), persisted
to `localStorage` (`lushak-theme`), with a blocking inline script
([`src/lib/theme-script.ts`](src/lib/theme-script.ts), run from `<head>` in
`layout.tsx`) that sets the `dark` class before hydration to avoid a flash of the wrong
theme. `<html>` has `suppressHydrationWarning` because of this — that's expected, don't
remove it.

## Directory map

```
src/app/            routes (App Router) — each page.tsx exports its own `metadata`
src/components/     page-specific components (Navbar, Footer, Hero, ContactForm, ...)
src/components/ui/  the design-system primitives — see above
src/lib/             utils.ts (cn() class helper), theme-script.ts
docs/                LUSHAK_SOFTWARE_GUIDE.md (architecture + audit)
.claude/skills/      project-specific Claude Code skills
```

Client vs server split: pages using `framer-motion` need `"use client"`, which can't
export `metadata`. The pattern here is `src/app/<route>/page.tsx` (server, exports
`metadata`, renders one content component) + `src/components/<Route>Content.tsx`
(client, the actual animated page body). Follow this for any new animated page.

## Branching & PRs

Branch naming: `feature/LS-[ticket-number]-[short-slug]`. Never push directly to
`master` — open a PR and let it be reviewed/merged. Deployment to production happens via
Vercel's git integration on merge to `master` (no in-repo deploy config to touch).

## Known limitations (see the audit doc for detail before "fixing" these)

- The contact form's rate limiter (`RateLimiterMemory`) is in-memory and resets per
  serverless invocation — it does not provide real protection in production. Fixing this
  needs an external store (Upstash Redis / Vercel KV), which is a deliberate infra
  decision, not something to silently swap in.
- `public/images/nova-pay.png` and `shopsphere.png` exist but aren't used in the
  portfolio yet — don't invent case-study copy for them; get real project details first.
