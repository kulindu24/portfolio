# Kulindu Pabasara — Portfolio

Personal portfolio site for Kulindu Pabasara, Software Engineer. A static,
content-driven marketing site built with the Next.js App Router — no backend,
no database, no auth.

Design direction: a "drafting sheet" identity — cyanotype (dark) / diazo
whiteprint (light) blueprint aesthetic, with hairline rules, corner
registration marks, and a titleblock footer standing in for the usual
card/shadow UI patterns.

## Tech stack

- [Next.js](https://nextjs.org) (App Router, Turbopack) — plain JavaScript, no TypeScript
- React 19
- CSS Modules (no Tailwind/utility framework)
- [react-icons](https://react-icons.github.io/react-icons/)
- [EmailJS](https://www.emailjs.com) (client-side contact form email delivery, no backend)
- ESLint (`eslint-config-next/core-web-vitals`)

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in your real social links
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command         | Description                          |
| --------------- | ------------------------------------- |
| `npm run dev`   | Start the dev server (Turbopack)      |
| `npm run build` | Production build                      |
| `npm run start` | Serve the production build            |
| `npm run lint`  | Run ESLint                            |

There is no test suite configured in this repo.

## Environment variables

Social links are read from `NEXT_PUBLIC_*` env vars, each with a hardcoded
fallback in code if left unset. See `.env.example` for the full list:

```
NEXT_PUBLIC_FACEBOOK_URL
NEXT_PUBLIC_INSTAGRAM_URL
NEXT_PUBLIC_WHATSAPP_URL
NEXT_PUBLIC_LINKEDIN_URL
NEXT_PUBLIC_GITHUB_URL
NEXT_PUBLIC_GMAIL_URL
```

`.env.local` is gitignored and never committed — when deploying, set these
in your hosting provider's dashboard instead (see below).

### Contact form (EmailJS)

The contact form (`app/contact/page.js`) sends messages client-side via
EmailJS — there's no backend/API route. To make it work:

1. Sign up at [emailjs.com](https://www.emailjs.com) and connect an email
   service (e.g. Gmail).
2. Create a template with `from_name`, `from_email`, `subject`, `message`,
   and `to_email` variables.
3. Set these three env vars (from your EmailJS dashboard) in `.env.local`
   and in Vercel's Environment Variables:

```
NEXT_PUBLIC_EMAILJS_SERVICE_ID
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
```

Without these, the form will show an error message pointing visitors to the
fallback `mailto:` link instead of silently failing.

## Editing content

Almost everything on the site — profile info, stats, skills, projects,
services, experience, education, certifications — is defined in
[`data/site.js`](./data/site.js) as plain exported objects/arrays. Edit that
file to update copy anywhere on the site; there's no CMS or data-fetching
layer.

Static assets (CV PDF, profile photo) live in [`public/`](./public) — replace
the file in place to update them.

## Project structure

```
app/
  <route>/page.js          # one page per route, paired with page.module.css
  components/               # Navbar, Footer — shared across every route
                             # except the home page, which re-implements its
                             # own nav/social links inline
  globals.css                # theme variables, design-system primitives
data/
  site.js                    # all site content/copy
public/                      # CV PDF, profile photo, favicon assets
```

## Deploying to Vercel

This repo is set up to deploy on [Vercel](https://vercel.com) directly from
GitHub, with zero extra config:

1. Push this repo to GitHub (already done if you're reading this from there).
2. In the [Vercel dashboard](https://vercel.com/new), click **Add New →
   Project** and import the GitHub repository. Vercel auto-detects Next.js —
   the default build command (`next build`) and output settings need no
   changes.
3. Under **Project Settings → Environment Variables**, add all nine
   `NEXT_PUBLIC_*` vars from `.env.example` (six social links + three
   EmailJS IDs) with your real values, for the Production (and Preview, if
   wanted) environments.
4. Deploy. Every subsequent push to `master` triggers a new production
   deployment automatically; pull requests get their own preview deployments.

To verify a production build locally before pushing:

```bash
npm run build
npm run start
```
