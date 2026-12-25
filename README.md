# bard.quest

Personal & family homepage for **Ethan El Bard** and **Holly Randel** in Las Vegas, Nevada — deployed on Vercel at [bard.quest](https://bard.quest).

- **`bard.quest`** (`index.html`) — The Bard Household home base: quick overview of Ethan & Holly, Ethan's tabbed side quests, Holly's portfolio spotlight, and the 2027 Spring Faire wedding countdown.
- **`ethan.bard.quest`** (`ethan.html`) — Ethan El Bard's shareable personal page: Product Manager day job, live-event lighting roots, and full tabbed Side Quests index.
- **`holly.bard.quest`** (`holly.html`) — Holly Randel's shareable portfolio: Children's Services Librarianship, youth & community programming, visual displays, and hands-on creative work.

## Structure

```text
bard-quest/
├── index.html               # Family Homepage (bard.quest)
├── ethan.html               # Ethan's Page (ethan.bard.quest)
├── holly.html               # Holly's Portfolio (holly.bard.quest)
├── 404.html                 # Custom 404 page
├── vercel.json              # Host-based subdomain rewrites, redirects & headers
├── assets/                  # Geometric SVG favicon (add real photos under assets/holly/ — no AI images)
├── data/
│   ├── projects.js          # Single source of truth for Ethan's side quests
│   └── holly-portfolio.js   # Single source of truth for Holly's portfolio collections
├── styles/
│   └── main.css             # Vanilla CSS design system (light-dark() parchment/ink theme)
└── scripts/
    └── app.js               # Theme toggle, accessible tabs, dynamic rendering & countdown
```

## Updating Content

### Adding or editing a side project
Edit [`data/projects.js`](data/projects.js) and add an entry to `SIDE_QUESTS` with `category: 'apps' | 'tabletop' | 'local'`. Pushing to `main` automatically deploys via Vercel.

### Populating Holly's portfolio (`/holly`)
1. Drop real photos into `assets/holly/` (e.g., `assets/holly/summer-storytime.jpg`).
2. Edit [`data/holly-portfolio.js`](data/holly-portfolio.js) and set `image: '/assets/holly/summer-storytime.jpg'`, update the title, summary, highlights, and change `status` (e.g., `'2026'` or `'Featured'`).

## Local Preview

Zero build step required — serve locally with any static server:

```bash
npx serve .
# or
python3 -m http.server 4173
```
