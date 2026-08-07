---
name: new-page
description: Scaffold a new marketing page on lushak-data-systems using the established design tokens and UI kit, so it matches the rest of the site instead of drifting into one-off styling.
---

# Adding a new page

This site enforces a single design-token + UI-kit system (see `CLAUDE.md`). Follow this
pattern exactly rather than hand-rolling Tailwind classes — it's what keeps every page
visually consistent and theme-reactive (light/dark) for free.

## 1. Decide: static or animated?

- If the page has no `framer-motion` (no scroll-in animation), a single
  `src/app/<route>/page.tsx` server component is enough — see `src/app/contact/page.tsx`
  or `src/app/privacy/page.tsx` for examples.
- If it needs animation, split it:
  - `src/app/<route>/page.tsx` — server component, exports `metadata`, renders one
    content component.
  - `src/components/<Route>Content.tsx` — `"use client"`, the actual page body.
  - See `src/app/about/page.tsx` + `src/components/AboutContent.tsx` for the reference
    pair.

## 2. Always export `metadata`

```tsx
export const metadata: Metadata = {
  title: "Page Title", // becomes "Page Title | LUSHAK DATA SYSTEMS" via the root template
  description: "One or two sentences, specific to this page.",
};
```

Add the route to `src/app/sitemap.ts` too.

## 3. Build the page from `src/components/ui/`

- Wrap every visual block in `Section`, not a raw `<section>`.
  - `tone="light"` / `tone="muted"` — use these for everything, **including hero
    sections**. Every section on this site must be theme-reactive; there's no "exempt"
    hero pattern. If a hero needs a different look per theme (an overlay veil, a
    gradient text accent), do it with Tailwind's `dark:` variant directly in the
    component — see `Hero.tsx` for the reference implementation.
  - `tone="dark"` — reserve this **only** for the `bg-gradient-cta` brand-gradient CTA
    banner pattern (see `CLAUDE.md` §"the one hard rule"). It is not a general "I want a
    dark hero" option — using it for anything else reintroduces the exact bug that had
    to be fixed sitewide once already (hero sections that silently ignored the theme
    toggle).
  - `size="lg"` for hero-scale sections (`py-20 md:py-28`), default `size="md"` for
    normal ones (`py-16 md:py-20`).
- Use `SectionHeading` for the eyebrow + title + subtitle pattern at the top of a
  section, instead of hand-writing `<h2>` + `<p>`.
- Use `Card` for any grid item / listing tile, `Badge` for pill tags, `Button` for every
  CTA/link that looks like a button, `Stat` for number+label stat blocks.
- For a form, use `FormField` + `Input`/`Textarea` — see `ContactForm.tsx`.

## 4. Colors: tokens only

Never write `bg-blue-600`, `text-slate-700`, `bg-gray-50`, or an inline hex/rgba value.
Use the semantic tokens: `bg-brand-600`, `text-content`, `bg-surface-muted`,
`border-border`, etc. If you truly need a new token, add it to the `@theme` block in
`src/app/globals.css` — don't invent a one-off value in a component.

## 5. Verify

- `npm run dev`, load the page, toggle dark mode with the navbar `ThemeToggle`, and
  check both states.
- `npm run lint` and `npm run build` before opening a PR.
