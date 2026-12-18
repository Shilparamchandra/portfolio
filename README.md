# Shilpa Ramachandra — Portfolio

React + Vite portfolio for Shilpa Ramachandra, Lead Designer (Marketing & Branding).

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
```

## Editing content
All text, links, Instagram handles and websites live in `src/data.js`.

- **Instagram phones** — add/remove entries in `instagram`; each phone loads the live profile via `https://www.instagram.com/<handle>/embed/`.
- **Website cards** — add entries in `websites`. Each card uses a tall homepage screenshot in `public/sites/` (it scrolls on hover). Re-capture screenshots when the sites change.
- **Photos** — `public/img/` (`hero-cutout.webp` and `headshot-cutout.webp` have backgrounds removed).

Stack: React 19, framer-motion (animations), Lenis (smooth scrolling).
