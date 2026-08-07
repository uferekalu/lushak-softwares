# LUSHAK Data Systems — Website

The marketing website for LUSHAK DATA SYSTEMS, a registered Nigerian software
development firm: home, about, services, portfolio, and a contact form that emails
inquiries (with optional file attachments) to the business inbox.

Full architecture notes, the design-token/UI-kit system, and the project audit live in
[`docs/LUSHAK_SOFTWARE_GUIDE.md`](docs/LUSHAK_SOFTWARE_GUIDE.md). Conventions for
working in this repo (including with Claude Code) live in [`CLAUDE.md`](CLAUDE.md).

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · framer-motion ·
react-hook-form + zod · nodemailer

## Getting started

```bash
npm install
cp .env.example .env   # fill in real SMTP + reCAPTCHA values
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run dev      # start dev server
npm run build    # production build
npm run start    # run the production build
npm run lint     # eslint
```

## Project structure

```
src/app/                 routes (App Router)
src/components/          page-specific components
src/components/ui/       design-system primitives — Container, Section, SectionHeading,
                          Button, Card, Badge, Input, Textarea, FormField, Stat, ThemeToggle
src/lib/                 utils.ts (cn()), theme-script.ts
docs/                    software guide + audit
.claude/skills/          project-specific Claude Code skills
```

Every page's colors, spacing, and components must come from the design tokens
(`src/app/globals.css`) and the UI kit (`src/components/ui/`) — see `CLAUDE.md` for the
rule. The site includes a persisted light/dark theme toggle in the navbar.

## Deployment

Deployed on Vercel via git integration — merges to `master` go live automatically
(assuming the Vercel project's git integration is connected; verify in the Vercel
dashboard).
