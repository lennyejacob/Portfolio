# Lenny Elizabeth Jacob — Portfolio (Next.js)

Converted from the original static `portfolio-red-black.html` into a Next.js
14 (App Router) + Tailwind CSS project, keeping the original design, colors,
typography (Anton / Caveat / Inter), animations, and content unchanged.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Structure

- `app/page.js` — Home (hero, unchanged from the original single page)
- `app/about`, `app/skills`, `app/achievements`, `app/contact` — dedicated routes
- `app/projects/page.js` — Server Component, fetches project data via `fetch()`
  from `https://jsonplaceholder.typicode.com/posts` (SSR)
- `app/projects/[id]/page.js` — dynamic route, server-fetches a single project
- `components/Navbar.js`, `Footer.js`, `ProjectCard.js` — reusable server components
- `components/ProjectFilter.js` — Client Component (`"use client"` + `useState`)
  for interactive category filtering
- `components/Reveal.js` — Client Component reproducing the original
  IntersectionObserver scroll-reveal animation
- `app/globals.css` — the original site's CSS (custom properties, fonts,
  layout, responsive breakpoints), loaded alongside Tailwind's base/utilities
