# LUSHAK Data Systems — Software Guide

This is the internal reference for the LUSHAK DATA SYSTEMS marketing website: what it
is, how it's built, how to extend it safely, and a full audit of the codebase as of the
`feature/LS-1-design-system-and-project-foundation` branch (2026-08-07).

---

## 1. Business context

LUSHAK DATA SYSTEMS is a registered Nigerian software development firm. This site is
its public-facing marketing presence: a home page, company info (About), a services
catalogue, a portfolio of past work, and a contact form that emails inquiries (with
optional file attachments) straight to the business inbox. There is no CMS, no
database, no user accounts — it's a static-ish marketing site with one dynamic API
route (`/api/contact`).

## 2. Architecture

- **Framework**: Next.js 16, App Router, React 19, TypeScript strict mode.
- **Styling**: Tailwind CSS v4, CSS-first configuration (no `tailwind.config.js` — all
  theme configuration lives in `src/app/globals.css` under `@theme`).
- **Design system**: token layer (`globals.css`) + component kit (`src/components/ui/`).
  See `CLAUDE.md` for the enforcement rule — this is not optional/aspirational, it's how
  the whole site is now built.
- **Animation**: framer-motion, used throughout for scroll-in and hover effects. `Section`
  and `SectionHeading` bake in the standard fade/slide-in so most pages don't hand-roll
  `motion.div` boilerplate.
- **Forms**: react-hook-form + zod for the contact form; nodemailer + Google reCAPTCHA v3
  + rate-limiter-flexible on the API route.
- **Deployment**: Vercel, via git integration on `master` (`.vercel/` is gitignored,
  confirming a Vercel-managed project rather than a custom deploy pipeline). No in-repo
  deploy config — merging to `master` is what ships to production, assuming the Vercel
  project's git integration is already connected (verify in the Vercel dashboard; this
  can't be confirmed from the repo alone).

### Directory map

```
src/app/                 routes — each page.tsx exports its own `metadata`
  sitemap.ts             next.js metadata route
  robots.ts              next.js metadata route
  not-found.tsx           custom 404
  error.tsx               custom error boundary (client component, required by Next.js)
  api/contact/route.ts    contact form handler
src/components/          page-specific components (Navbar, Footer, Hero, ContactForm, ...)
src/components/ui/       design-system primitives (see below)
src/lib/                 utils.ts (cn()), theme-script.ts (no-flash theme init)
docs/                    this file
.claude/skills/          project-specific Claude Code skills
```

### The client/server split for animated pages

Any page that needs `framer-motion` needs `"use client"`, and a client component can't
export `metadata`. So `about`, `services`, and `portfolio` follow this pattern:

- `src/app/<route>/page.tsx` — server component, exports `metadata`, renders one content
  component.
- `src/components/<Route>Content.tsx` — client component with the actual animated JSX.

`contact` doesn't need this split — `ContactForm` is already its own client component,
so `src/app/contact/page.tsx` stays a plain server component with its own `metadata`.

## 3. Design tokens

Defined in `src/app/globals.css` under `@theme`. Two categories:

**Theme-reactive** (flip with the light/dark toggle — see §4):
`background`, `foreground`, `surface`, `surface-muted`, `surface-elevated`, `content`,
`content-muted`, `border`. Use these for anything that should look right in both themes:
nav, footer, forms, cards, body copy.

**Fixed** (do not change with the toggle):
`brand-*` (primary blue ramp), `accent-*` (indigo, gradient-only), `ink-*` (raw neutral
swatches backing the tokens above), `surface-dark` / `surface-dark-foreground`,
`bg-gradient-hero`, `bg-gradient-cta`, `success` / `error` / `warning`.

**Every section on the site is theme-reactive, including hero sections** — there is no
"exempt" hero/CTA pattern. Early on this repo shipped hero bands as permanently-dark
(`Section tone="dark"` with no `dark:` overrides), which read as broken/inconsistent
once a user actually toggled the theme on a non-home page (see git history around
"sitewide theme fixes" for the incident). The fix: hero sections use `Section
tone="light"` (theme-reactive) and apply theme-specific treatment — an overlay veil, a
gradient text accent, a background vignette — via Tailwind's `dark:` variant directly in
the component. `Hero.tsx` is the reference implementation (light veil + dark text in
light mode, dark veil + white text in dark mode; the photo itself doesn't change).

The **one** legitimate use of the fixed tokens for a whole section: the `bg-gradient-cta`
banner (`Section tone="dark" className="bg-gradient-cta ..."`), used for the final CTA
on About/Services. It's a saturated brand-colored gradient, not a neutral dark surface,
so it intentionally keeps fixed white text in both themes — the same pattern used by
colored CTA banners on most professional sites, independent of site-wide theme. Don't
extend this exception to anything else — if a section's background is a plain neutral
dark rather than this specific gradient, it must be theme-reactive.

Before the original design-token pass, colors were hardcoded per-component with real
drift: four near-duplicate dark hero gradients and two different CTA gradients existed
across pages. They're now the two canonical gradient tokens above.

## 4. Light/dark theme

- Class-based (`.dark` on `<html>`), not just `prefers-color-scheme`, so the user can
  override the system preference. Enabled via `@custom-variant dark (&:where(.dark, .dark
*));` in `globals.css` (the Tailwind v4 way to do class-based dark mode).
- `src/lib/theme-script.ts` exports a small inline script, injected into `<head>` in
  `layout.tsx`, that reads `localStorage` (falling back to system preference) and sets
  the `dark` class **before hydration** — this avoids a flash of the wrong theme on load.
  `<html suppressHydrationWarning>` is required and expected because of this.
- `ThemeToggle` (`src/components/ui/ThemeToggle.tsx`) is the only place theme state is
  written. It also toggles a `.theme-transitioning` class for ~250ms so the whole page
  cross-fades instead of snapping — see the CSS rule at the bottom of `globals.css`.
- Chrome (Navbar, Footer) and every `Section` on the site is fully theme-reactive,
  including hero sections — see §3 for the one exception (`bg-gradient-cta` bands).

## 5. Contact form pipeline

1. `ContactForm` (client) validates with zod, gets a reCAPTCHA v3 token, and POSTs
   `multipart/form-data` to `/api/contact`.
2. `src/app/api/contact/route.ts`: rate-limits by IP, re-validates with zod
   server-side, verifies the reCAPTCHA token/score, builds attachments from the
   uploaded files, and sends an HTML email via nodemailer to `EMAIL_USER`.
3. Env vars (see `.env.example`): `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, `EMAIL_PASS`,
   `NEXT_PUBLIC_RECAPTCHA_SITE_KEY`, `RECAPTCHA_SECRET_KEY`.

**Known limitation** (not fixed in this branch — see §7): the rate limiter
(`RateLimiterMemory`) holds state in process memory, which does not persist across
serverless function invocations on Vercel. In production this means the "5 requests per
60s" limit is not reliably enforced. Fixing it properly needs an external store
(Upstash Redis or Vercel KV) — a real infrastructure decision requiring a new
account/env var, intentionally left as a follow-up rather than silently added here.

## 6. Adding a new page

See `.claude/skills/new-page/SKILL.md` for the step-by-step pattern (Section/Container/
SectionHeading/Card usage, metadata export, light vs. dark tone).

## 7. Audit — findings from this branch

### Fixed in this branch

- **No design tokens / UI kit** — every button, card, gradient, and form field was
  hand-rolled Tailwind with real drift (4+ near-duplicate dark gradients, inconsistent
  section padding, 5x duplicated form-field markup in `ContactForm`). Replaced with the
  token layer + `src/components/ui/` kit described above.
- **No light/dark theme** — now implemented site-wide (see §4).
- **Dead `@nextui-org/react` dependency** — installed, never imported, no
  `NextUIProvider` anywhere. Removed.
- **Dead footer links** — `/terms`, `/privacy`, `/faq`, `/support` all 404'd. Added real
  `Privacy Policy` and `Terms & Conditions` pages (generic, accurate boilerplate — have
  counsel review before treating as final). Dropped the `FAQ`/`Support` links rather than
  inventing content for pages that don't exist.
- **Missing SEO surface** — only the root layout had `metadata`; individual pages had
  none. Added per-page `metadata`, plus `sitemap.ts`, `robots.ts`, and Open Graph/
  `metadataBase` on the root layout.
- **No custom error/404 UI** — added `not-found.tsx` and `error.tsx` on the design
  system instead of Next.js defaults.
- **Dead font token** — `globals.css` referenced `--font-geist-sans`, a font that was
  never loaded (the real font, Inter, was applied via a class, bypassing the token
  entirely, and a stray `body { font-family: Arial... }` rule sat underneath it unused).
  Fixed: Inter is now wired through a real `--font-inter` CSS variable, consumed by the
  `--font-sans` token.
- **`ServicesOverview` raw `<img>`** → converted to `next/image` (Hero's background-image
  technique is kept as-is — it's required for the Swiper parallax `data-swiper-parallax`
  attribute, not an oversight).
- **`catch (err: any)`** in the contact route → narrowed to `catch (err: unknown)` with
  proper `instanceof Error` narrowing.
- **Stray CSV of real business data** (`public/images/work_orders_draft_*.csv`) — found
  untracked in `public/`, which is publicly servable. Deleted before it could ever be
  committed; never made it into git history.

### Flagged, not fixed (deliberately out of scope for this branch)

- **In-memory rate limiter** — see §5. Needs an external store; a real infra decision,
  not a drive-by fix.
- **Plaintext secrets in `.env`** — `.env` is gitignored and was never committed, but the
  real SMTP mailbox password and reCAPTCHA secret are sitting there in plaintext.
  Recommend rotating the SMTP password at your convenience. `.env.example` now exists
  with placeholder keys for onboarding.
- **Unused portfolio images** — `nova-pay.png` and `shopsphere.png` exist in
  `public/images` but aren't referenced anywhere. Likely intended as additional
  portfolio case studies; need real project descriptions before they're added (not
  fabricated here).
- **No automated tests** — no test runner is configured at all.
- **No analytics** — no Vercel Analytics/Speed Insights or equivalent wired up.
- **No Storybook / visual regression** for the new UI kit.
- **No CSP or security headers** configured in `next.config.ts`.
- **Verify Vercel auto-deploy on `master`** — `.vercel/` being gitignored implies a
  Vercel-managed project, but whether git-integration auto-deploy is actually enabled on
  `master` can't be confirmed from the repository and should be checked in the Vercel
  dashboard.

### Follow-up fixes (later branches)

- **Hero was fixed-dark, not theme-reactive** (found after merge) — the home page
  `Hero` didn't respond to the theme toggle at all. Fixed by adding `dark:` variants for
  the overlay veil, text color, and nav-arrow color.
- **Every other hero band had the same bug, sitewide** (found after merge, once more) —
  the About/Services/Portfolio hero bands and Services' "Modern Delivery Practices"
  section were still using the fixed `Section tone="dark"` pattern from the original
  design-token pass, so toggling the theme on any page but home visibly changed little.
  `Badge`'s `eyebrow` variant and `SectionHeading` had the same non-reactive-color bug
  underneath. All converted to theme-reactive (see §3/§4) — the only sections that still
  intentionally stay fixed are the two `bg-gradient-cta` banners.
- **Default Next.js favicon** → replaced with a brand "LS" mark via `next/og`
  (`icon.tsx` / `apple-icon.tsx`).
- **Portfolio expanded** to three projects (Protocol Department and Media Department
  added, both built for the Presbyterian Church of Nigeria).
