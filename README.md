# bard.quest

Personal & family homepage for **Ethan El Bard** and **Holly Randel** in Las Vegas, Nevada — deployed on Vercel at [bard.quest](https://bard.quest).

- **`bard.quest`** (`home.html`) — The Bard Household home base: quick overview of Ethan & Holly, Ethan's tabbed side quests, Holly's portfolio spotlight, and the 2027 Spring Faire wedding countdown.
- **`ethan.bard.quest`** (`ethan.html`) — Ethan El Bard's shareable personal page: Product Manager day job, live-event lighting roots, and full tabbed Side Quests index.
- **`holly.bard.quest`** (`holly.html`) — Holly Randel, MLIS's dedicated library-styled portfolio: Youth Services Librarianship at Enterprise Library, branch leadership, original Storyroom escape rooms, LegendCon, and 2,000-guest signature events.

## Structure

```text
bard-quest/
├── home.html                # Family Homepage (bard.quest)
├── ethan.html               # Ethan's Page (ethan.bard.quest)
├── holly.html               # Holly's Library Portfolio (holly.bard.quest)
├── 404.html                 # Custom 404 page
├── vercel.json              # Host-based subdomain rewrites, redirects & headers
├── assets/                  # bard.quest favicon & Holly's Ex Libris SVG crest (add real photos under assets/holly/ — no AI images)
├── data/
│   ├── projects.js          # Single source of truth for Ethan's side quests
│   └── holly-portfolio.js   # Single source of truth for Holly's catalog entries, CV & shelf
├── styles/
│   ├── home.css             # Blended Archival + Storybook design system for bard.quest (home.html)
│   ├── main.css             # Design system for ethan.bard.quest & 404.html
│   └── holly.css            # Dedicated Reading Room & Card Catalog design system for holly.bard.quest
└── scripts/
    ├── app.js               # Theme toggle, accessible tabs & countdown for home/ethan
    └── holly.js             # Card catalog tabs, ledger rendering, theme toggle & print dossier for holly.html
```

## Updating Content

### Adding or editing a side project
Edit [`data/projects.js`](data/projects.js) and add an entry to `SIDE_QUESTS` with `category: 'apps' | 'tabletop' | 'local'`. Pushing to `main` automatically deploys via Vercel.

### Adding real photos to Holly's portfolio (`/holly`)
1. Drop real event or book-display photos into `assets/holly/` (e.g., `assets/holly/legendcon-2026.jpg`).
2. Edit [`data/holly-portfolio.js`](data/holly-portfolio.js) and set `image: '/assets/holly/legendcon-2026.jpg'` and `imageAlt` on any catalog entry. Entries without photos render cleanly as pure typographic library catalog slips.

## Local Preview

Zero build step required — serve locally with any static server:

```bash
npx serve .
# or
python3 -m http.server 4173
```
