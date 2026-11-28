# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project overview

Personal portfolio site for Kulindu Pabasara (software engineer), built with Next.js App Router. Static/content-driven marketing site — no backend, no database, no auth.

Design direction: a "drafting sheet" identity (cyanotype/diazo blueprint aesthetic — hairline rules, corner registration marks, titleblock footer) instead of typical card/shadow UI.

## Commands

`node_modules` is not installed in this checkout — run `npm install` before anything else.

- `npm run dev` — start dev server (Turbopack, localhost:3000)
- `npm run build` — production build
- `npm run start` — serve production build
- `npm run lint` — ESLint via `eslint-config-next/core-web-vitals`

There is no test suite configured in this repo.

Copy `.env.example` to `.env.local` before running the contact form or social links locally — see Environment variables below.

## Architecture

- Next.js App Router with plain JavaScript (no TypeScript). Path alias `@/*` maps to the project root (`jsconfig.json`).
- Routes live under `app/<route>/page.js`, each paired with a co-located `page.module.css` (CSS Modules, not Tailwind/utility classes).
- **All site content/copy is centralized in `data/site.js`** — profile info, availability flag, social links, stats, skills, expertise areas, projects, services, process steps, experience, education, certifications, languages — as plain exported objects/arrays. Every page imports what it needs from `@/data/site`; there is no CMS or data-fetching layer. Edit `data/site.js` to change copy anywhere on the site, not the page files.
- `app/components/Navbar.js`, `app/components/Footer.js`, and `app/components/ProjectRecord.js` (a project card with `variant="full"` on `/projects` and `variant="compact"` for the Home featured-work teaser) are the shared components, used across routes including the home page (`app/page.js`).
- `app/page.js` (home) and `app/experience/page.js` / `app/services/page.js` are server components (no `"use client"`); `app/about/page.js`, `app/contact/page.js`, `app/projects/page.js`, and both shared components (`Navbar`, `Footer`) are client components.
- The `availability.isAvailable` flag in `data/site.js` drives every availability badge/status card/footer stamp across the site — flip it there, not per-page.
- Global styles/theme variables (e.g. `--accent-green`) live in `app/globals.css`; fonts are loaded via `next/font/google` (Geist Sans/Mono) in `app/layout.js`.
- The downloadable CV (`public/Kulindu_Pabasara_Fullstack.pdf`), profile photo (`public/HeaderHero.jpg`, referenced via `profile.photo`, with an inline base64 blur placeholder in `profile.photoBlur`), and project screenshots (`public/projects/*.jpg`, referenced via each project's optional `image` field in `data/site.js` — omit the field rather than faking a screenshot) are static assets in `public/`.
- `app/globals.css` defines two semantic accent tokens, not one: `--accent-signal` (CTAs/actions/"current" markers) and `--accent-status` (availability + live-project status only) — pick the one matching the actual meaning, never reuse the other for convenience. A `--space-*`/`--text-*` scale and shared primitives (`.record`, `.domain-group`, `.chip`, `.status-badge`, `.section-title`) live there too; prefer them over new page-local CSS.
- Per-route SEO metadata lives in a small server-only `layout.js` beside each client `page.js` (e.g. `app/about/layout.js`) since a `"use client"` page can't export `metadata` itself — add one the same way for any new route. `app/sitemap.js` and `app/robots.js` use Next's built-in metadata-route conventions and read `NEXT_PUBLIC_SITE_URL` (falls back to `http://localhost:3000`).

### Contact form (EmailJS)

`app/contact/page.js` sends messages client-side via `@emailjs/browser` — there is no backend/API route. It reads `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`, and `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` directly via `process.env`. Without these set, the form shows an error pointing visitors to a `mailto:` fallback instead of silently failing.

### Environment variables

`.env.example` lists nine `NEXT_PUBLIC_*` vars (six social-link URLs + three EmailJS IDs). Only the three EmailJS vars are actually read from `process.env` in code (in `app/contact/page.js`) — the six social-link vars (`NEXT_PUBLIC_FACEBOOK_URL`, `NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_WHATSAPP_URL`, `NEXT_PUBLIC_LINKEDIN_URL`, `NEXT_PUBLIC_GITHUB_URL`, `NEXT_PUBLIC_GMAIL_URL`) are **not** wired up; the actual social links live hardcoded in the `social` export in `data/site.js`. If asked to change a social link, edit `data/site.js`, not `.env.local`.

## Deployment

Deploys to Vercel from `master` with zero extra config (`next build` default). Environment Variables must be set in the Vercel dashboard for the EmailJS vars to work in production (see README for the full list expected there).
