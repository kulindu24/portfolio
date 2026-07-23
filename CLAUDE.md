# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project overview

Personal portfolio site for Kulindu Pabasara (software engineer), built with Next.js App Router. Static/content-driven marketing site — no backend, no database, no auth.

## Commands

`node_modules` is not installed in this checkout — run `npm install` before anything else.

- `npm run dev` — start dev server (localhost:3000)
- `npm run build` — production build
- `npm run start` — serve production build
- `npm run lint` — ESLint via `eslint-config-next/core-web-vitals`

There is no test suite configured in this repo.

## Architecture

- Next.js App Router with plain JavaScript (no TypeScript). Path alias `@/*` maps to the project root (`jsconfig.json`).
- Routes live under `app/<route>/page.js`, each paired with a co-located `page.module.css` (CSS Modules, not Tailwind/global utility classes).
- Every route page is a client component (`"use client"`) except `app/page.js` (home), which is a server component. Content/data (skills, projects, services, experience entries) is defined as inline arrays/objects at the top of each page file and mapped over in JSX — there is no CMS or data-fetching layer.
- `app/components/Navbar.js` and `app/components/SocialSidebar.js` are the only shared components, used by every route **except** the home page, which re-implements its own inline nav and social links directly in `app/page.js` rather than reusing those components. Keep this in mind when editing nav/social links — a change may need to be made in two places.
- Social links read from `NEXT_PUBLIC_*` env vars (`.env.local`: `NEXT_PUBLIC_FACEBOOK_URL`, `NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_WHATSAPP_URL`, `NEXT_PUBLIC_LINKEDIN_URL`, `NEXT_PUBLIC_GITHUB_URL`, `NEXT_PUBLIC_GMAIL_URL`), each with a hardcoded fallback if the var is unset.
- Global styles/theme variables (e.g. `--accent-green`) live in `app/globals.css`; fonts are loaded via `next/font/google` (Geist Sans/Mono) in `app/layout.js`.
- The downloadable CV (`public/Kulindu_Pabasara_Fullstack.pdf`, linked from the nav) and profile images (`public/NewProfile.png`, `public/New-Profile.png`) are static assets — update the file in `public/` directly to change them.
