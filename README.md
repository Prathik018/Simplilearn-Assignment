# Nexcent Landing Page

A pixel-perfect, fully responsive landing page built for an SDE 1 assessment.

## Tech Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS 4**
- **Inter** font (400–800)

## Structure

```
app/          # layout, page (thin SSR entry)
components/
  home/       # home-page composition root
  sections/   # one component per section (header…footer)
  ui/         # shared primitives (button, cn)
content/
  home/       # all page content as typed JSON-like data + schema
lib/          # helpers (getHomeContent, cn)
```

## Architecture

- All content lives in `content/home/*.ts` (typed via `schema.ts`) — no hardcoded text/images/links in components.
- Components are server components (SSR by default), single-responsibility, receive content via props.
- Images use plain `<img>` tags.

## Scripts

```bash
npm run dev       # start dev server
npm run build     # production build
npm run lint      # eslint
```
